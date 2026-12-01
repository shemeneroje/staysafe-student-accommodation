package ie.staysafe.controller;

import ie.staysafe.model.BookingRequest;
import ie.staysafe.repository.BookingRequestRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import jakarta.servlet.http.HttpSession;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
public class BookingRequestController {

    private final BookingRequestRepository bookingRepository;

    public BookingRequestController(BookingRequestRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // submit a booking request
    @PostMapping
    public ResponseEntity<?> createBooking(
            @RequestBody BookingRequest booking,
            HttpSession session) {

        // check that a student is logged in
        Long studentId = (Long) session.getAttribute("studentId");

        if (studentId == null) {
            return ResponseEntity.status(401)
                    .body("Please log in before submitting a booking request");
        }

        // associate the booking with the authenticated student
        booking.setStudentId(studentId);

        // save the booking request after authentication
        BookingRequest savedBooking = bookingRepository.save(booking);

        return ResponseEntity.ok(savedBooking);
    }

    // get all booking requests
    @GetMapping
    public ResponseEntity<?> getAllBookings(HttpSession session) {

        // check that a student is logged in
        Long studentId = (Long) session.getAttribute("studentId");

        if (studentId == null) {
            return ResponseEntity.status(401)
                    .body("Please log in to view booking requests");
        }

        // retrieve only booking requests belonging to the logged-in student
        List<BookingRequest> studentBookings =
                bookingRepository.findByStudentId(studentId);

        return ResponseEntity.ok(studentBookings);
    }
}
