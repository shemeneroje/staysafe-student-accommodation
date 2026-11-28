import React from "react";

function PropertyCard({ property }) {
  return (
    <div className="card property-card h-100 border-0 shadow-sm">
      <div className="property-image-wrapper">
        <img
          src={property.image}
          className="card-img-top property-image"
          alt={property.title}
        />
        <span className="badge bg-success property-badge">
          {property.type}
        </span>
      </div>

      <div className="card-body p-4">
        <p className="text-muted mb-2">
          <i className="bi bi-geo-alt"></i> {property.location}
        </p>

        <h5 className="card-title fw-bold">{property.title}</h5>

        <p className="text-muted">
          {property.description}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-4">
          <div>
            <span className="property-price">
              €{property.price}
            </span>
            <small className="text-muted"> / month</small>
          </div>

          <button className="btn btn-outline-primary btn-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
