import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../api";

const Addproduct = () => {
  const [productname, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [productcategory, setProductCategory] = useState("Sweet Fruits");
  const [productcost, setProductCost] = useState("");
  const [productphoto, setProductPhoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductPhoto(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const addproductfunction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const envelope = new FormData();
    envelope.append("product_name", productname);
    envelope.append("product_description", description);
    envelope.append("product_category", productcategory);
    envelope.append("product_cost", productcost);
    if (productphoto) {
      envelope.append("product_photo", productphoto);
    }

    try {
      const response = await createProduct(envelope);
      setSuccess(response.data.message || "Product added successfully!");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to upload product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
            <div className="bg-success text-white text-center py-4 px-3">
              <h2 className="fw-bold mb-1">🌿 Add Fresh Fruit or Produce</h2>
              <p className="mb-0 text-white-50">
                Publish a new item directly to Fruit World inventory
              </p>
            </div>

            <div className="card-body p-4 p-md-5">
              {loading && (
                <div className="alert alert-warning text-center" role="alert">
                  <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                  Uploading product to inventory...
                </div>
              )}
              {success && (
                <div className="alert alert-success text-center" role="alert">
                  ✅ {success} (Redirecting to products...)
                </div>
              )}
              {error && (
                <div className="alert alert-danger text-center" role="alert">
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={addproductfunction}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Fruit / Product Name</label>
                  <input
                    type="text"
                    required
                    className="form-control form-control-lg"
                    placeholder="e.g. Organic Mangoes, Dragon Fruit"
                    value={productname}
                    onChange={(e) => setProductName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Category</label>
                  <select
                    className="form-select"
                    value={productcategory}
                    onChange={(e) => setProductCategory(e.target.value)}
                  >
                    <option value="Sweet Fruits">Sweet Fruits (Banana, Apple, Pineapple)</option>
                    <option value="Sour Fruits">Sour Fruits (Lemon, Lime, Soursop)</option>
                    <option value="Tropical Fruits">Tropical Fruits (Dragon Fruit, Jackfruit)</option>
                    <option value="Berries">Berries (Strawberry, Blueberry)</option>
                    <option value="Juices">Fresh Juices & Smoothies</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Price (Ksh)</label>
                  <div className="input-group">
                    <span className="input-group-text">Ksh</span>
                    <input
                      type="number"
                      required
                      min="1"
                      className="form-control"
                      placeholder="e.g. 150"
                      value={productcost}
                      onChange={(e) => setProductCost(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    rows={3}
                    required
                    className="form-control"
                    placeholder="Describe flavor, origin, organic standards, packaging..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Product Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={handlePhotoChange}
                  />
                  {previewUrl && (
                    <div className="mt-3 text-center">
                      <p className="text-muted small mb-1">Image Preview:</p>
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="rounded shadow-sm"
                        style={{ maxHeight: "180px", maxWidth: "100%", objectFit: "cover" }}
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success btn-lg w-100 fw-bold shadow-sm"
                >
                  {loading ? "Please wait..." : "🚀 Upload Fruit Product"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addproduct;
