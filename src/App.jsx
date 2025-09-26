import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Footer from './component/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Categories from './pages/Categories'
import MyUseState from './hooks/MyUseState'
import Beauty from './pages/Beauty'
// import Fragnence from './pages/Fragnence'
// import Furniture from './pages/Furniture'
import Productdetail from './component/Productdetail'
// import Groceries from './pages/Groceries'
import Addtocart from './component/Addtocart'
import ProductusingApi from './pages/ProductusingApi'
import LoginModal from './component/LoginModal'
import Card from './component/Card'
import WishllistDetail from './component/WishllistDetail'


function App() {

  return (
    <>

   <BrowserRouter>
   <Navbar/>
   <Routes>

    <Route path='/' element={<Home/>}  />
    <Route path='/products' element={<ProductusingApi/>}  />
    <Route path='/categories/:categoryName' element={<Beauty/>}  />
    <Route path='/category' element={<Categories/>}  />
    <Route path='/useState' element={<MyUseState/>}  />
    <Route path="/beauty" element={<Beauty />} />
    {/* <Route path="/fragnence" element={<Fragnence />} />
    <Route path='/furniture' element={<Furniture/>}/> */}
    {/* <Route path='/groceries' element={<Groceries/>}/> */}
    <Route path="/product/:id" element={<Productdetail />} />
    <Route path="/product/:id" element={<Card />} />
    <Route path="/addtocart" element={<Addtocart/>} />
    <Route path="/addtowish" element={<WishllistDetail/>} />

   </Routes>
   <Footer/>
   
   </BrowserRouter>
    </>
  )
}

export default App
