package ie.staysafe.repository;

import ie.staysafe.model.BookingRequest;
import org.springframework.data.jpa.repository.JpaRepository;

// manage booking requests in the database
public interface BookingRequestRepository
        extends JpaRepository<BookingRequest, Long> {
}

