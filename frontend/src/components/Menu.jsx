import React, { useState } from 'react';

function Menu({ products, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Pizza", "Drink", "Bread"];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="menu-container animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="fw-bold text-dark m-0">Discover Our <span className="text-primary">Menu</span></h2>
        
        <div className="btn-group p-1 bg-white rounded-pill shadow-sm" role="group">
          {categories.map(cat => (
            <button 
              key={cat}
              type="button" 
              className={`btn rounded-pill px-4 ${selectedCategory === cat ? 'btn-primary shadow-sm' : 'btn-light text-muted'}`}
              onClick={() => setSelectedCategory(cat)}
              style={{ transition: "all 0.3s ease" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 border-top border-5 border-primary rounded-4 overflow-hidden" 
                 style={{ transition: "transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)", cursor: "default" }} 
                 onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-10px)"; }} 
                 onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}>
              
              <div className="position-relative">
                <img src={product.image} className="card-img-top" alt={product.name} style={{ height: "220px", objectFit: "cover" }} />
                <span className="position-absolute top-0 end-0 m-3 badge bg-dark opacity-75 rounded-pill px-3 py-2">
                  {product.packaging}
                </span>
              </div>

              <div className="card-body p-4 d-flex flex-column">
                <h5 className="card-title fw-bold mb-1">{product.name}</h5>
                <p className="card-text text-muted small mb-3">Delicious {product.category.toLowerCase()} prepared with the finest ingredients.</p>
                
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="h4 fw-bold text-primary mb-0">${product.price.toFixed(2)}</span>
                  <button 
                    className="btn btn-outline-primary rounded-pill px-4 fw-bold" 
                    onClick={() => addToCart(product)}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredProducts.length === 0 && (
          <div className="col-12 text-center py-5">
            <div className="display-1 text-muted opacity-25 mb-4">🍽️</div>
            <h4 className="text-muted">No items found in this category.</h4>
            <button className="btn btn-link" onClick={() => setSelectedCategory("All")}>Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
