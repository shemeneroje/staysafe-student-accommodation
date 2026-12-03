// Request a session-specific CSRF token before sending a request that changes data.
export async function getCsrfToken() {
  const response = await fetch("http://localhost:8080/api/csrf-token", {
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Could not obtain a security token");
  }

  const data = await response.json();
  return data.csrfToken;
}
