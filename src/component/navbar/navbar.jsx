import React from "react";
 import img from '../../assets/q.png';
import "./navbar.css"
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <nav className="nav">
         <img src={img} alt="port" height={150} width={240} className="pp" /> 

        <ul className="ul">
          <li className="li"><NavLink to="/" className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  } className="a">Home</NavLink></li>
          <li className="li"><NavLink to="/services"className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  } className="a">Services</NavLink></li>
          <li className="li"><NavLink to="/about"className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  } className="a">About </NavLink></li>
          <li className="li"><NavLink to="/portfolio"className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  } className="a">Portfolio</NavLink></li>
        </ul>
        <button>Contact Us</button>
      </nav>

    </>
  )
}
export default Navbar;