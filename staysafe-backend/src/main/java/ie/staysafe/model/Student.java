package ie.staysafe.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;


@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // require a name and limit its length
    @NotBlank(message = "Full name is required")
    @Size(max = 100, message = "Full name must be under 100 characters")
    private String fullName;

    // require a valid email address containing an @ sign
    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    @Pattern(regexp = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
            message = "Email must contain a valid @ address")
    @Size(max = 150, message = "Email must be under 150 characters")
    @Column(unique = true, nullable = false)
    private String email;

    // require a password with at least 8 characters one number and one special character
    @NotBlank(message = "Password is required")
    @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters")
    @Pattern(regexp = "^(?=.*\\d)(?=.*[^a-zA-Z0-9\\s]).+$",
            message = "Password must contain at least one number and one special character")
    private String password;


    private LocalDateTime createdAt;

    // create an empty student record
    public Student() {
    }

    // retrieve the student id
    public Long getId() {
        return id;
    }

    // retrieve the student name
    public String getFullName() {
        return fullName;
    }

    // update the student name
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    // retrieve the student email
    public String getEmail() {
        return email;
    }

    // update the student email
    public void setEmail(String email) {
        this.email = email;
    }

    // retrieve the student password
    public String getPassword() {
        return password;
    }

    // update the student password
    public void setPassword(String password) {
        this.password = password;
    }

    // retrieve the account creation date
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // update the account creation date
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
