import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const signinfunction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const envelope = new FormData();
    envelope.append("email", email);
    envelope.append("password", password);

    try {
      const response = await loginUser(envelope);
      setSuccess(response.data.message || "Login successful!");
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to sign in"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5">
            <div className="text-center mb-4">
              <span className="fs-1">🍎</span>
              <h2 className="fw-bold text-success mt-2">Welcome Back</h2>
              <p className="text-muted">Sign in to your Fruit World account</p>
            </div>

            {loading && (
              <div className="alert alert-info text-center" role="alert">
                Signing you in...
              </div>
            )}
            {success && (
              <div className="alert alert-success text-center" role="alert">
                ✅ {success}
              </div>
            )}
            {error && (
              <div className="alert alert-danger text-center" role="alert">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={signinfunction}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email address</label>
                <input
                  type="email"
                  required
                  className="form-control form-control-lg"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  required
                  className="form-control form-control-lg"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-success btn-lg w-100 fw-bold shadow-sm mb-3"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="text-center pt-3 border-top">
              <p className="text-muted mb-0">
                Don't have an account?{" "}
                <Link to="/signup" className="text-success fw-bold text-decoration-none">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
