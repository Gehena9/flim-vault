import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Movies from './components/Movies'
import Watchlist from './components/watchList'
import { BrowserRouter, Routes, Route} from "react-router-dom"
import Banner from './components/Banner'
import MovieCard from './components/MovieCard'
// import { Routes } from "react-router"

function App() {
 
return (
    <>
    <BrowserRouter>
    
    <Navbar/>
 <Routes>
  <Route path='/' element={ <> <Banner/> <Movies/> </>}/>
   <Route path='/watchlist' element={  <Watchlist/>}/>
 
    </Routes>
  
    </BrowserRouter>
  
  
  
      
    </>
  )
}

export default App
