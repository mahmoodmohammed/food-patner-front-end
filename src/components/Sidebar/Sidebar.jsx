import React from 'react'
import { Link } from 'react-router-dom'
import Image from "../../assets/image.png"
export const Sidebar = ({sidebarvisible}) => {
  return (
     <div className={`border-end bg-white ${sidebarvisible?'':'d-none'}`} id="sidebar-wrapper">
                <div className="sidebar-heading border-bottom bg-light">

 <img src={Image.png} alt="" width={48} height={48} />

                </div>
                <div className="list-group list-group-flush">
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="add">
                     <i className="bi bi-plus-circle me-2"></i>Add Food</Link>
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="list">
                    <i className="bi bi-list me-2"></i>ListFood</Link>

                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="orders">
                    <i className="bi bi-cart me-2"></i>Orders</Link>
                   
                </div>
            </div>
  )
}
