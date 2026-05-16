import React from 'react'
import './Home.css'
import Sidebar from '../../Component/Sidebar/Sidebar'
import Feed from '../../Component/Feed/Feed'
import { useState } from 'react'





const Home = ({sidebar}) => {

const [category ,setcategory]=useState(0)


  return (
    <div>
     
      
       <Sidebar sidebar={sidebar}  category= {category} setcategory={setcategory}/>
       <div className={`container ${sidebar ? "" : "large-container"}`}>
       <Feed category={category}/>

       </div>
    </div>
  )
}

export default Home