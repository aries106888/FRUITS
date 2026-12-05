import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { initiateMpesa, getImageUrl } from "../api";

const Mpesapayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const singleproduct = location.state?.singleproduct;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [phone, setPhone] = useState("254712345678");

  if (!singleproduct) {
    return (
      <div className="container py-5 text-center">
        <div className="card shadow-sm p-5 col-md-6 mx-auto border-0">
          <h3>No fruit selected</h3>
          <p className="text-muted">
            Please choose a fresh product from our inventory to initiate payment.
          </p>
          <Link to="/" className="btn btn-success mx-auto px-4">
            Browse Fruits & Produce
          </Link>
        </div>
      </div>
    );
  }

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    setTransactionId("");

    const envelope = new FormData();
    envelope.append("phone", phone);
    envelope.append("amount", singleproduct.product_cost);

    try {
      const response = await initiateMpesa(envelope);
      setSuccess(
        response.data.message ||
        `STK Push initiated to ${phone}. Enter your M-Pesa PIN.`
      );
      if (response.data.transaction_id) {
        setTransactionId(response.data.transaction_id);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to initiate M-Pesa payment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
            <div className="bg-success text-white p-4 text-center">
              <span className="badge bg-warning text-dark px-3 py-1 rounded-pill mb-2">
                🔒 Secure Lipa na M-Pesa
              </span>
              <h3 className="fw-bold mb-0">Checkout Order</h3>
            </div>

            <div className="card-body p-4">
              {/* Product preview */}
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 mb-4">
                <img
                  src={getImageUrl(singleproduct.product_photo)}
                  alt={singleproduct.product_name}
                  className="rounded-3 shadow-sm"
                  style={{ width: "90px", height: "90px", objectFit: "cover" }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/images/hero.png";
                  }}
                />
                <div>
                  <h5 className="fw-bold mb-1">{singleproduct.product_name}</h5>
                  <span className="badge bg-secondary mb-1">
                    {singleproduct.product_category}
                  </span>
                  <div className="text-success fw-bold fs-5">
                    Ksh {singleproduct.product_cost}
                  </div>
                </div>
              </div>

              {/* Status alerts */}
              {loading && (
                <div className="alert alert-info text-center" role="alert">
                  <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                  Sending STK prompt to your phone...
                </div>
              )}
              {success && (
                <div className="alert alert-success text-center" role="alert">
                  <h5>✅ Payment Prompt Sent!</h5>
                  <p className="mb-1">{success}</p>
                  {transactionId && (
                    <small className="text-muted d-block">
                      Reference: <strong>{transactionId}</strong>
                    </small>
                  )}
                </div>
              )}
              {error && (
                <div className="alert alert-danger text-center" role="alert">
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handlesubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    M-Pesa Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="form-control form-control-lg"
                    placeholder="2547XXXXXXXX or 07XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <small className="text-muted">
                    Format: 254712345678 or 0712345678
                  </small>
                </div>

                <div className="d-flex justify-content-between mb-3 text-muted">
                  <span>Subtotal:</span>
                  <span className="fw-semibold">Ksh {singleproduct.product_cost}</span>
                </div>
                <div className="d-flex justify-content-between mb-4 fs-5 fw-bold text-dark border-top pt-2">
                  <span>Total Due:</span>
                  <span className="text-success">Ksh {singleproduct.product_cost}</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success btn-lg w-100 fw-bold shadow-sm mb-3"
                >
                  {loading ? "Processing..." : `Pay Ksh ${singleproduct.product_cost} with M-Pesa`}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary w-100"
                  onClick={() => navigate("/")}
                >
                  ← Back to Marketplace
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mpesapayment;
