import React from 'react';

function Experience() {
  return (
    <section className="section experience-sec">
      <div className="wrapper exp-flex">
        <div className="exp-photo">
          <div className="shape-bg"></div>
          <img src="/media/rectangle-front-img.jpg" alt="Best Experience" />
        </div>
        <div className="exp-content">
          <h4 className="tagline">EXPERIENCES</h4>
          <h2 className="title">We Provide You The Best Experience</h2>
          <p className="desc">
            You don’t have to worry about the result because all of these interiors are made by professionals in their fields with an eye for detail.
          </p>
          <a href="/" className="link">More Info →</a>
        </div>
      </div>
    </section>
  );
}

export default Experience;