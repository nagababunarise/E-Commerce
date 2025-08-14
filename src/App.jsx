import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import "./App.css";
import ProductsList from "./Components/ProductsList";
import Footer from "./Components/Footer";
import ProductNotFound from "./Components/ProductNotFound";

const App = () => {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<ProductsList />} />
          <Route path="/product/:id" element={<ProductNotFound />} />
        </Routes>
        <hr />
        <Footer />
      </Router>
    </div>
  );
};

export default App;
