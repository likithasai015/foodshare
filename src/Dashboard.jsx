import { Link } from "react-router-dom";

function Dashboard() {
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
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        <h1>🍽️ FoodShare Dashboard</h1>

        <p>
          Welcome back! Together, we can reduce food waste and
          fight hunger.
        </p>
      </div>

      {/* Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {[
          "🍛 5,000+ Meals Saved",
          "🤝 120 NGOs Connected",
          "🏪 350 Restaurants",
          "🌍 2 Tons Food Saved",
        ].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "white",
              padding: "25px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item}</h3>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <h2
        style={{
          color: "#FF6B35",
          marginBottom: "20px",
        }}
      >
        Quick Actions
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {/* Donate Food */}
        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🍱 Donate Food</h2>

          <p>
            Submit surplus food donations to help those in need.
          </p>

          <Link to="/donate">
            <button
              style={buttonStyle("#4CAF50")}
            >
              Donate Now
            </button>
          </Link>
        </div>

        {/* View Donations */}
        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>📋 View Donations</h2>

          <p>
            Browse available donations and support communities.
          </p>

          <Link to="/donations">
            <button
              style={buttonStyle("#FF6B35")}
            >
              View Donations
            </button>
          </Link>
        </div>

        {/* Logout */}
        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>🏠 Home</h2>

          <p>
            Return to the FoodShare homepage.
          </p>

          <Link to="/">
            <button
              style={buttonStyle("#2196F3")}
            >
              Go Home
            </button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "#666",
        }}
      >
        <p>
          Together, we can create a hunger-free future. ❤️
        </p>
      </div>
    </div>
  );
}

const buttonStyle = (color) => ({
  backgroundColor: color,
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  marginTop: "15px",
});

export default Dashboard;