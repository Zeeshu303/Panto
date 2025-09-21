import React from 'react';

function Testimonials() {
  return (
    <section className="section testimonials-area">
      <div className="container">
        <h4 className="section-tag">TESTIMONIALS</h4>
        <h2 className="section-heading">Our Client Reviews</h2>

        <div className="testimonial-wrapper">
          {/* Left Arrow */}
          <button className="arrow left">&#10094;</button>

          {/* Card 1 */}
          <div className="testimonial-card" style={{ backgroundImage: `url(/media/testimonial-img-1.jpg)` }}>
            <div className="testimonial-content">
              <img src="/media/review-img-1.png" alt="User" className="user-img" />
              <h3 className="user-name">Bang Upin</h3>
              <p className="user-role">Pedagang Asongan</p>
              <p className="user-review">“Terimakasih banyak, kini ruanganku menjadi lebih mewah mahal”</p>
              <div className="stars">★★★★★</div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="testimonial-card" style={{ backgroundImage: `url(/media/testimonial-img-2.jpg)` }}>
            <div className="testimonial-content">
              <img src="/media/review-img-2.png" alt="User" className="user-img" />
              <h3 className="user-name">Ibuk Sukijan</h3>
              <p className="user-role">Ibu Rumah Tangga</p>
              <p className="user-review">“Makasih Panto, aku sekarang berasa tinggal di terlihat mewah”</p>
              <div className="stars">★★★★☆</div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="testimonial-card" style={{ backgroundImage: `url(/media/testimonial-img-3.jpg)` }}>
            <div className="testimonial-content">
              <img src="/media/review-img-3.png" alt="User" className="user-img" />
              <h3 className="user-name">Mpok Ina</h3>
              <p className="user-role">Karyawan Swasta</p>
              <p className="user-review">“Sangat terjangkau untuk kantong saya yang tidak terlalu banyak”</p>
              <div className="stars">★★★★☆</div>
            </div>
          </div>

          {/* Right Arrow */}
          <button className="arrow right">&#10095;</button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;