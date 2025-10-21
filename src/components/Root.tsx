import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";
import {Route, Routes} from "react-router-dom";
import Education from "./mains/Education";
import Home from "./mains/Home";
import Skills from "./mains/Skills";
import Experience from "./mains/Experience";
import Projects from "./mains/Projects";
import Interests from "./mains/Interests";
import CenterAll from "./CenterAll";

export default function Root(){
    return(
        <>
            <Header />
            <CenterAll>
                <Nav />
                <Routes>
                    <Route path={'/'} element={<Home />}/>
                    <Route path={'/skills'} element={<Skills />}/>
                    <Route path={'/education'} element={<Education />}/>
                    <Route path={'/experience'} element={<Experience />}/>
                    <Route path={'/projects'} element={<Projects />}/>
                    <Route path={'/interests'} element={<Interests />}/>
                </Routes>
            </CenterAll>
            <Footer />
        </>
    )
}