import React, { useEffect, useState } from "react";

function StoredXssDemo() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  // get the saved booking requests
  useEffect(() => {
    fetch("http://localhost:8080/api/bookings")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load booking requests");
        }

        return response.json();
      })
      .then((data) => setBookings(data))
      .catch(() => setError("Could not load booking requests"));
  }, []);

  return (
    <div className="container py-5">
      <h2>Stored XSS Test Page</h2>

      <p>Saved booking requests from the database</p>

      {error && <p className="text-danger">{error}</p>}

      {bookings.map((booking) => (
        <div className="card p-3 mb-3" key={booking.id}>
          <h5>
            {booking.firstName} {booking.lastName}
          </h5>

          <p>{booking.email}</p>

          <strong>Reason for booking</strong>

          {/* display the saved reason as html for the insecure test */}
          <div
            dangerouslySetInnerHTML={{
              __html: booking.reason || ""
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default StoredXssDemo;
