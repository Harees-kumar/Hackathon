import React, { useState } from 'react';

function Cart({ cart, onEmpty, onSuccess, onBack }) {
  const [address, setAddress] = useState({
    name: '',
    street: '',
    city: '',
    zip: ''
  });
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    setLoading(true);

    // Transform cart to expected DTO format
    const payload = {
      customerName: address.name,
      shippingAddress: `${address.street}, ${address.city}, ${address.zip}`,
      orderItems: cart.map(c => ({
        productId: c.productId,
        quantity: c.quantity,
        price: c.price,
        name: c.name,
        image: c.image
      }))
    };

    fetch('/api/orders', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': 'Bearer mock-jwt-token'
      },
      body: JSON.stringify(payload)
    })
    .then(res => {
      if (!res.ok) throw new Error('Order placement failed');
      return res.json();
    })
    .then(data => {
      onSuccess(data.referenceId || data.id || 'REF-' + Math.floor(Math.random() * 1000000));
    })
    .catch(err => {
      console.error(err);
      alert('Failed to place order. Please try again.');
    })
    .finally(() => setLoading(false));
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-5 animate__animated animate__fadeIn">
        <div className="display-1 text-muted opacity-25 mb-4">🛒</div>
        <h3 className="text-muted mb-4">Your cart is empty</h3>
        <button className="btn btn-primary btn-lg rounded-pill px-5" onClick={onBack}>
          Go to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container animate__animated animate__fadeIn">
      <button className="btn btn-link text-decoration-none text-muted mb-4 p-0" onClick={onBack}>
        ← Back to Menu
      </button>
      
      <div className="row g-5">
        {/* Item Summary */}
        <div className="col-lg-5 order-lg-2">
          <div className="card border-0 shadow-sm rounded-4 bg-white sticky-top" style={{ top: '100px' }}>
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Order Summary</h4>
              <div className="list-group list-group-flush mb-4">
                {cart.map(item => (
                  <div key={item.id} className="list-group-item px-0 py-3 bg-transparent d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <div className="bg-light rounded-3 p-2 me-3" style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <img src={item.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <h6 className="mb-0 fw-bold">{item.name}</h6>
                        <small className="text-muted">Quantity: {item.quantity}</small>
                      </div>
                    </div>
                    <span className="fw-bold text-dark">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="d-flex justify-content-between align-items-center border-top pt-4">
                <span className="h5 mb-0 fw-bold">Total</span>
                <span className="h4 mb-0 fw-bold text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="col-lg-7 order-lg-1">
          <div className="card border-0 shadow-sm rounded-4 bg-white mb-4">
            <div className="card-body p-4 p-md-5">
              <h4 className="fw-bold mb-4">Shipping Information</h4>
              <form onSubmit={handleCheckout}>
                <div className="mb-4">
                  <label className="form-label text-muted small fw-bold">FULL NAME</label>
                  <input 
                    type="text" 
                    name="name"
                    className="form-control form-control-lg bg-light border-0 rounded-3" 
                    placeholder="John Doe" 
                    required 
                    value={address.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label text-muted small fw-bold">STREET ADDRESS</label>
                  <input 
                    type="text" 
                    name="street"
                    className="form-control form-control-lg bg-light border-0 rounded-3" 
                    placeholder="123 Pizza Lane" 
                    required 
                    value={address.street}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label text-muted small fw-bold">CITY</label>
                    <input 
                      type="text" 
                      name="city"
                      className="form-control form-control-lg bg-light border-0 rounded-3" 
                      placeholder="New York" 
                      required 
                      value={address.city}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label text-muted small fw-bold">ZIP CODE</label>
                    <input 
                      type="text" 
                      name="zip"
                      className="form-control form-control-lg bg-light border-0 rounded-3" 
                      placeholder="10001" 
                      required 
                      value={address.zip}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="alert alert-info border-0 rounded-3 p-3 mb-4 d-flex align-items-center">
                  <span className="me-3 fs-3">💳</span>
                  <small>Payment is currently set to <strong>Cash on Delivery</strong> for this hackathon demo.</small>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary btn-lg w-100 rounded-pill py-3 fw-bold shadow-sm transition-all"
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  ) : 'Place Order Now'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
