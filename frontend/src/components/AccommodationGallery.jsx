import React, { useEffect, useState } from "react";

// display a photo gallery for a selected accommodation
function AccommodationGallery({ accommodationId, title }) {

  // store the images retrieved from the backend
  const [images, setImages] = useState([]);

  // track the currently displayed image
  const [currentImage, setCurrentImage] = useState(0);

  // track whether the images are loading
  const [loading, setLoading] = useState(true);

  // retrieve gallery images when the accommodation changes
  useEffect(() => {
    const fetchImages = async () => {
      try {
        // request images from the spring boot api
        const response = await fetch(
          `http://localhost:8080/api/accommodations/${accommodationId}/images`
        );

        // check whether the request was successful
        if (!response.ok) {
          throw new Error("Unable to load accommodation images");
        }

        // convert the response into javascript data
        const data = await response.json();

        // save the images in react state
        setImages(data);
        setCurrentImage(0);
      } catch (error) {
        // display an empty gallery if the request fails
        setImages([]);
        console.error("Gallery loading failed", error);
      } finally {
        // stop displaying the loading state
        setLoading(false);
      }
    };

    fetchImages();
  }, [accommodationId]);

  // move to the previous image
  const showPrevious = () => {
    setCurrentImage((previous) =>
      previous === 0 ? images.length - 1 : previous - 1
    );
  };

  // move to the next image
  const showNext = () => {
    setCurrentImage((previous) =>
      previous === images.length - 1 ? 0 : previous + 1
    );
  };

  // display a loading message while images are retrieved
  if (loading) {
    return (
      <div className="property-image-wrapper d-flex align-items-center justify-content-center">
        <p>Loading photos...</p>
      </div>
    );
  }

  // display a message when no gallery images are available
  if (images.length === 0) {
    return (
      <div className="property-image-wrapper d-flex align-items-center justify-content-center">
        <p>No photos available</p>
      </div>
    );
  }

  return (
    <div className="property-image-wrapper gallery-wrapper">

      {/* display the currently selected accommodation image */}
      <img
        src={images[currentImage].imageUrl}
        className="card-img-top property-image"
        alt={images[currentImage].altText || title}
      />

      {/* display the accommodation type outside the gallery */}
      <span className="gallery-counter">
        {currentImage + 1} / {images.length}
      </span>

      {/* allow students to move to the previous image */}
      {images.length > 1 && (
        <button
          type="button"
          className="gallery-arrow gallery-previous"
          onClick={showPrevious}
          aria-label="Previous image"
        >
          &#10094;
        </button>
      )}

      {/* allow students to move to the next image */}
      {images.length > 1 && (
        <button
          type="button"
          className="gallery-arrow gallery-next"
          onClick={showNext}
          aria-label="Next image"
        >
          &#10095;
        </button>
      )}

      {/* allow students to select an image directly */}
      <div className="gallery-dots">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className={`gallery-dot ${
              currentImage === index ? "active" : ""
            }`}
            onClick={() => setCurrentImage(index)}
            aria-label={`View image ${index + 1}`}
            aria-current={currentImage === index ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

// make the gallery available to other components
export default AccommodationGallery;
