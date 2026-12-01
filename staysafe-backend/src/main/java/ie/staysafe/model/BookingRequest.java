package ie.staysafe.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "booking_requests")
public class BookingRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;

    private String lastName;

    private String email;

    private String schoolName;

    @Column(columnDefinition = "TEXT")
    private String reason;

    private Long accommodationId;

    // store the id of the student who submitted the booking
    private Long studentId;

    private LocalDateTime createdAt;

    // set the booking date when a request is created
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // get the booking id
    public Long getId() {
        return id;
    }

    // get the first name
    public String getFirstName() {
        return firstName;
    }

    // set the first name
    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    // get the last name
    public String getLastName() {
        return lastName;
    }

    // set the last name
    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    // get the email
    public String getEmail() {
        return email;
    }

    // set the email
    public void setEmail(String email) {
        this.email = email;
    }

    // get the school name
    public String getSchoolName() {
        return schoolName;
    }

    // set the school name
    public void setSchoolName(String schoolName) {
        this.schoolName = schoolName;
    }

    // get the booking reason
    public String getReason() {
        return reason;
    }

    // set the booking reason
    public void setReason(String reason) {
        this.reason = reason;
    }

    // get the accommodation id
    public Long getAccommodationId() {
        return accommodationId;
    }

    // set the accommodation id
    public void setAccommodationId(Long accommodationId) {
        this.accommodationId = accommodationId;
    }

    // get the student id associated with the booking
    public Long getStudentId() {
        return studentId;
    }

    // set the student id associated with the booking
    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    // get the booking date
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
