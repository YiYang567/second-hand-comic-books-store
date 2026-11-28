import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/CommonStyles.css";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await login(email, password);

      if (result.error) {
        setError("Invalid email or password. Please try again");
        return;
      }

      navigate("/",{ replace:true });
    } catch (error) {
      console.error("Login Failed", error);
      setError("Something went wrong unable to log in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="Login-container">
      <div className="Login-card">
        <h1>Comic Store</h1>
        <h3>Login</h3>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email"> Email Address</label>
            <input id="email" 
            type="email" 
            value={email} 
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
            autoComplete="username"
            />
          </div>
          <div>
            <label htmlFor="password"> Password </label>
            <input id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
            autoComplete="current password"
            />
          </div>
          {error && (
            <p role="alert" className="login-error">
              {error}
            </p>
          )}
          <button type="submit" disabled={submitting}>
            {submitting ? "Login in ..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}