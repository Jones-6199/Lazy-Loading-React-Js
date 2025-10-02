import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Header from "./Components/Header";
import NavBar from "./Components/NavBar";
import "./index.css";
import ConfirmationOrder from "./Components/ConfirmationOrder";
import Products from "./Components/Products";
import Features from "./Components/Features";
import News from "./Components/News";
import OrdersNotConfirmed from "./Components/OrdersNotConfirmed";
import Users from "./Components/Users";
import UsersDetails from "./Components/UsersDetails";
import AdminDetails from "./Components/AdminDetails";

function App() {
  return (
    <div className="App">
      <Router>
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Home />
              </>
            }
          />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1>404 PAGE NOT FOUND</h1>} />
          <Route path="/ConfirmationOrder" element={<ConfirmationOrder />} />
          <Route path="/products" element={<Products />}>
            <Route path="Features" element={<Features />} />
            <Route path="News" element={<News />} />
          </Route>

          <Route path="/OrdersNotConfirmed" element={<OrdersNotConfirmed />} />
          <Route path="/Users" element={<Users />}>
            <Route path="/Users/:userId" element={<UsersDetails />} />
            <Route path="/Users/Admin" element={<AdminDetails />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
