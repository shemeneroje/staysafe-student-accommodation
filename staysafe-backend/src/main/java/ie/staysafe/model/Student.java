package ie.staysafe.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;

    @Column(unique = true, nullable = false)
    private String email;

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

