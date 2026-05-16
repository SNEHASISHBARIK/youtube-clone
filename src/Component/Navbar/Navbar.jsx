import React from 'react'
import './Navbar.css'
import menu from '../../assets/menu.png'
import logo from '../../assets/logo.png'
import search from '../../assets/search.png'
import upload from '../../assets/upload.png'
import more from '../../assets/more.png'
import notification from '../../assets/notification.png'
import profile from '../../assets/jack.png'
import { Link } from 'react-router-dom'
import { useState } from 'react'


const Navbar = ({setsidebar}) => {


  return (
   <nav className='flex-div'>

   <div className='nav-left flex-div'>
      <img className='menu-icon'  onClick={()=>setsidebar(prev=>prev === false? true:false)} src={menu} alt="menu" />
      <Link to='/'><img className='logo' src={logo} alt="logo" /></Link>
   </div>

   <div className="nav-middle">
      <div className="search-box flex-div">
         <input type="text" placeholder='Search'/>
         <img src={search} alt="" />
      </div>
   </div>

   <div className="nav-right flex-div">
      <img src={upload} alt="" />
      <img src={more} alt="" />
      <img src={notification} alt="" />
      <img src={profile} alt="" className='user-icon'/>
   </div>

</nav>
  )
}

export default Navbar