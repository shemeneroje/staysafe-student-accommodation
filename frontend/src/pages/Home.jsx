import React, { useState } from "react";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";

const properties = [
  {
    id: 1,
    title: "Modern Student Apartment",
    location: "Dublin, Ireland",
    price: 750,
    type: "Apartment",
    description: "Modern accommodation with a fully equipped kitchen.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
  },
  {
    id: 2,
    title: "Comfortable Shared House",
    location: "Cork, Ireland",
    price: 550,
    type: "Shared House",
    description: "Affordable student living with shared facilities.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
  },
  {
    id: 3,
    title: "Private Student Studio",
    location: "Galway, Ireland",
    price: 850,
    type: "Studio",
    description: "Private studio close to local universities.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
  }
];

function Home() {
  const [search, setSearch] = useState("");

  const filteredProperties = properties.filter((property) => {
    const searchTerm = search.toLowerCase();

    return (
      property.location.toLowerCase().includes(searchTerm) ||
      property.title.toLowerCase().includes(searchTerm) ||
      property.type.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <>
      <Navbar />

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
                Discover affordable, comfortable and reliable
                student accommodation across Ireland.
              </p>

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

      <section id="properties" className="container py-5">
        <div className="section-heading">
          <span className="hero-label">EXPLORE YOUR OPTIONS</span>
          <h2>Featured Accommodation</h2>
          <p>Find a space that suits your lifestyle and budget.</p>
        </div>

        <div className="row mb-4">
          <div className="col-lg-6">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search by city, property or accommodation type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-4">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <div className="col-md-6 col-lg-4" key={property.id}>
                <PropertyCard property={property} />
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
      </section>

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

      <section id="account" className="container py-5 text-center">
        <h2>Ready to find your student home?</h2>
        <p className="text-muted">
          Student registration and login will be implemented in our next development stage.
        </p>
        <a href="#properties" className="btn btn-primary btn-lg">
          Explore Properties
        </a>
      </section>

      <footer className="footer-section">
        <div className="container text-center py-4">
          <h5>StaySafe</h5>
          <p className="mb-0">
            Student accommodation made simple.
          </p>
          <small>© 2026 StaySafe. Academic project.</small>
        </div>
      </footer>
    </>
  );
}

export default Home;
