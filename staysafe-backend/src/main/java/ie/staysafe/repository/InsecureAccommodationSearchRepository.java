package ie.staysafe.repository;

import ie.staysafe.model.Accommodation;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class InsecureAccommodationSearchRepository {

    private final JdbcTemplate jdbcTemplate;

    public InsecureAccommodationSearchRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // search for accommodation by location
    public List<Accommodation> searchByLocation(String location) {

        // keep the search input separate from the sql query
        String sql = "SELECT * FROM accommodations WHERE location = ?";

        // run the search using a parameter
        return jdbcTemplate.query(
                sql,
                new BeanPropertyRowMapper<>(Accommodation.class),
                location
        );
    }
}
