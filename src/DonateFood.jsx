import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function DonateFood() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    foodName: "",
    quantity: "",
    address: "",
    pickupTime: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingDonations =
      JSON.parse(localStorage.getItem("donations")) || [];

    const newDonation = {
      id: Date.now(),
      ...formData,
    };

    localStorage.setItem(
      "donations",
      JSON.stringify([...existingDonations, newDonation])
    );

    alert("🎉 Donation submitted successfully!");

    navigate("/donations");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: "#FF6B35",
          color: "white",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1>🍱 Donate Food</h1>

        <p>
          Share your surplus food and help build a hunger-free
          community.
        </p>
      </div>

      {/* Form */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="foodName"
            placeholder="🍽️ Food Name"
            value={formData.foodName}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="text"
            name="quantity"
            placeholder="🔢 Quantity (e.g., 50 servings)"
            value={formData.quantity}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="📍 Pickup Address"
            value={formData.address}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="datetime-local"
            name="pickupTime"
            value={formData.pickupTime}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <textarea
            name="notes"
            placeholder="📝 Additional Notes"
            rows="4"
            value={formData.notes}
            onChange={handleChange}
            style={{
              ...inputStyle,
              resize: "none",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "15px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "18px",
              cursor: "pointer",
              marginTop: "10px",
              fontWeight: "bold",
            }}
          >
            Submit Donation
          </button>
        </form>

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
          }}
        >
          <Link
            to="/dashboard"
            style={{
              color: "#FF6B35",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "16px",
  boxSizing: "border-box",
};

export default DonateFood;