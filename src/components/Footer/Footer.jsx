import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center p-10">
                <div>
                    <a className="btn btn-ghost text-xl"><h1><span className='text-[#003EA4]'>Auction</span><span className='text-[#FFD337]'>Gallery</span></h1></a>
                    <ul className='flex gap-3'>
                        <li>Bid.</li>
                        <li>Win.</li>
                        <li>Own.</li>
                    </ul>
                    <div className='flex-1'>
                        <ul className="menu menu-vertical lg:menu-horizontal">
                            <li><a>Home</a></li>
                            <li><a>Auctions</a></li>
                            <li><a>Categories</a></li>
                            <li><a>How to works</a></li>
                        </ul>
                    </div>
                    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;