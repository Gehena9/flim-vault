import React from 'react'
import logo from '../MovieLogo.jpg';
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    
      <div className='flex border space-x-8 items-centre pl-3 py-4'>

        
        <img className='w-[50px]' src={logo} alt="logo"  />
        <Link className ='text-blue-700 text-4xl font-bold' to="/">Home</Link>
        <Link className ='text-blue-700 text-4xl font-bold' to="/watchlist">Watchlist</Link>
      </div>
    
  )
}

export default Navbar
