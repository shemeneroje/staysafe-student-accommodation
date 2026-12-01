package ie.staysafe.repository;

import ie.staysafe.model.AccommodationImage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// manage database operations for accommodation images
public interface AccommodationImageRepository
        extends JpaRepository<AccommodationImage, Long> {

    // retrieve all images for an accommodation in display order
    List<AccommodationImage> findByAccommodationIdOrderByDisplayOrderAsc(Long accommodationId);
}

