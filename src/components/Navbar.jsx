import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      

      <div className="navbar-nav">
      <Link className="navbar-brand" to="/">
        Product Management
      </Link>
        <Link className="nav-link" to="/add-product">
          Add Product
        </Link>

        <Link className="nav-link" to="/login">
          Log in
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;