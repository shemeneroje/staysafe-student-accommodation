package ie.staysafe.repository;

import ie.staysafe.model.Accommodation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccommodationRepository
        extends JpaRepository<Accommodation, Long> {
}

