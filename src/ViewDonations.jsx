import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ViewDonations() {
  const [donations, setDonations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedDonations =
      JSON.parse(localStorage.getItem("donations")) || [];

    setDonations(savedDonations);
  }, []);

  const acceptDonation = (id) => {
    const updatedDonations = donations.filter(
      (donation) => donation.id !== id
    );

    localStorage.setItem(
      "donations",
      JSON.stringify(updatedDonations)
    );

    setDonations(updatedDonations);

    alert("🎉 Donation accepted successfully!");
  };

  const filteredDonations = donations.filter(
    (donation) =>
      donation.foodName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      donation.address
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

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
        <h1>📋 Available Donations</h1>

        <p>
          Browse and accept food donations to support communities.
        </p>
      </div>

      {/* Search Bar */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto 30px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search by food name or address..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />
      </div>

      {/* Donations */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {filteredDonations.length === 0 ? (
          <div
            style={{
              backgroundColor: "white",
              padding: "40px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>🍽️ No donations found</h2>

            <p>
              Donations submitted by restaurants will appear here.
            </p>
          </div>
        ) : (
          filteredDonations.map((donation) => (
            <div
              key={donation.id}
              style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "20px",
                marginBottom: "20px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              }}
            >
              <h2 style={{ color: "#4CAF50" }}>
                🍽️ {donation.foodName}
              </h2>

              <p>
                <strong>🔢 Quantity:</strong>{" "}
                {donation.quantity}
              </p>

              <p>
                <strong>📍 Address:</strong>{" "}
                {donation.address}
              </p>

              <p>
                <strong>🕒 Pickup Time:</strong>{" "}
                {donation.pickupTime}
              </p>

              {donation.notes && (
                <p>
                  <strong>📝 Notes:</strong>{" "}
                  {donation.notes}
                </p>
              )}

              <button
                onClick={() =>
                  acceptDonation(donation.id)
                }
                style={{
                  marginTop: "15px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                Accept Donation
              </button>
            </div>
          ))
        )}

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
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

export default ViewDonations;