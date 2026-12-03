import { useState } from "react";
import { getCsrfToken } from "../api";

function Register() {
  // store the student details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // send the registration details to the backend
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // send the details to the registration api
      const csrfToken = await getCsrfToken();
      const response = await fetch("http://localhost:8080/api/students/register", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({
          fullName,
          email,
          password
        })
      });

      // get the response from the backend
      const data = await response.json();

      // check if the account was created
      if (response.ok) {
        setMessage("Account created successfully");
      } else {
        setMessage(data.message || "Unable to create the account");
      }

    } catch (error) {
      // show a message if the server is not working
      setMessage("Could not connect to the server");
    }
  };

  return (
    <div className="auth-container">
      {/* display the registration heading */}
      <h1>Create a Student Account</h1>

      {/* display the registration form */}
      <form onSubmit={handleRegister}>

        {/* collect the students full name */}
        <input
          type="text"
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        {/* collect the students email */}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* collect the students password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* submit the registration form */}
        <button type="submit">Register</button>
      </form>

      {/* display the registration result */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
