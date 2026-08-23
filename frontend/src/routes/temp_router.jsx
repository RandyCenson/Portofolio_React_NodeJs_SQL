import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login"
import Projects from "../pages/Projects"
import ProjectDetail from "../pages/ProjectDetail"
import Experiences from "../pages/Experiences"

import Header from "../components/layout/Header"

function Router(){
    return(
        <BrowserRouter>
        <Routes>
            <Route
                path = "/"
                element = {<Home/>}
            />
            <Route
                path = "/projects"
                element = {<Projects />}
            />
            <Route
                path = "/project/:id"
                element = {<ProjectDetail/>}
            />
            <Route
                path = "/experiences"
                element = {<Experiences/>}
            />
            <Route
                path = "/"
                element = {<Home/>}
            />
            <Route
                path = "/login"
                element = {<Login/>}
            />
            
        </Routes>
        </BrowserRouter>
    )
}

export default Router;