import React from "react";
import NavLogo from "../assets/NavLogo.png";
import "./Header.css";

const Header = () => {
  return (
    <header>
      <nav>
        <div className="logo-content">
          <img src={NavLogo} alt="NS" />
          <span>NS Fashion ShopCatalog</span>
        </div>
        <button>Products</button>
      </nav>
    </header>
  );
};

export default Header;
