import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'

const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("home");

  const {getTotalCartAmount} =useContext(StoreContext);
  return (
    <div className="navbar">
      <Link to ='/'><img src={assets.logo} alt="" className="logo" /></Link>
      <ul className="navbar-menu">
        <li className={menu === "home" ? "active" : ""}>
          <Link to="/" onClick={() => setMenu("home")}>
            Home
          </Link>
        </li>

        <li className={menu === "menu" ? "active" : ""}>
          <a href="#explore-menu" onClick={() => setMenu("menu")}>
            Menu
          </a>
        </li>

        <li className={menu === "mobileApp" ? "active" : ""}>
          <a href="#app-download" onClick={() => setMenu("mobileApp")}>
            Mobile App
          </a>
        </li>

        <li className={menu === "contact" ? "active" : ""}>
          <a href="#footer" onClick={() => setMenu("contact")}>
            Contact Us
          </a>
        </li>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" className="src" />
        <div className="navbar-search-icon">
          <Link to='/cart'><img src={assets.basket_icon} alt="" className="src" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <button onClick= {()=>setShowLogin(true)}>Sign in</button>
      </div>

    </div>
  )
}

export default Navbar