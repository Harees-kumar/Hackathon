import React, { useState } from 'react';

function Cart({ cart, onEmpty }) {
  const [orderRef, setOrderRef] = useState(null);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    // Transform cart to expected DTO format
    const payload = {
      orderItem: cart.map(c => ({
        name: c.name,
        quantity: c.quantity,
        image: c.image,
        price: c.price,
        productId: c.productId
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
    .then(res => res.json())
    .then(data => {
      setOrderRef(data.referenceId);
      onEmpty();
    })
    .catch(err => console.error(err));
  };

  if (orderRef) {
    return (
      <div className="alert alert-success">
        <h4>Order Placed!</h4>
        <p>Your reference ID is:<br/><strong>{orderRef}</strong></p>
        <button className="btn btn-success mt-2" onClick={() => setOrderRef(null)}>Order Again</button>
      </div>
    );
  }

  return (
    <div className="card shadow border-0">
      <div className="card-header bg-dark text-white">Your Cart</div>
      <div className="card-body">
        <h2 className="mb-4 text-primary fw-bold" style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>Your Cart</h2>
        {cart.length === 0 ? (
          <p className="text-muted fst-italic">Your cart is empty.</p>
        ) : (
          <ul className="list-group mb-3">
            {cart.map(item => (
              <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">{item.name}</h6>
                  <small className="text-muted">Qty: {item.quantity}</small>
                </div>
                <span className="text-muted">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>${total.toFixed(2)}</strong>
            </li>
          </ul>
        )}
        <button onClick={handleCheckout} disabled={cart.length === 0} className="btn btn-primary w-100">Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
