import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import Header from "./Components/Header";
import NavBar from "./Components/NavBar";
import ConfirmationOrder from "./Components/ConfirmationOrder";
import Products from "./Components/Products";
import Features from "./Components/Features";
import News from "./Components/News";
import OrdersNotConfirmed from "./Components/OrdersNotConfirmed";
import Users from "./Components/Users";
import UsersDetails from "./Components/UsersDetails";
import AdminDetails from "./Components/AdminDetails";
import Profile from "./Components/Profile";

const LazyLoading = React.lazy(() => import("./Components/About"));

function App() {
  return (
    <div className="App">
      <Router>
        <contextProvider>

      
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

          <Route
            path="/about"
            element={
              <Suspense fallback={<h1>Loading...</h1>}>
                <LazyLoading />
              </Suspense>
            }
          />

          <Route path="/contact" element={<Contact />} />
          <Route path="/ConfirmationOrder" element={<ConfirmationOrder />} />

          <Route path="/products" element={<Products />}>
            <Route path="Features" element={<Features />} />
            <Route path="News" element={<News />} />
          </Route>

          <Route path="/OrdersNotConfirmed" element={<OrdersNotConfirmed />} />

          <Route path="/Users" element={<Users />}>
            <Route path=":userId" element={<UsersDetails />} />
            <Route path="Admin" element={<AdminDetails />} />
          </Route>

          <Route path="*" element={<h1>404 PAGE NOT FOUND</h1>} />
          <Route path="/profile" element={<Profile/>}  />
        </Routes>
          </contextProvider>
      </Router>
    </div>
  );
}

export default App;
