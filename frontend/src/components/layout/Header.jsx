import { header } from "express-validator";
import { useState } from "react";
import {Link} from "react-router-dom";
import Navbar from "./Navbar";

function Header(){
    const [code, setCode] = useState("");
    // false = belum login
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    function handleLogin(event){
        event.preventDefault();
        if (code.trim==="") return; //apakah input kosong?

        setIsLoggedIn(true);
        setCode(""); //set kosong setelah login

    }

    function handleLogout(){
        setIsLoggedIn(false);
    }

    return(
        <header className="site-header">
            <Navbar/>
            <div className="header-auth">
                {!isLoggedIn ?(
                    <form className="login-form" onSubmit={handleLogin}>
                        <input type="password" placeholder="insert code" value={code}
                        onChange={(event)=>{setCode(event.target.value)}}
                        />
                        <button type="submit">
                            Login
                        </button>
                    </form>
                ):(
                    <div className="logged-user">
                        <span>Hi, Randy.c</span>
                        <button type="button" onClick={handleLogout}>Logout</button>
                    </div>
                )}

            </div>

        </header>


    );

}

export default Header;