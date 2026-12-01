package ie.staysafe.controller;

import ie.staysafe.model.Student;
import ie.staysafe.repository.StudentRepository;
import ie.staysafe.dto.StudentResponse;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpSession;
import ie.staysafe.dto.LoginRequest;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
public class StudentController {

    private final StudentRepository studentRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // securely register a student account
    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(@Valid @RequestBody Student student) {

        Optional<Student> existingStudent =
                studentRepository.findByEmail(student.getEmail());

        if (existingStudent.isPresent()) {
            return ResponseEntity.badRequest()
                    .body("Email is already registered");
        }

        // hash the password before saving
        student.setPassword(
                passwordEncoder.encode(student.getPassword())
        );

        Student savedStudent = studentRepository.save(student);

        // return safe student information only
        StudentResponse response = new StudentResponse(
                savedStudent.getId(),
                savedStudent.getFullName(),
                savedStudent.getEmail()
        );

        return ResponseEntity.ok(response);
    }

    
    // securely authenticate a student
    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(
            @Valid @RequestBody LoginRequest loginDetails,
            HttpSession session) {

        Optional<Student> student =
                studentRepository.findByEmail(loginDetails.getEmail());

        if (student.isPresent() &&
                passwordEncoder.matches(
                        loginDetails.getPassword(),
                        student.get().getPassword()
                )) {

            Student loggedInStudent = student.get();

            // store the authenticated student's id in the server-side session
            session.setAttribute("studentId", loggedInStudent.getId());

            // never return the password
            StudentResponse response = new StudentResponse(
                    loggedInStudent.getId(),
                    loggedInStudent.getFullName(),
                    loggedInStudent.getEmail()
            );

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(401)
                .body("Invalid email or password");

    }
        // securely log out the student and invalidate their session
       @PostMapping("/logout")
       public ResponseEntity<?> logoutStudent(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok("Logged out successfully");
}
}
