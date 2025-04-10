import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = () => {
    const [blogs, setBlogs] = useState([])



    useEffect(() => {
        fetch("blogs.json")
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])

    console.log(blogs)




    return (
        <div>
            <h1>Total: {blogs.length}</h1>

            <div className="all-blogs">
                
                    <div className="overflow-x-auto">
                    <table className="table border-collapse border">
                      {/* head */}
                      <thead>
                        <tr>
                          <th className='border-b-1'>
                          Items
                          </th>
                          <th className='px-4 py-2 border-b-1'></th>
                          <th className='px-4 py-2 border-b-1'></th>
                          <th className='px-4 py-2 border-b-1'>Current Bid</th>
                          <th className='px-4 py-2 border-b-1'>Time Left</th>
                          <th className='px-4 py-2 border-b-1'>Bid Now</th>
                        </tr>
                      </thead>
                      
                      <tbody>
                        {blogs.map((blog) =>
                         <tr key={blog.id}>
                         {/* image */}
                       <td className='px-4 py-2 border-b-1'>
                         <img src={blog.image} alt={blog.id} style={{width: "60px", height: "40px"}}/>
                       </td>
                     
                       <td className='px-4 py-2 border-b-1'>
                         
                       </td>
                       {/* description */}
                       <td className='border-b-1'>
                         {blog.description}
                       </td>

                       {/* current bid */}
                       <td className='border-b-1'>{blog.currentBidPrice}</td>

                       {/* time left */}
                       <td className='border-b-1'>
                         {blog.timeLeft}
                       </td>

                       {/* bid now */}
                       <td className='border-b-1'>
                        <button></button>
                         heart Icon
                       </td>
                     </tr>
                        )}
                       

                      
                  
                      </tbody>
                      
                      
                    </table>
                  </div>
                
            </div>
        </div>
    );
};

export default Blogs;