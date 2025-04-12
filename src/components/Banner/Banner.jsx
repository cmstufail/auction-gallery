import React from 'react';
import banner from '../../assets/Banner-min.jpg'

const Banner = () => {
  return (
    <div>
      <div className="relative min-h-screen w-full overflow-hidden">
  {/* রোটেটেড ব্যাকগ্রাউন্ড ইমেজ */}
  <div 
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: `url(${banner})`,
      transform: 'scaleX(-1)' // ডান থেকে বামে রোটেট
    }}
  ></div>
  
  <div className="hero-overlay bg-opacity-60"></div>

  <div className="relative z-10 w-full text-neutral-content ml-13">
    <div className="max-w-md pt-[18%] pl-10">
      <h1 className="mb-5 text-3xl font-bold">
        Bid on Unique Items from Around the World
      </h1>
      <p className="mb-5 text-gray-300">
      Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
      </p>
      <button className="btn rounded-full px-8">
        Explore Auctions
      </button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Banner;