package ie.staysafe.controller;

import ie.staysafe.model.Accommodation;
import ie.staysafe.repository.AccommodationRepository;
import ie.staysafe.repository.InsecureAccommodationSearchRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accommodations")
@CrossOrigin(origins = "http://localhost:5174")
public class AccommodationController {

    private final AccommodationRepository repository;
    private final InsecureAccommodationSearchRepository searchRepository;

    public AccommodationController(
            AccommodationRepository repository,
            InsecureAccommodationSearchRepository searchRepository) {
        this.repository = repository;
        this.searchRepository = searchRepository;
    }

    // Get all accommodation records
    @GetMapping
    public List<Accommodation> getAllAccommodations() {
        return repository.findAll();
    }

    // Get one accommodation record
    @GetMapping("/{id}")
    public Accommodation getAccommodationById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // Search for accommodation by location
    @GetMapping("/search")
    public List<Accommodation> searchAccommodations(
            @RequestParam String location) {
        return searchRepository.searchByLocation(location);
    }
}
