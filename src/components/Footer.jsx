import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-5 bg-dark text-light pt-5">
      <div className="container pb-4">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6 text-start">
            <h4 className="fw-bold text-success mb-3">🍎 Fruit World</h4>
            <p className="text-white-50">
              We bring you nature's freshest harvests. Sourced directly from local farmers in Kenya with strict quality controls to give you the most delicious fruits and juices.
            </p>
            <div className="badge bg-success p-2">
              📍 Nairobi, Kenya • Open Mon - Sat
            </div>
          </div>

          <div className="col-lg-4 col-md-6 text-start">
            <h5 className="fw-bold text-warning mb-3">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li>
                <Link to="/" className="text-white-50 text-decoration-none hover-white">
                  → Browse Products
                </Link>
              </li>
              <li>
                <Link to="/addproducts" className="text-white-50 text-decoration-none hover-white">
                  → Add New Fruit / Produce
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white-50 text-decoration-none hover-white">
                  → Contact Us & Feedback
                </Link>
              </li>
              <li>
                <Link to="/videos" className="text-white-50 text-decoration-none hover-white">
                  → Farming Tutorials
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-12 text-start">
            <h5 className="fw-bold text-warning mb-3">Get In Touch</h5>
            <p className="text-white-50 mb-1">
              📞 <strong>Phone:</strong> 0712 345 678
            </p>
            <p className="text-white-50 mb-1">
              ✉️ <strong>Email:</strong> fruitworld@example.com
            </p>
            <p className="text-white-50 mb-3">
              📍 <strong>Location:</strong> Nairobi, Kenya
            </p>

            <div className="d-flex gap-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <img
                  src="/images/Facebook.png"
                  alt="Facebook"
                  width={36}
                  height={36}
                  className="rounded-circle bg-white p-1"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <img
                  src="/images/IG.jpeg"
                  alt="Instagram"
                  width={36}
                  height={36}
                  className="rounded-circle bg-white p-1"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                <img
                  src="/images/X.avif"
                  alt="X / Twitter"
                  width={36}
                  height={36}
                  className="rounded-circle bg-white p-1"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-top border-secondary mt-4 pt-4 text-center text-white-50 small">
          <p className="mb-0">
            Developed with Modcom • &copy; {new Date().getFullYear()} Fruit World. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
