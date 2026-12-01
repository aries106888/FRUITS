import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api";

const Signup = () => {
  const [username, setUsername] = useState("Mike");
  const [email, setEmail] = useState("mike@gmail.com");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("0712345678");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [strength, setStrength] = useState("");

  const navigate = useNavigate();

  const checkPasswordStrength = (pwd) => {
    if (!pwd) {
      setStrength("");
    } else if (pwd.length < 4) {
      setStrength("Weak");
    } else if (pwd.length < 8) {
      setStrength("Medium");
    } else {
      setStrength("Strong");
    }
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const formdata = new FormData();
    formdata.append("username", username);
    formdata.append("email", email);
    formdata.append("phone", phone);
    formdata.append("password", password);
    formdata.append("role", "user");

    try {
      const response = await registerUser(formdata);
      setSuccess(response.data.message || "Registration successful!");
      localStorage.setItem("user", JSON.stringify({ username, email, phone }));
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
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
              <span className="fs-1">🍍</span>
              <h2 className="fw-bold text-success mt-2">Create Account</h2>
              <p className="text-muted">Join Fruit World for fresh daily offers</p>
            </div>

            {loading && (
              <div className="alert alert-info text-center" role="alert">
                Creating account...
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

            <form onSubmit={handlesubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  placeholder="👤 Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email address</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  placeholder="📩 Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="form-control"
                  placeholder="📱 Enter phone (e.g. 0712345678)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  required
                  className="form-control"
                  placeholder="🔑 Enter password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    checkPasswordStrength(e.target.value);
                  }}
                />
                {password && (
                  <div className="mt-2 small fw-semibold">
                    Strength:{" "}
                    <span
                      className={`badge ${
                        strength === "Weak"
                          ? "bg-danger"
                          : strength === "Medium"
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                    >
                      {strength}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-success btn-lg w-100 fw-bold shadow-sm mb-3 mt-2"
              >
                {loading ? "Please wait..." : "Register Account"}
              </button>
            </form>

            <div className="text-center pt-3 border-top">
              <p className="text-muted mb-0">
                Already have an account?{" "}
                <Link to="/signin" className="text-success fw-bold text-decoration-none">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
