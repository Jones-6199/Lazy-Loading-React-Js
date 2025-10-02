import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Header from "./Components/Header";




function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element=
            {
            <>
            <Header/>
            <Home/>
            </>
            }  
            
            />
          <Route  path="/home" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route  path="/contact" element={<Contact/>}  />
          <Route path="*" element={<h1>404 PAGE NOT FOUND</h1>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
