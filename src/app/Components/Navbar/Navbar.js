import React from 'react'
import "./Navbar.css"
import Link from "next/link";
const Navbar = () => {
  return (
    <div>
      <div className="navbar">
        <div className="Brand_name">Evo-Lution</div>
      
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/explore">Explore</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
      
     
    </div>
  )
}

export default Navbar

