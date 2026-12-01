
import React from "react";
import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, studentEmail, onLogout }) {
  // display the website navigation
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* link the logo to the homepage */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <span className="brand-icon">S</span> StaySafe
        </Link>

        {/* display the mobile navigation button */}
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

        {/* display the navigation links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#properties">
                Find Accommodation
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#how-it-works">
                How It Works
              </a>
            </li>
          </ul>

          {/* show account buttons when the student is logged out */}
          <div className="d-flex gap-2 align-items-center">
            {!isLoggedIn ? (
              <>
                <Link to="/login" className="btn btn-outline-primary">
                  Sign In
                </Link>

                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <span className="text-muted">
                  Welcome {studentEmail}
                </span>

                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={onLogout}
                >
                  Log Out
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
