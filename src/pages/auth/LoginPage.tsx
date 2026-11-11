import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/CommonStyles.css";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      const success = await login(email, password);

      if (success) {
        navigate("/", { replace: true });
      } else {
        setError("Invalid email or password.");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to log in. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="h1">Login</h1>
      <label htmlFor="email" className="label">
        Email <span className="required">*</span>
      </label>
      <input
        id="email"
        name="email"
        type="email"
        className="input"
        placeholder="Enter your email"
        required
        autoComplete="email"
      />

      <label htmlFor="password" className="label">
        Password <span className="required">*</span>
      </label>
      <input
        id="password"
        name="password"
        type="password"
        className="input"
        placeholder="Enter your password"
        required
        autoComplete="current-password"
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Sign in</button>
    </form>
  );
}