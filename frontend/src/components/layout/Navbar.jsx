// import { useState } from "react";
import {NavLink} from "react-router-dom";
import { Link } from "react-router-dom";

function Navbar(){

    return(
        <nav className= "navbar">
            <Link to="/">
            Home
            </Link>
            <Link to="/projects">
            Projects
            </Link>
            <Link to="/experiences">
            Experiences
            </Link>
            <Link to="/login">
            Login
            </Link>
        </nav>
    )

}

export default Navbar;