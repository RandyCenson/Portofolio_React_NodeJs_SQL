import Navbar from "./Navbar";
import { children } from "react";

function Header({children}){
    return(
        <header className="site-header">
            <div className="container">
                {children}
            </div>
        </header>
    )
}

export default Header;