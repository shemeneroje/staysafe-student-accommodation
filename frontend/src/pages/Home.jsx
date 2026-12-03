
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import { getCsrfToken } from "../api";

// store the backend api addresses
const API_URL = "http://localhost:8080/api/accommodations";
const STUDENT_API_URL = "http://localhost:8080/api/students";
const BOOKING_API_URL = "http://localhost:8080/api/bookings";

function Home() {
  // store the search text entered by the user
  const [search, setSearch] = useState("");

  // store accommodation records retrieved from the backend
  const [properties, setProperties] = useState([]);

  // track whether accommodation data is still loading
  const [loading, setLoading] = useState(true);

  // store an error message if the backend request fails
  const [error, setError] = useState("");

  // store the login and registration form details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // store the account form message
  const [authMessage, setAuthMessage] = useState("");

  // track whether a student has logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // store the selected accommodation
  const [selectedProperty, setSelectedProperty] = useState(null);

  // store the booking form details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [reason, setReason] = useState("");

  // store the booking form message
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  // get the current url and navigation function
  const location = useLocation();
  const navigate = useNavigate();

  // check which account form should be displayed
  const authMode =
    location.pathname === "/login"
      ? "login"
      : location.pathname === "/register"
      ? "register"
      : null;

  // retrieve accommodation records when the page first loads
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // send a request to the Express API
        const response = await fetch(API_URL);

        // check whether the server returned a successful response
        if (!response.ok) {
          throw new Error("Unable to retrieve accommodation data");
        }

        // convert the api response into javascript data
        const data = await response.json();

        // save the accommodation records in React state
        setProperties(data);
      } catch (err) {
        // display an error if the request fails
        setError(err.message);
      } finally {
        // stop displaying the loading message
        setLoading(false);
      }
    };

    // start retrieving the accommodation records
    fetchProperties();
  }, []);

  // decide which properties the visitor can search
  const availableProperties = isLoggedIn
    ? properties
    : properties.slice(0, 3);

  // filter the properties available to the visitor
  const visibleProperties = availableProperties.filter((property) => {
    // convert the search text to lowercase
    const searchTerm = search.toLowerCase();

    // check whether the property matches the search
    return (
      (property.location || "").toLowerCase().includes(searchTerm) ||
      (property.title || "").toLowerCase().includes(searchTerm) ||
      (property.propertyType || "").toLowerCase().includes(searchTerm)
    );
  });

  // show the login form
  const openLogin = () => {
    setAuthMessage("");
    setPassword("");
    navigate("/login");
  };

  // show the registration form
  const openRegister = () => {
    setAuthMessage("");
    setPassword("");
    navigate("/register");
  };

  // close the account form and return to the homepage
  const closeAuth = () => {
    setAuthMessage("");
    setPassword("");
    navigate("/");
  };

  // log out the student and invalidate the server session
  const handleLogout = async () => {
    try {
      const csrfToken = await getCsrfToken();
      await fetch(`${STUDENT_API_URL}/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "X-CSRF-Token": csrfToken
        }
      });
    } catch (err) {
      console.error("Logout failed", err);
    }

    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    navigate("/");
  };

  // open the selected property details
  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setFirstName("");
    setLastName("");
    setBookingEmail(email);
    setSchoolName("");
    setReason("");
    setBookingMessage("");
  };

  // close the property details
  const closePropertyDetails = () => {
    setSelectedProperty(null);
    setBookingMessage("");
  };

  // send the registration details to the backend
  const handleRegister = async (event) => {
    event.preventDefault();
    setAuthMessage("");

    try {
      // send the details to the registration api
      const csrfToken = await getCsrfToken();
      const response = await fetch(`${STUDENT_API_URL}/register`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({
          fullName,
          email,
          password
        })
      });

      // read the response from the backend
      const data = await response.json();

      // check whether the account was created
      if (response.ok) {
        setAuthMessage("Account created successfully please sign in");
        setPassword("");
        navigate("/login");
      } else {
        setAuthMessage(data.message || "Unable to create the account");
      }
    } catch (err) {
      // display a message if the server is not working
      setAuthMessage("Could not connect to the server");
    }
  };

  // send the login details to the backend
  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthMessage("");

    try {
      // send the details to the login api
      const csrfToken = await getCsrfToken();
      const response = await fetch(`${STUDENT_API_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({ email, password })
      });

      // read the response from the backend
      const data = await response.json();

      // check whether the login was successful
      if (response.ok) {
        setIsLoggedIn(true);
        setAuthMessage("");
        setPassword("");
        navigate("/");
      } else {
        setAuthMessage(data.message || "Invalid email or password");
      }
    } catch (err) {
      // display a message if the server is not working
      setAuthMessage("Could not connect to the server");
    }
  };

  // submit a booking request to the backend
  const handleBooking = async (event) => {
    event.preventDefault();
    setBookingMessage("");

    // check whether the student is signed in
    if (!isLoggedIn) {
      setSelectedProperty(null);
      openLogin();
      return;
    }

    setBookingLoading(true);

    try {
      // send the booking details to the booking api
      const csrfToken = await getCsrfToken();
      const response = await fetch(BOOKING_API_URL, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email: bookingEmail,
          schoolName,
          reason,
          accommodationId: selectedProperty.id
        })
      });

      // read the response from the backend
      const data = await response.json();

      // check whether the booking was saved
      if (response.ok) {
        setBookingMessage("Your booking request has been submitted successfully");
        setFirstName("");
        setLastName("");
        setBookingEmail(email);
        setSchoolName("");
        setReason("");
      } else {
        setBookingMessage(data.message || "Unable to submit your booking request");
      }
    } catch (err) {
      // display a message if the request fails
      setBookingMessage("Could not connect to the server");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <>
      {/* display the main navigation bar */}
      <Navbar
        isLoggedIn={isLoggedIn}
        studentEmail={email}
        onLogout={handleLogout}
      />

      {/* display the homepage behind the account form */}
      <div className={authMode ? "home-content blurred" : "home-content"}>
        {/* introduce the staysafe application */}
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <span className="hero-label">
                  STUDENT LIVING MADE SIMPLE
                </span>

                <h1 className="hero-title">
                  Find your perfect
                  <span> student home.</span>
                </h1>

                <p className="hero-description">
                  Discover affordable comfortable and reliable
                  student accommodation across Ireland.
                </p>

                {/* take the user to the accommodation listings */}
                <a href="#properties" className="btn btn-primary btn-lg">
                  Explore Accommodation
                </a>
              </div>

              <div className="col-lg-5 mt-5 mt-lg-0">
                <div className="hero-card">
                  <div className="hero-card-icon">🏡</div>

                  <h3>Your next chapter starts here.</h3>

                  <p>
                    Find a place that feels like home while
                    you focus on your studies.
                  </p>

                  {/* highlight important staysafe features */}
                  <div className="hero-stat">
                    <div>
                      <h4>Easy</h4>
                      <small>Property search</small>
                    </div>

                    <div>
                      <h4>Secure</h4>
                      <small>Student accounts</small>
                    </div>

                    <div>
                      <h4>Simple</h4>
                      <small>Booking process</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* display the accommodation listings and search field */}
        <section id="properties" className="container py-5">
          <div className="section-heading">
            <span className="hero-label">EXPLORE YOUR OPTIONS</span>
            <h2>Featured Accommodation</h2>
            <p>Find a space that suits your lifestyle and budget.</p>
          </div>

          {/* allow users to search for accommodation */}
          <div className="row mb-4">
            <div className="col-lg-6">
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search by city property or accommodation type"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {/* INSECURE: render untrusted search input as HTML for XSS demonstration */}
              {search.trim() && (
                <p
                  className="text-muted mt-3"
                  dangerouslySetInnerHTML={{
                    __html: `Showing results for: ${search}`
                  }}
                />
              )}
            </div>
          </div>

          {/* show a message while accommodation data is loading */}
          {loading && (
            <div className="text-center py-5">
              <p>Loading accommodation...</p>
            </div>
          )}

          {/* show an error if the backend request fails */}
          {!loading && error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* display accommodation cards after the data loads */}
          {!loading && !error && (
            <>
              <div className="row g-4">
                {visibleProperties.length > 0 ? (
                  visibleProperties.map((property) => (
                    <div className="col-md-6 col-lg-4" key={property.id}>
                      <PropertyCard
                        property={property}
                        isLoggedIn={isLoggedIn}
                        onViewDetails={handleViewDetails}
                        onLogin={openLogin}
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <h5>No accommodation found</h5>
                    <p className="text-muted">
                      Try searching for another location or property type.
                    </p>
                  </div>
                )}
              </div>

              {/* ask visitors to sign in before viewing more properties */}
              {!isLoggedIn && properties.length > 3 && (
                <div className="text-center mt-5">
                  <p>
                    Sign in to explore all available accommodation.
                  </p>
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={openLogin}
                  >
                    View More Properties
                  </button>
                </div>
              )}

              {/* show all properties after login */}
              {isLoggedIn && (
                <div className="text-center mt-4">
                  <p className="text-success">
                    You are signed in and can view all accommodation.
                  </p>
                </div>
              )}
            </>
          )}
        </section>

        {/* explain the three main steps in the staysafe process */}
        <section id="how-it-works" className="how-section py-5">
          <div className="container text-center">
            <span className="hero-label">SIMPLE PROCESS</span>
            <h2 className="mb-5">How StaySafe Works</h2>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="step-card">
                  <div className="step-number">01</div>
                  <h5>Find a Property</h5>
                  <p>Browse available student accommodation.</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="step-card">
                  <div className="step-number">02</div>
                  <h5>Request a Booking</h5>
                  <p>Submit a request for your preferred property.</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="step-card">
                  <div className="step-number">03</div>
                  <h5>Move Into Your New Home</h5>
                  <p>Manage your accommodation through StaySafe.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* display the application footer */}
        <footer className="footer-section">
          <div className="container text-center py-4">
            <h5>StaySafe</h5>

            <p className="mb-0">
              Student accommodation made simple.
            </p>

            <small>© 2026 StaySafe. Academic project.</small>
          </div>
        </footer>
      </div>

      {/* display the account form over the blurred homepage */}
      {authMode && (
        <div className="auth-overlay">
          <div className="auth-box">
            <button
              type="button"
              className="auth-close"
              onClick={closeAuth}
              aria-label="Close account form"
            >
              ×
            </button>

            <div className="auth-logo">S</div>

            {authMode === "login" ? (
              <>
                <h2 className="text-center mb-2">Welcome Back</h2>
                <p className="text-center text-muted mb-4">
                  Sign in to explore all student accommodation.
                </p>

                <form onSubmit={handleLogin}>
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  {authMessage && (
                    <div className="alert alert-info" role="alert">
                      {authMessage}
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary w-100">
                    Sign In
                  </button>
                </form>

                <p className="text-center mt-4 mb-0">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="auth-switch"
                    onClick={openRegister}
                  >
                    Register
                  </button>
                </p>
              </>
            ) : (
              <>
                <h2 className="text-center mb-2">Create an Account</h2>
                <p className="text-center text-muted mb-4">
                  Join StaySafe to find your student home.
                </p>

                <form onSubmit={handleRegister}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create a password"
                      required
                    />
                  </div>

                  {authMessage && (
                    <div className="alert alert-info" role="alert">
                      {authMessage}
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary w-100">
                    Create Account
                  </button>
                </form>

                <p className="text-center mt-4 mb-0">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="auth-switch"
                    onClick={openLogin}
                  >
                    Sign In
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* display the selected property details and booking form */}
      {selectedProperty && isLoggedIn && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.65)", zIndex: 2000 }}
        >
          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <div>
                  <h4 className="modal-title">
                    {selectedProperty.title}
                  </h4>
                  <p className="text-muted mb-0">
                    <i className="bi bi-geo-alt"></i>{" "}
                    {selectedProperty.location}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-close"
                  onClick={closePropertyDetails}
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-4">
                  {/* display the property information */}
                  <div className="col-lg-6">
                    <h5 className="fw-bold mb-3">Property Information</h5>

                    <div className="mb-3">
                      <span className="text-muted">Monthly rent</span>
                      <h3 className="text-primary">
                        €{selectedProperty.price} / month
                      </h3>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <div className="border rounded p-3 h-100">
                          <i className="bi bi-house-door"></i>
                          <p className="text-muted mb-1">Property type</p>
                          <strong>
                            {selectedProperty.propertyType || "Student accommodation"}
                          </strong>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="border rounded p-3 h-100">
                          <i className="bi bi-door-closed"></i>
                          <p className="text-muted mb-1">Bedrooms</p>
                          <strong>
                            {selectedProperty.bedrooms ?? "Not specified"}
                          </strong>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="border rounded p-3 h-100">
                          <i className="bi bi-people"></i>
                          <p className="text-muted mb-1">Other occupants</p>
                          <strong>
                            {selectedProperty.occupants ?? "Not specified"}
                          </strong>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="border rounded p-3 h-100">
                          <i className="bi bi-geo-alt"></i>
                          <p className="text-muted mb-1">Location</p>
                          <strong>{selectedProperty.location}</strong>
                        </div>
                      </div>
                    </div>

                    <h6 className="fw-bold">About this property</h6>
                    <p>{selectedProperty.description}</p>

                    <h6 className="fw-bold">Facilities</h6>
                    <p>
                      {selectedProperty.facilities || "Contact us for facility information"}
                    </p>
                  </div>

                  {/* display the booking request form */}
                  <div className="col-lg-6">
                    <div className="border rounded p-4">
                      <h5 className="fw-bold mb-2">Request This Property</h5>
                      <p className="text-muted">
                        Complete the form to send your booking request.
                      </p>

                      <form onSubmit={handleBooking}>
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="form-label">First Name</label>
                            <input
                              type="text"
                              className="form-control"
                              value={firstName}
                              onChange={(event) => setFirstName(event.target.value)}
                              required
                            />
                          </div>

                          <div className="col-md-6 mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                              type="text"
                              className="form-control"
                              value={lastName}
                              onChange={(event) => setLastName(event.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="mb-3">
                          <label className="form-label">Email Address</label>
                          <input
                            type="email"
                            className="form-control"
                            value={bookingEmail}
                            onChange={(event) => setBookingEmail(event.target.value)}
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label">School or College</label>
                          <input
                            type="text"
                            className="form-control"
                            value={schoolName}
                            onChange={(event) => setSchoolName(event.target.value)}
                            placeholder="Enter your school or college"
                            required
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label">
                            Reason for booking and any questions
                          </label>
                          <textarea
                            className="form-control"
                            rows="4"
                            value={reason}
                            onChange={(event) => setReason(event.target.value)}
                            placeholder="Explain why you are requesting this property"
                            required
                          ></textarea>
                        </div>

                        {bookingMessage && (
                          <div className="alert alert-info" role="alert">
                            {bookingMessage}
                          </div>
                        )}

                        <button
                          type="submit"
                          className="btn btn-primary w-100"
                          disabled={bookingLoading}
                        >
                          {bookingLoading ? "Submitting..." : "Submit Booking Request"}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={closePropertyDetails}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// make the home component available to the rest of the application
export default Home;
