import { useState } from 'react';
import './App.css'

import Banner from './components/Banner/Banner';
import Blogs from './components/Blogs/Blogs';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaRegHeart } from 'react-icons/fa';
import Title from './components/Title/Title';

function App() {

  const [itemCard, setItemCard] = useState([]);

  const [disabledHeartButtonIds, setDisabledHeartButtonIds] = useState(new Set());
  const [totalBidAmount, setTotalBidAmount] = useState(0);
  const [selectedCardId, setSelectedCardId] = useState(null);

  const isBlogItemAdded = (blogId) => {
    return itemCard.some(itemMarkedBlog => itemMarkedBlog.id === blogId);
  }


  const handleFavItem = (blog) => {
    const isAlreadyitemMarked = itemCard.some(item => item.id === blog.id);
    if (!isAlreadyitemMarked) {
      setItemCard([...itemCard, blog]);
      setDisabledHeartButtonIds(new Set(disabledHeartButtonIds).add(blog.id));
      setSelectedCardId(blog.id);
      setTotalBidAmount(prevTotal => prevTotal + blog.currentBidPrice);
      toast.info('Item Added to your Favorite Lists');
    }
    else {
      toast.info('Item is already in your Favorite Lists');
    }
  }

  const handleItemAdd = (blog, id) => {
    handleRemoveFromFavItem(id);
  }

  const handleRemoveFromFavItem = (id) => {
    const removedBlog = itemCard.find(blog => blog.id === id);
    if (removedBlog) {
      setTotalBidAmount(prevTotal => prevTotal - removedBlog.currentBidPrice);
    }

    const remainingBookMark = itemCard.filter((mark) => mark.id !== id);
    setItemCard(remainingBookMark);
    const updateDisabledIds = new Set(disabledHeartButtonIds);
    updateDisabledIds.delete(id);
    setDisabledHeartButtonIds(updateDisabledIds);
  }

  const handleDeleteItem = (id) => {
    const removedBlog = itemCard.find(blog => blog.id === id);
    if (removedBlog) {
      setTotalBidAmount(prevTotal => prevTotal - removedBlog.currentBidPrice);
    }
    const updateBookmarks = itemCard.filter((item) => item.id !== id);
    setItemCard(updateBookmarks);
    const updateDisabledIds = new Set(disabledHeartButtonIds);
    updateDisabledIds.delete(id);
    setDisabledHeartButtonIds(updateDisabledIds);
    toast.error('Item Removed From Favorites!');
  }

  // const truncateTitle = (title) => {
  //   const words = title.split(' ');
  //   if (words.length > 3) {
  //     return words.slice(0, 4).join(' ') + '...';
  //   }
  //   return title;
  // }

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Title></Title>
      <main className='main-container flex pb-28 bg-[#ebf0f5]'>
        <div className='left-container w-[64%] ml-20 mr-5 rounded-3xl p-6 py-13 bg-white'>

          <Blogs
            handleFavItem={handleFavItem}
            handleItemAdd={handleItemAdd}
            disabledHeartButtonIds={disabledHeartButtonIds}
            selectedCardId={selectedCardId}
            isBlogItemAdded={isBlogItemAdded}
          />
        </div>

        <div className='right-container w-[26%] h-[0%] pb-4 rounded-3xl bg-white'>
          <h1 className='text-center text-3xl font-semibold flex items-center justify-center gap-4 mt-4 text-[#0E2954]'> <FaRegHeart className='h-6 w-6' /> Favorite items</h1>
          {itemCard.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ display: "block", width: "100%", borderBottom: "2px solid #DCE5F3", marginBottom: "8px", marginTop: "20px" }}></span>
              <h2 style={{ display: "flex", gap: "100px", fontSize: "20px", font: "bold", paddingTop: "30px" }}>No Favorites Yet</h2>
              <p style={{ paddingBottom: "30px", paddingTop: "15px", textAlign: "center", opacity: "70%" }}>Click the heart icon on any item <br></br> to add it to your favorites</p>
              <span style={{ display: 'block', width: '100%', borderBottom: '2px solid #DCE5F3', marginTop: '8px', marginBottom: "8px" }}></span>
              <h3 style={{ display: "flex", gap: "80px", fontSize: "20px", font: "bold", paddingTop: "35px" }}> <p>Total bids Amount:</p> <p>$0000</p> </h3>
            </div>
          ) : (
            <>
              {itemCard.map((marked, index) => (
                <div key={marked.id}
                  className="p-2 rounded-lg"
                >
                  <div>
                    {index === 0 && (
                      <span style={{ display: 'block', width: '100%', borderBottom: '1px solid #DCE5F3', marginBottom: '20px' }}></span>
                    )}
                    <div className='flex gap-4 w-[390px] border-b border-[#DCE5F3] px-4 py-3'>

                      <div className='w-20 h-20'><img className="max-w-16 max-h-16 object-contain" src={marked.image} alt={marked.title} /> </div>
                      <div className='flex flex-col w-96 min-w-0'>
                        {/* <span>{truncateTitle(marked.description)} </span> */}
                        <p className='break-words line-clamp-2'>{(marked.description)} </p>
                        <p className='mt-2'>${marked.currentBidPrice}.00 Bids: {marked.bidsCount}</p>

                      </div>

                      <div className='flex'>
                        <button
                          onClick={() => handleDeleteItem(marked.id)}
                          className=" rounded-full w-7 h-7 items-center justify-center text-xl pointer hover:bg-red-400"
                          style={{ cursor: "pointer" }}
                        >
                          X
                        </button>
                      </div>
                    </div>
                    {index !== itemCard.length - 1 || (
                      <>
                        <span style={{ display: 'block', width: '100%', borderBottom: '', marginTop: '12px' }}></span>
                        <p className="flex justify-around text-lg">Total Bids Amount:<span>{typeof totalBidAmount === 'number' ? `$${totalBidAmount.toLocaleString()}` : 'loading'}.00</span></p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </main>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />

      <Footer></Footer>
    </>
  )
}

export default App