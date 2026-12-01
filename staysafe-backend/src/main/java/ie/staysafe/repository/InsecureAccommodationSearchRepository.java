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

        // build the sql query using the search value
        String sql = "SELECT * FROM accommodations WHERE location = '"
                + location + "'";

        // run the search query
        return jdbcTemplate.query(
                sql,
                new BeanPropertyRowMapper<>(Accommodation.class)
        );
    }
}
