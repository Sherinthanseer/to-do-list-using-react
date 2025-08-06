import React from 'react'

import Navbar from './Navbar'
import { DefaultSidebar } from './organisms/Sidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (

   <> 
   <div style={{display:"flex"}}>
       
   <div style={{flex:2}}>
     <DefaultSidebar/>
   </div>
    <div className='main' style={{width:"100%" , height:"100vh", backgroundColor:"black",color:'white' ,padding:50}}>
        <Outlet/>
    </div>
   </div>
  
</>
    
  )
}

export default Layout