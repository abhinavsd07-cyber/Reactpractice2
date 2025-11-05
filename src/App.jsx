import "./App.css";
import { Route, Router, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Features from "./Features";
import Components from "./Components";
import Header from "./Header";

function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/components" element={<Components />} />
      </Routes>
    </>
  );
}

export default App;
