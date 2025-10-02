import React from "react";
import { NavLink } from "react-router-dom";
import './NavBarStyles.css'

export default function NavBar() {


const navBarStyles = ({isActive}) => {
    return{
        fontWeight: isActive ? "bold" : 'normal',
        textDecoration: isActive ? "none" : "underline",

    }
}




  return (

<div>






      <nav style={{
        display:'flex',
        justifyContent:'space-between',
        alignContent:'center',
        background:'grey'
      }}>
        <NavLink  style={navBarStyles}  to="/">Home</NavLink>
        <NavLink style={navBarStyles}   to="/about">About</NavLink>
        <NavLink  style={navBarStyles} to="/contact">Contact</NavLink>
        <NavLink style={navBarStyles} to='/products'  >Products</NavLink>
        <NavLink style={navBarStyles} to="/Profile" >Profile</NavLink>
      </nav>
    </div>
  );
}
