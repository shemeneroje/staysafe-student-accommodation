package ie.staysafe.controller;

import ie.staysafe.model.Student;
import ie.staysafe.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5174")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // register a student account
    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(@RequestBody Student student) {

        Optional<Student> existingStudent =
                studentRepository.findByEmail(student.getEmail());

        if (existingStudent.isPresent()) {
            return ResponseEntity.badRequest()
                    .body("Email is already registered");
        }

        Student savedStudent = studentRepository.save(student);

        return ResponseEntity.ok(savedStudent);
    }

    // basic insecure login for lab accounts
    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(@RequestBody Student loginDetails) {

        Optional<Student> student =
                studentRepository.findByEmail(loginDetails.getEmail());

        if (student.isPresent() &&
                student.get().getPassword().equals(loginDetails.getPassword())) {

            return ResponseEntity.ok(student.get());
        }

        return ResponseEntity.status(401)
                .body("Invalid email or password");
    }
}

