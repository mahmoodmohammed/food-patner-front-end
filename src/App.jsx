import { useState } from 'react'

import './App.css'
import { Route,Routes } from 'react-router-dom'

import { Addfood } from './pages/AddFood/Addfood'
import  Listfood  from './pages/ListFoods/Listfood'
import { Orders } from './pages/Orders/Orders'
import { Menubar } from './components/Menubar/Menubar'
import { Sidebar } from './components/Sidebar/Sidebar'

import { ToastContainer, toast } from "react-toastify";

function App() {
 const[isVisible,setIsVisible]=useState(true)

 const toggleSidebar=()=>{
  setIsVisible(!isVisible)
 }

  return (
      <div className="d-flex" id="wrapper">
           
        
         
         <Sidebar sidebarvisible={isVisible}/>
            <div id="page-content-wrapper">

  <Menubar toggleSidebar={toggleSidebar}/>

  <ToastContainer/>
              
             
                <div className="container-fluid">
                  <Routes>
                    <Route path='/add' element={<Addfood/>}/>
                    <Route path='/list' element={<Listfood/>}/>
                    <Route path='/orders' element={<Orders/>}/>
                    <Route path='/' element={<Listfood/>}/>
                  </Routes>
                </div>
            </div>
        </div>
  )
}

export default App
