import './App.css'

import Banner from './components/Banner/Banner'
import Blogs from './components/Blogs/Blogs'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>


    <div className='main-container flex text-center'>
      <div className='left-container w-[70%] ml-16'>
      <h1>Active Auctions</h1>
      <p>Discover and bid on extraordinary items</p>
      <Blogs></Blogs>

      </div>
      <div className='right-container w[30%]'>
        <h1> Favorite items</h1>
      </div>
    </div>



    <Footer></Footer>
    </>
  )
}

export default App
