import React from 'react';

function WhyUs() {
  return (
    <section className="why-us container">
      <div className="why-us-flex">
        <h2>Why Choosing Us</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>Luxury facilities</h3>
            <p>The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.</p>
            <a href="/">More Info →</a>
          </div>
          <div className="why-card">
            <h3>Affordable Price</h3>
            <p>You can get a workspace of the highest quality at affordable price & enjoy the facilities that are only here.</p>
            <a href="/">More Info →</a>
          </div>
          <div className="why-card">
            <h3>Many Choices</h3>
            <p>We provide many unique work space choices so that you can choose the workspace to your liking.</p>
            <a href="/">More Info →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;