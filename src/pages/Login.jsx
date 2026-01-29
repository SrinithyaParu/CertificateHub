// src/pages/Login.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../store/api/authApi";
import { setCredentials } from "../store/slices/authSlice";
import AuthCard from "../components/AuthCard";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading, error }] = useLoginMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await login({ username, password }).unwrap();
      dispatch(setCredentials(response));

      if (response.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      // server error shown in UI via `error` from RTK query
      console.error("Login failed:", err);
    }
  };

  const footer = (
    <div className="auth-footer-note">
      <small>
      </small>
    </div>
  );

  return (
    <AuthCard title="Certificate Hub" subtitle="Sign in to continue" footer={footer}>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-label">Username</label>
        <input
          className="auth-input"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label className="auth-label">Password</label>
        <input
          className="auth-input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn primary" type="submit" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        {error && (
          <div className="auth-error">{error?.data?.message || "Invalid credentials"}</div>
        )}
      </form>
    </AuthCard>
  );
};

export default Login;
