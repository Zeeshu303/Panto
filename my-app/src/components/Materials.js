import React from 'react';

function Materials() {
  return (
    <section className="section materials-block">
      <div className="material-flex">
        {/* Left Content */}
        <div className="material-text">
          <h4 className="tagline">MATERIALS</h4>
          <h2 className="title">Very Serious Materials For Making Furniture</h2>
          <p className="desc">
            Because panto was very serious about designing furniture for our environment,
            using a very expensive and famous capital but at a relatively low price.
          </p>
          <a href="/" className="link">More Info →</a>
        </div>

        {/* Right Images */}
        <div className="material-images">
          <div className="img-col">
            <img src="/media/material-img-1.jpg" alt="Material 1" className="img-small top-img" />
            <img src="/media/material-img-2.jpg" alt="Material 2" className="img-small bottom-img" />
          </div>
          <div className="img-col">
            <img src="/media/material-img-3.jpg" alt="Material 3" className="img-large" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Materials;