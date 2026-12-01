import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success mb-3 sticky-top shadow-sm py-2">
      <div className="container-fluid px-3">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src="/images/Mzee wa Juice_ Freshness in Every Sip.png"
            alt="Fruit World"
            height={50}
            className="rounded-circle bg-white p-1"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold fs-4 text-warning">FRUIT WORLD</span>
            <small className="text-light" style={{ fontSize: "0.75rem" }}>
              Freshness in Every Sip & Bite
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-semibold">
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/">
                Fresh Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/addproducts">
                Add Product
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/contact">
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/videos">
                Tutorials
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {currentUser ? (
              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-warning text-dark py-2 px-3">
                  {currentUser.username || currentUser.email}
                </span>
                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/signin" className="btn btn-outline-light btn-sm px-3">
                  Sign In
                </Link>
                <Link to="/signup" className="btn btn-warning btn-sm px-3 text-dark fw-bold">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
