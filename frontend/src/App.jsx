import { useState, useEffect } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('menu'); // 'menu', 'cart', 'success'
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, productId: product.id }];
    });
  };

  const emptyCart = () => setCart([]);

  const handleOrderSuccess = (id) => {
    setOrderId(id);
    emptyCart();
    setView('success');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Auto-redirect from success to menu
  useEffect(() => {
    if (view === 'success') {
      const timer = setTimeout(() => {
        setView('menu');
      }, 5000); // 5 seconds
      return () => clearTimeout(timer);
    }
  }, [view]);

  return (
    <div className="min-vh-100 pb-5">
      {/* Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm mb-4">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#" onClick={() => { setView('menu'); setOrderId(null); }}>
            Retail<span className="text-primary">X</span>
          </a>
          <div className="ms-auto d-flex align-items-center">
            <button 
              className={`btn ${view === 'menu' ? 'btn-primary' : 'btn-outline-light'} me-3 rounded-pill`}
              onClick={() => { setView('menu'); setOrderId(null); }}
            >
              Menu
            </button>
            <button 
              className={`btn ${view === 'cart' ? 'btn-primary' : 'btn-outline-light'} position-relative rounded-pill`}
              onClick={() => { setView('cart'); setOrderId(null); }}
            >
              Cart
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        {view === 'menu' && (
          <Menu products={products} addToCart={addToCart} />
        )}

        {view === 'cart' && (
          <Cart 
            cart={cart} 
            onEmpty={emptyCart} 
            onSuccess={handleOrderSuccess} 
            onBack={() => setView('menu')} 
          />
        )}

        {view === 'success' && (
          <div className="row justify-content-center mt-5">
            <div className="col-md-6 text-center">
              <div className="card shadow-lg border-0 p-5 rounded-4 bg-white animate__animated animate__zoomIn">
                <div className="display-1 text-success mb-4">🎉</div>
                <h2 className="fw-bold mb-3 text-dark">Order Placed Successfully!</h2>
                <p className="text-muted mb-4 fs-5">
                  Thank you for your order. Your reference ID is: <br/>
                  <span className="badge bg-light text-dark border p-2 mt-2 font-monospace">{orderId}</span>
                </p>
                <div className="progress mb-4" style={{ height: '5px' }}>
                  <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style={{ width: '100%', animation: 'shrink 5s linear' }}></div>
                </div>
                <p className="small text-muted mb-4 text-uppercase fw-bold">Redirecting to home in 5 seconds...</p>
                <button 
                  className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm"
                  onClick={() => setView('menu')}
                >
                  Go Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}

export default App;
