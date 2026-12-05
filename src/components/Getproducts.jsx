import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Carousel from "./Carousel";
import { fetchProducts, deleteProduct, getImageUrl } from "../api";

const Getproducts = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  const handleDelete = async (product) => {
    if (!window.confirm(`Remove "${product.product_name}" from the catalog?`)) {
      return;
    }
    setDeletingId(product.id);
    setError("");
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((item) => item.id !== product.id));
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to remove product");
    } finally {
      setDeletingId(null);
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchProducts();
      setProducts(res.data || []);
    } catch (err) {
      setError(err.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((item) => {
    const nameMatch = (item.product_name || "")
      .toLowerCase()
      .includes(search.toLowerCase());
    const categoryMatch =
      selectedCategory === "All" || item.product_category === selectedCategory;
    return nameMatch && categoryMatch;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const categories = [
    ...new Set(products.map((item) => item.product_category).filter(Boolean)),
  ];

  return (
    <div className="w-100">
      {/* Hero Carousel - fits whole screen width */}
      <Carousel />

      <div className="container py-4">
        <section id="products-catalog" className="my-3">
          <div className="text-center mb-4">
            <span className="badge bg-success-subtle text-success border border-success px-3 py-2 rounded-pill fs-6 mb-2">
              🌿 Farm Fresh & Organic
            </span>
            <h1 className="fw-bold text-success display-6">
              Explore Available Fruits & Fresh Juices
            </h1>
            <p className="text-muted">
              Locally sourced directly from orchards across Kenya to your doorstep.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="row justify-content-center g-3 mb-4">
            <div className="col-md-6 col-lg-5">
              <div className="input-group shadow-sm">
                <span className="input-group-text bg-white border-end-0">🔍</span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0"
                  placeholder="Search fruits, juices, categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => setSearch("")}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Buttons */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            <button
              className={`btn btn-sm rounded-pill px-3 ${selectedCategory === "All"
                ? "btn-success text-white fw-bold shadow-sm"
                : "btn-outline-success"
                }`}
              onClick={() => setSelectedCategory("All")}
            >
              All Fruits ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm rounded-pill px-3 ${selectedCategory === cat
                  ? "btn-success text-white fw-bold shadow-sm"
                  : "btn-outline-success"
                  }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Loading Spinner */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status">
                <span className="visually-hidden">Loading products...</span>
              </div>
              <p className="mt-2 text-muted">Harvesting fresh produce...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="alert alert-danger text-center col-md-8 mx-auto" role="alert">
              {error}
              <div className="mt-2">
                <button className="btn btn-sm btn-outline-danger" onClick={loadProducts}>
                  Retry
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          {!loading && filteredProducts.length === 0 ? (
            <div className="text-center py-5">
              <h4 className="text-muted">No products found matching "{search}"</h4>
              <p className="text-secondary">Try searching for mango, banana, pineapple or select All categories.</p>
              <button
                className="btn btn-success"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {visibleProducts.map((singleproduct) => (
                <div key={singleproduct.id || singleproduct.product_name} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="card h-100 shadow-sm border-0 product-card overflow-hidden">
                    <div className="position-relative" style={{ height: "240px", backgroundColor: "#f8f9fa" }}>
                      <img
                        src={getImageUrl(singleproduct.product_photo)}
                        alt={singleproduct.product_name}
                        className="w-100 h-100"
                        style={{ objectFit: "cover" }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/images/hero.png";
                        }}
                      />
                      <span className="badge bg-success position-absolute top-0 end-0 m-2 shadow-sm">
                        {singleproduct.product_category || "Fruit"}
                      </span>
                    </div>

                    <div className="card-body d-flex flex-column text-start p-3">
                      <h5 className="card-title fw-bold text-dark mb-1">
                        {singleproduct.product_name}
                      </h5>
                      <p
                        className="card-text text-muted small flex-grow-1"
                        style={{ minHeight: "40px" }}
                      >
                        {singleproduct.product_description}
                      </p>
                      <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                        <div>
                          <span className="text-muted small">Price:</span>
                          <div className="fw-bold text-success fs-5">
                            Ksh {singleproduct.product_cost}
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-danger btn-sm"
                            title="Remove product"
                            disabled={deletingId === singleproduct.id}
                            onClick={() => handleDelete(singleproduct)}
                          >
                            {deletingId === singleproduct.id ? "..." : "🗑️"}
                          </button>
                          <button
                            className="btn btn-success px-3 fw-semibold shadow-sm"
                            onClick={() =>
                              navigate("/mpesapayment", { state: { singleproduct } })
                            }
                          >
                            Buy Now 🛒
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {visibleCount < filteredProducts.length && (
            <div className="text-center mt-5">
              <button
                className="btn btn-outline-success px-5 py-2 rounded-pill fw-semibold"
                onClick={() => setVisibleCount((prev) => prev + 8)}
              >
                Load More Fruits ({filteredProducts.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Getproducts;
