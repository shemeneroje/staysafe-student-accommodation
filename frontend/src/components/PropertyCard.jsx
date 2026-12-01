import React from "react";
import AccommodationGallery from "./AccommodationGallery";

// display accommodation details and its photo gallery
function PropertyCard({ property, isLoggedIn, onViewDetails, onLogin }) {
  // open the property details or request a login
  const handleViewDetails = () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }

    onViewDetails(property);
  };

  return (
    <div className="card property-card h-100 border-0 shadow-sm">

      {/* display the accommodation photo gallery */}
      <AccommodationGallery
        accommodationId={property.id}
        title={property.title}
      />

      {/* display the accommodation details */}
      <div className="card-body p-4">
        <p className="text-muted mb-2">
          <i className="bi bi-geo-alt"></i> {property.location}
        </p>

        <h5 className="card-title fw-bold">
          {property.title}
        </h5>

        <p className="text-muted">
          {property.description}
        </p>

        {/* display the monthly price and details button */}
        <div className="d-flex justify-content-between align-items-center mt-4">
          <div>
            <span className="property-price">
              €{property.price}
            </span>

            <small className="text-muted"> / month</small>
          </div>

          <button
            className="btn btn-outline-primary btn-sm"
            onClick={handleViewDetails}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

// make the property card available to other components
export default PropertyCard;
