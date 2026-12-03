import { useState } from "react";
import { getCsrfToken } from "../api";

function Login() {
  // store the login details
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // send the login details to the backend
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // send the details to the login api
      const csrfToken = await getCsrfToken();
      const response = await fetch("http://localhost:8080/api/students/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      // get the response from the backend
      const data = await response.json();

      // check if the login was successful
      if (response.ok) {
        setMessage("Login successful. Welcome " + data.fullName);
      } else {
        setMessage("Invalid email or password");
      }

    } catch (error) {
      // show a message if the server is not working
      setMessage("Could not connect to the server");
    }
  };

  return (
    <div className="auth-container">
      {/* display the login heading */}
      <h1>Student Login</h1>

      {/* display the login form */}
      <form onSubmit={handleLogin}>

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

        {/* submit the login form */}
        <button type="submit">Login</button>
      </form>

      {/* display the login result */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
