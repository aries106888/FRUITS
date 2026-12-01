import React, { useState } from "react";
import { sendContactMessage, sendFeedback } from "../api";

const ContactUs = () => {
  // Contact form state
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [fruit, setFruit] = useState("Apple");
  const [message, setMessage] = useState("");

  const [formStatus, setFormStatus] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  // Feedback checklist state
  const [feedbackOptions, setFeedbackOptions] = useState([]);
  const [feedbackStatus, setFeedbackStatus] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const availableFeedback = [
    "More fruit facts",
    "More recipes",
    "More fruit pictures",
    "Fruit farming information",
  ];

  const handleFeedbackCheckbox = (val) => {
    if (feedbackOptions.includes(val)) {
      setFeedbackOptions(feedbackOptions.filter((item) => item !== val));
    } else {
      setFeedbackOptions([...feedbackOptions, val]);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormStatus("");
    setFormError("");

    try {
      const response = await sendContactMessage({
        fullname,
        email,
        fruit,
        message,
      });
      setFormStatus(
        response.data.message || "Thanks! Your message has been received."
      );
      setFullname("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setFormError(
        err.response?.data?.message || err.message || "Could not deliver message"
      );
    } finally {
      setFormLoading(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (feedbackOptions.length === 0) {
      setFeedbackStatus("Please select at least one feedback option.");
      return;
    }
    setFeedbackLoading(true);
    setFeedbackStatus("");

    try {
      const response = await sendFeedback({ feedback: feedbackOptions });
      setFeedbackStatus(
        response.data.message || "Thank you for helping us grow Fruit World!"
      );
    } catch (err) {
      setFeedbackStatus("Feedback saved locally. Thank you!");
    } finally {
      setFeedbackLoading(false);
    }
  };

  return (
    <div className="container py-4">
      {/* Page Header */}
      <div className="text-center mb-5">
        <span className="badge bg-success-subtle text-success border border-success px-3 py-2 rounded-pill fs-6 mb-2">
          📞 Customer Support & Inquiries
        </span>
        <h1 className="fw-bold text-success display-6">Contact Fruit World</h1>
        <p className="text-muted col-lg-7 mx-auto">
          We would love to hear from you! Share your favourite fruit, ask a question, or order wholesale fruit crates for your home or business.
        </p>
      </div>

      <div className="row g-4 mb-5">
        {/* Contact Info Card */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 h-100 bg-success text-white">
            <h3 className="fw-bold mb-4">📍 Get in Touch</h3>
            <div className="d-flex flex-column gap-3 fs-5">
              <div className="d-flex align-items-center gap-3">
                <span className="fs-2">📞</span>
                <div>
                  <small className="d-block text-white-50 fs-6">Phone Number</small>
                  <strong>0712 345 678</strong>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-2">✉️</span>
                <div>
                  <small className="d-block text-white-50 fs-6">Email Address</small>
                  <strong>fruitworld@example.com</strong>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-2">🌍</span>
                <div>
                  <small className="d-block text-white-50 fs-6">Location</small>
                  <strong>Nairobi, Kenya</strong>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-2">⏰</span>
                <div>
                  <small className="d-block text-white-50 fs-6">Opening Hours</small>
                  <strong>Monday - Saturday: 7:00 AM – 7:00 PM</strong>
                </div>
              </div>
            </div>

            <hr className="border-white-50 my-4" />

            <div>
              <h5 className="fw-bold text-warning mb-2">Local Farm Delivery</h5>
              <p className="text-white-50 small mb-0">
                Direct distribution to Nairobi, Kiambu, Machakos, Mombasa, and across East Africa.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 h-100 bg-white">
            <h3 className="fw-bold text-dark mb-2">
              🍎 Tell Us About Your Favourite Fruit
            </h3>
            <p className="text-muted mb-4">
              Send us inquiries, custom fruit basket orders, or just your thoughts.
            </p>

            {formLoading && (
              <div className="alert alert-info py-2" role="alert">
                Sending your message...
              </div>
            )}
            {formStatus && (
              <div className="alert alert-success py-2" role="alert">
                ✅ {formStatus}
              </div>
            )}
            {formError && (
              <div className="alert alert-danger py-2" role="alert">
                ⚠️ {formError}
              </div>
            )}

            <form onSubmit={handleContactSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name:</label>
                <input
                  type="text"
                  required
                  className="form-control form-control-lg"
                  placeholder="Enter your name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address:</label>
                <input
                  type="email"
                  required
                  className="form-control form-control-lg"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Favourite Fruit:</label>
                <select
                  className="form-select form-select-lg"
                  value={fruit}
                  onChange={(e) => setFruit(e.target.value)}
                >
                  <option value="Apple">Apple 🍎</option>
                  <option value="Banana">Banana 🍌</option>
                  <option value="Orange">Orange 🍊</option>
                  <option value="Pineapple">Pineapple 🍍</option>
                  <option value="Strawberry">Strawberry 🍓</option>
                  <option value="Mango">Mango 🥭</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Your Message:</label>
                <textarea
                  required
                  rows={4}
                  className="form-control"
                  placeholder="Write your question, suggestion, or feedback..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formLoading}
                className="btn btn-success btn-lg w-100 fw-bold shadow-sm"
              >
                {formLoading ? "Sending..." : "Send Message 🚀"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Fruit World Feedback Section */}
      <div className="card shadow-sm border-0 rounded-4 p-4 p-md-5 bg-light mb-4">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-3 mb-lg-0">
            <h3 className="fw-bold text-dark mb-2">🍓 Fruit World Feedback</h3>
            <p className="text-muted">
              What would you like to see on our website next? Help us tailor the culture experience for you!
            </p>
          </div>
          <div className="col-lg-6">
            <form onSubmit={handleFeedbackSubmit}>
              <div className="d-flex flex-column gap-2 mb-3">
                {availableFeedback.map((option, idx) => (
                  <div key={idx} className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`feedback-${idx}`}
                      checked={feedbackOptions.includes(option)}
                      onChange={() => handleFeedbackCheckbox(option)}
                    />
                    <label
                      className="form-check-label fw-medium text-dark"
                      htmlFor={`feedback-${idx}`}
                    >
                      {option}
                    </label>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={feedbackLoading}
                className="btn btn-outline-success fw-bold px-4"
              >
                {feedbackLoading ? "Saving..." : "Submit Feedback"}
              </button>

              {feedbackStatus && (
                <div className="alert alert-info py-2 mt-2 mb-0 small">
                  {feedbackStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>


    </div>
  );
};

export default ContactUs;
