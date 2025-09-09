import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config/api";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [responseMessage, setResponseMessage] = useState("");
  const [loginStatus, setLoginStatus] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setLoginStatus(false)
    }, 2000)

    console.log(loginStatus)

  }, [loginStatus])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

      const data = await response.json();
      setResponseMessage(`Welcome back, ${data.username}!`);
      setLoginStatus(true)

      // Redirect to dashboard after successful login
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      setResponseMessage("Invalid username or password. Please try again.");
      setLoginStatus(true)
    }
  };

  return (
    <main className="login-container">
      <form onSubmit={handleSubmit}>
        <h1>Login to your account</h1>

        <div className="subcontainer">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            name="username"
            id="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="subcontainer">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <section>
        <h1>New Account</h1>
        <p>Sign up to start cooking!</p>
        <button onClick={() => navigate("/signup")}>Sign Up</button>
      </section>

      {loginStatus && <p className="login-status-message">{responseMessage}</p>}
    </main>
  );
}
