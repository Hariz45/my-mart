import React, { createContext, useState } from 'react'
import {
  Routes,
  Route
} from "react-router-dom";


import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Service from './pages/Service';
import Cartpage from './pages/Cartpage';
import Signup from './pages/Signup';
import Signin from './pages/signin';
import Navbar from './components/Navbar';
import Placeorder from './pages/Placeorder';
export const GlobalState=createContext()

const App = () => {
  const [User,SetUser]=useState(null)
  const [Product,SetProduct]=useState([])
  const [cart,SetCart]=useState([])
  return (
   
    <GlobalState.Provider value={{User,SetUser,Product,SetProduct,cart,SetCart}}>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Signin/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Service' element={<Service/>}/>
        <Route path='/cart' element={<Cartpage/>}/>
        <Route path='/placeorder' element={<Placeorder/>}/>
        
      </Routes>
    </GlobalState.Provider>
   
  )
}

export default App