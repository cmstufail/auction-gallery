import React from 'react';
import banner from '../../assets/Banner-min.jpg'

const Banner = () => {
    return (
        <div>
            <div
  className="hero min-h-screen"
  style={{
    backgroundImage: `url(${banner})`,
  }}>
  <div className="hero-overlay"></div>

  <div className="hero-content text-neutral-content">
    <div className="max-w-md mr-96">
      <h1 className="mb-5 text-4xl font-semibold ">Bid on Unique Items from Around the World</h1>
      <p className="mb-5 max-w-sm text-gray-300">
      Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
      </p>
      <button className="btn rounded-full">Explore Auctions</button>
    </div>
  </div>





</div>
        </div>
    );
};

export default Banner;