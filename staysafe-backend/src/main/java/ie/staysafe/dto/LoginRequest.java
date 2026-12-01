package ie.staysafe.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

// validate the details required for student login
public class LoginRequest {

    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    private String email;

    @NotBlank(message = "Password is required")
    private String password;

    // get the student email
    public String getEmail() {
        return email;
    }

    // set the student email
    public void setEmail(String email) {
        this.email = email;
    }

    // get the student password
    public String getPassword() {
        return password;
    }

    // set the student password
    public void setPassword(String password) {
        this.password = password;
    }
}
