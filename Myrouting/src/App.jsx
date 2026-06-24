
import { Routes, Route } from "react-router-dom"
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";


export default function App() {
  return (
    <div>
    <h1>Kodnest Technologies</h1>
    <Navbar />

    <Routes>
      <Route path="/Home" element = {<Home />}></Route>

      <Route path="/About" element = {<About />}></Route>

      <Route path="/Contact" element = {<Contact />}></Route>


    </Routes>
    </div>
  )
}