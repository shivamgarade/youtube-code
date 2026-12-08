import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import PaymentButton from "../../../Frontend/src/PaymentButton";

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/get-item")
      .then((res) => setProduct(res.data.products))
      .catch(() => setError("Unable to load the product. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const formattedPrice =
    product?.price?.amount != null
      ? new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: product.price.currency || "INR",
        }).format(product.price.amount / 100)
      : "Price unavailable";

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Our store</p>
        <h1>Product details</h1>
      </header>

      {loading ? (
        <p className="status-message" role="status">
          Loading product...
        </p>
      ) : error ? (
        <p className="status-message error-message" role="alert">
          {error}
        </p>
      ) : product ? (
        <article className="product-card">
          {product.image && (
            <div className="product-image-wrap">
              <img
                className="product-image"
                src={product.image}
                alt={product.title || "Product"}
              />
            </div>
          )}
          <div className="product-content">
            <p className="product-label">Product</p>
            <h2>{product.title || "Untitled product"}</h2>
            <p className="product-description">
              {product.description ||
                "No description is available for this product."}
            </p>
            <p className="product-price">{formattedPrice}</p>
            {product._id && (
              <p className="product-id">
                <span>Product ID</span>
                <code>{product._id}</code>
              </p>
            )}
          </div>

          <div className="product-actions">
              <PaymentButton />
          </div>
        </article>
      ) : (
        <p className="status-message">No product found.</p>
      )}
    </main>
  );
}

export default App;
