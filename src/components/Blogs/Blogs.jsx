import React, { useEffect, useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const Blogs = ({ handleFavItem, disabledHeartButtonIds, isBlogItemAdded, handleRemoveFromFavItem }) => {
    const [blogs, setBlogs] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/blogs.json')
            .then(res => res.json())
            .then(data => {
                setBlogs(data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    const handleHeartClick = (blog) => {
        if (isBlogItemAdded(blog.id)) {
            handleRemoveFromFavItem(blog.id);
        } else {
            handleFavItem(blog);
        }
    };

    return (

        <div>

            <div className="all-blogs text-center">
                <div className="overflow-x-auto border rounded-xl">
                    <table className="table border-collapse">
                        <thead>
                            <tr className='h-16 text-lg'>
                                <th className='border-b-1'>Items</th>
                                <th className='px-4 py-2 border-b-1'></th>
                                <th className='px-4 py-2 border-b-1'></th>
                                <th className='px-4 py-2 border-b-1'>Current Bid</th>
                                <th className='px-4 py-2 border-b-1'>Time Left</th>
                                <th className='px-4 py-2 border-b-1'>Bid Now</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogs.map((blog) => (
                                <tr key={blog.id} className='h-18 text-lg'>
                                    <td className='px-4 border-b-1'>
                                        <img src={blog.image} alt={blog.id} style={{ width: "60px", height: "40px" }} />
                                    </td>
                                    <td className='px-4 py-2 border-b-1'></td>
                                    <td className='border-b-1'>{blog.description}</td>
                                    <td className='border-b-1'>${Number(blog.currentBidPrice) ? Number(blog.currentBidPrice).toLocaleString() : blog.currentBidPrice}</td>
                                    <td className='border-b-1'>{blog.timeLeft}</td>
                                    <td className='border-b-1'>
                                        <button
                                            onClick={() => handleHeartClick(blog)}
                                            className='focus:outline-none'
                                            style={{ cursor: disabledHeartButtonIds.has(blog.id) ? 'not-allowed' : 'pointer' }}
                                        >
                                            {isBlogItemAdded(blog.id) ? (
                                                <FaHeart className='text-red-500 h-6 w-6' />
                                            ) : (
                                                <FaRegHeart className='h-6 w-6' />
                                            )}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Blogs;