import React, { useEffect, useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import Blog from '../Blog/Blog';

const Blogs = ({ handleBookMark, disabledBookMarkButtonIds }) => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        fetch("blogs.json")
            .then(res => res.json())
            .then(data => setBlogs(data));
    }, []);

    return (
        <div>
            <h1>Total: {blogs.length}</h1>
            <div className="all-blogs">
                <div className="overflow-x-auto">
                    <table className="table border-collapse border">
                        <thead>
                            <tr>
                                <th className='border-b-1'>
                                    Items
                                </th>
                                <th className='px-4 py-2 border-b-1'></th> {/* Empty TH - Removed comment */}
                                <th className='px-4 py-2 border-b-1'>Description</th> {/* Changed to Description */}
                                <th className='px-4 py-2 border-b-1'>Current Bid</th>
                                <th className='px-4 py-2 border-b-1'>Time Left</th>
                                <th className='px-4 py-2 border-b-1'>Bid Now</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogs.map((blog) => (
                                <tr key={blog.id}>
                                    <td className='px-4 py-2 border-b-1'>
                                        <img src={blog.image} alt={blog.id} style={{ width: "60px", height: "40px" }} />
                                    </td>
                                    <td className='px-4 py-2 border-b-1'></td> {/* Empty TD - Removed comment */}
                                    <td className='border-b-1'>
                                        {blog.description}
                                    </td>
                                    <td className='border-b-1'>${blog.currentBidPrice}</td>
                                    <td className='border-b-1'>
                                        {blog.timeLeft}
                                    </td>
                                    <td className='border-b-1'>
                                        <button
                                            onClick={() => handleBookMark(blog)}
                                            disabled={disabledBookMarkButtonIds.has(blog.id)}
                                            className='focus:outline-none'
                                            style={{ cursor: disabledBookMarkButtonIds.has(blog.id) ? 'not-allowed' : 'pointer' }}
                                        >
                                            {disabledBookMarkButtonIds.has(blog.id) ? (
                                                <FaHeart className='text-red-500' />
                                            ) : (
                                                <FaRegHeart />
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