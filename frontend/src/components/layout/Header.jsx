import { header } from "express-validator";
import Navbar from "./Navbar";
import { Children } from "react";

function Header({Childrens}){
    return(
        <header className="site-header">
            <div className="container">
                {Children}
            </div>
        </header>
    )
}

export default Header;