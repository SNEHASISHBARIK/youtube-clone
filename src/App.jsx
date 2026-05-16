import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Video from './Pages/Video/Video'
import User from './Pages/User/User'
import { useState } from 'react'

function App() {
const [sidebar ,setsidebar]=useState(true) ;


  return (
    <>
      <Navbar  setsidebar={setsidebar} />

      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
        <Route path='/user' element={<User />} />
      </Routes>
    </>
  )
}

export default App