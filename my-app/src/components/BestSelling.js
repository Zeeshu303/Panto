import React from 'react';

function BestSelling() {
  return (
    <section className="best-selling">
      <div className="container">
        <h2>Best Selling Product</h2>

        {/* category buttons */}
        <div className="categories">
          <button className="active">Chair</button>
          <button>Beds</button>
          <button>Sofa</button>
          <button>Lamp</button>
        </div>

        {/* slider wrapper */}
        <div className="slider-wrapper">
          {/* left arrow */}
          <button className="slider-btn left">&#10094;</button>

          {/* products grid */}
          <div className="products">
            <div className="product-card">
              <img src="/media/chair-1.png" alt="chair" />
              <span className="tag">Chair</span>
              <h3>Sakarias Armchair</h3>
              <div className="stars">★★★★★</div>
              <div className="price-row">
                <span className="price">$392</span>
                <button className="add-btn">+</button>
              </div>
            </div>

            <div className="product-card">
              <img src="/media/chair-2.png" alt="chair" />
              <span className="tag">Chair</span>
              <h3>Baltasr Chair</h3>
              <div className="stars">★★★★★</div>
              <div className="price-row">
                <span className="price">$299</span>
                <button className="add-btn">+</button>
              </div>
            </div>

            <div className="product-card">
              <img src="/media/chair-3.png" alt="chair" />
              <span className="tag">Chair</span>
              <h3>Anjay Chair</h3>
              <div className="stars">★★★★★</div>
              <div className="price-row">
                <span className="price">$519</span>
                <button className="add-btn">+</button>
              </div>
            </div>

            <div className="product-card">
              <img src="/media/chair-4.png" alt="chair" />
              <span className="tag">Chair</span>
              <h3>Nyantuy Chair</h3>
              <div className="stars">★★★★★</div>
              <div className="price-row">
                <span className="price">$921</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          </div>

          {/* right arrow */}
          <button className="slider-btn right">&#10095;</button>
        </div>
        <div className="product-view">
          <a href="/">View All →</a>
        </div>
      </div>
    </section>
  );
}

export default BestSelling;