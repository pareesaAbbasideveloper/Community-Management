import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { useAuth } from "../context/AuthContext";
import { theme } from "../theme";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SignInForm({ role }) {
  const navigate = useNavigate();
  const reduced = usePrefersReducedMotion();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const token = localStorage.getItem("token")

  useEffect(() => setErr(""), [role]);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) {
      if (role == "supervisor") {
        setTimeout(() => navigate("/supervisordashboard"), 700);
      } else if (role == "admin") {
        setTimeout(() => navigate("/admindashboard"), 700);
      } else if (role == "president") {
        setTimeout(() => navigate("/leaddashboard"), 700);
      } else if (role == "teamLead") {
        setTimeout(() => navigate("/teamleaddashboard"));
      } else if (role == "member") {
        setTimeout(() => navigate("/teammemberdashboard"), 700);
      }
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setToast("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://community-backend-rouge.vercel.app/login",
        { email, password, role },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("cde");
      console.log(response);

      if (response?.data?.message === "Login successful") {
        console.log("abc");
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.user.role);
        setToast("Signed in — redirecting...");
        if (role == "supervisor") {
          setTimeout(() => navigate("/supervisordashboard"), 700);
        } else if (role == "admin") {
          setTimeout(() => navigate("/admindashboard"), 700);
        } else if (role == "president") {
          setTimeout(() => navigate("/leaddashboard"), 700);
        } else if (role == "teamLead") {
          setTimeout(() => navigate("/teamleaddashboard"));
        } else if (role == "member") {
          setTimeout(() => navigate("/teammemberdashboard"), 700);
        }
        console.log("W", response.data.user);
      } else {
        setErr("Invalid credentials");
      }
    } catch (error) {
      console.log("a");
      if (error?.response?.data) {
        setErr(error.response.data.message || "Invalid credentials");
      } else {
        setErr("Network error. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (token) {
    return <div></div>;
  }
  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: reduced ? 0 : 0.28 }}
      className="form-card"
      aria-labelledby={`signin-${role}-label`}
    >
      <div className="form-header">
        <h2 id={`signin-${role}-label`} className="heading">
          Sign in
        </h2>
        <div className="role-pill" aria-hidden>
          {role.replace(/([a-z])([A-Z])/g, "$1 $2")}
        </div>
      </div>

      <p className="muted">
        Use your organization credentials to access the dashboard.
      </p>

      <label className="form-group">
        <span className="label">Email</span>
        <input
          aria-label="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          placeholder="name@company.com"
          type="email"
          required
        />
      </label>

      <label className="form-group">
        <span className="label">Password</span>
        <input
          aria-label="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
          placeholder="Enter your password"
          type="password"
          required
        />
      </label>

      {err && (
        <div role="alert" className="form-error">
          {err}
        </div>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            setEmail("");
            setPassword("");
          }}
        >
          Clear
        </button>
      </div>
    </motion.form>
  );
}
