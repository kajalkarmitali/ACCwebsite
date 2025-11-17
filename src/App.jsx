import {BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Components/Home/Home";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Gallary from "./Components/Gallary/Gallary";
import Video from "./Components/Video/Video";


function App() {
  return (
    <div className="App">
      
      <Header />

      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path= "/about" element={ <About/> } />
        <Route path= "/gallary" element={ <Gallary/> } />
        <Route path= "/video" element={ <Video/> } />
        <Route path= "/contact" element={ <Contact/> } />
      </Routes>

      <Footer/>
      
    </div>
  );
}

export default App;
