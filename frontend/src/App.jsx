import { useState, useEffect } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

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

  return (
    <div className="container mt-4">
      <h1 className="text-center text-primary mb-4">🍕 Retail Ordering Web App</h1>
      <div className="row">
        <div className="col-md-8">
          <Menu products={products} addToCart={addToCart} />
        </div>
        <div className="col-md-4">
          <Cart cart={cart} onEmpty={emptyCart} />
        </div>
      </div>
    </div>
  );
}

export default App;
