import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Projects from "../pages/Projects";
import ProjectDetail from "../pages/ProjectDetail";
import Experiences from "../pages/Experiences";
import ExperienceDetail from "../pages/ExperienceDetail";
import Login from "../pages/Login";
// components
import Header from "../components/layout/Header"
import Navbar from "../components/layout/Navbar";

function Router(){
    return(
        <BrowserRouter>
        <Header>
            <Navbar/>
        </Header>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/projects" element={<Projects/>}/>
            <Route path="/project/:id" element={<ProjectDetail/>}/>
            <Route path="/experiences" element={<Experiences/>}/>
            <Route path="/experience/:id" element={<ExperienceDetail/>}/>
            <Route path="/login" element={<Login/>}/>
        </Routes>


        </BrowserRouter>
    );
}

export default Router;