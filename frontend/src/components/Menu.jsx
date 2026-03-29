import React, { useState } from 'react';

function Menu({ products, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Pizza", "Drink", "Bread"];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="menu-container p-4">
      <h2 className="mb-4 text-primary fw-bold" style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>Our Menu</h2>
      
      <div className="btn-group mb-4 shadow-sm" role="group">
        {categories.map(cat => (
          <button 
            key={cat}
            type="button" 
            className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedCategory(cat)}
            style={{ transition: "all 0.3s ease", fontWeight: selectedCategory === cat ? 'bold' : 'normal' }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0" style={{ transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.05)"; }}>
              <img src={product.image} className="card-img-top" alt={product.name} style={{ height: "200px", objectFit: "cover", borderTopLeftRadius: '0.375rem', borderTopRightRadius: '0.375rem' }} />
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start">
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <span className="badge bg-secondary mb-2">{product.packaging}</span>
                </div>
                <p className="card-text text-success fw-bold fs-5">${product.price.toFixed(2)}</p>
                <button 
                  className="btn btn-warning text-dark fw-bold mt-auto rounded-pill" 
                  onClick={() => addToCart(product)}
                  style={{ transition: "background-color 0.2s" }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
            <div className="col-12 text-center text-muted mt-5">
                <h5>No items found in this category.</h5>
            </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
