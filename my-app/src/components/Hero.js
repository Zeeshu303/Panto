// Example: Handling search input in Hero.js
import React, { useState } from 'react';

function Hero() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    // Perform search logic here (e.g., redirect to search results page)
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="hero container">
      <h1>Make Your Interior More Minimalistic & Modern</h1>
      <p>Turn your room with panto into a lot more minimalist and modern with ease and speed.</p>

      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search furniture..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button type="submit">
          <img src="/media/Frame 48095395.svg" alt="" />
        </button>
      </form>
    </div>
  );
}

export default Hero;