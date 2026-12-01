package ie.staysafe.repository;

import ie.staysafe.model.BookingRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

// manage booking requests in the database
public interface BookingRequestRepository
        extends JpaRepository<BookingRequest, Long> {

    // retrieve booking requests belonging to a specific student
    List<BookingRequest> findByStudentId(Long studentId);
}


