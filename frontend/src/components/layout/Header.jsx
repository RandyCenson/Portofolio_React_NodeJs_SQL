import { header } from "express-validator";
import Navbar from "./Navbar";

function Header(){
    return(
        <header>
            <Navbar/>
        </header>
    )
}

export default Header;