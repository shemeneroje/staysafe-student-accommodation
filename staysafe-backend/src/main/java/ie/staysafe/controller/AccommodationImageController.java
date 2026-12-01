package ie.staysafe.controller;

import ie.staysafe.model.AccommodationImage;
import ie.staysafe.repository.AccommodationImageRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

// handle requests for accommodation gallery images
@RestController
@RequestMapping("/api/accommodations/{accommodationId}/images")
@CrossOrigin(origins = "http://localhost:5174")
public class AccommodationImageController {

    // provide access to the accommodation image repository
    private final AccommodationImageRepository imageRepository;

    // initialise the controller with the image repository
    public AccommodationImageController(
            AccommodationImageRepository imageRepository) {
        this.imageRepository = imageRepository;
    }

    // retrieve all images for a selected accommodation
    @GetMapping
    public List<AccommodationImage> getAccommodationImages(
            @PathVariable Long accommodationId) {

        // return images in their assigned display order
        return imageRepository
                .findByAccommodationIdOrderByDisplayOrderAsc(accommodationId);
    }
}

