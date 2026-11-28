import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className = 'navbar display-block'>
        <ul classname = 'flex flex-row flex-around'>
            <li className = "list">Home</li>
            <li className = "list">About</li>
            <li className = "list">Contact</li>
            <li className = "list">Service</li>
        </ul>
    </div>
  )
}

export default Navbar