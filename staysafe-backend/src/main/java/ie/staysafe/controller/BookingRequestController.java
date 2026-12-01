package ie.staysafe.controller;

import ie.staysafe.model.BookingRequest;
import ie.staysafe.repository.BookingRequestRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5174")
public class BookingRequestController {

    private final BookingRequestRepository bookingRepository;

    public BookingRequestController(BookingRequestRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // submit a booking request
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest booking) {

        BookingRequest savedBooking = bookingRepository.save(booking);

        return ResponseEntity.ok(savedBooking);
    }

    // get all booking requests
    @GetMapping
    public List<BookingRequest> getAllBookings() {
        return bookingRepository.findAll();
    }
}
