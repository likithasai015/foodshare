
import { Link } from "react-router-dom";

function Home() {
  const isMobile = window.innerWidth <= 768;

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#FFF8F0",
        minHeight: "100vh",
        color: "#333",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "white",
          padding: isMobile ? "15px 20px" : "20px 50px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "#FF6B35",
          }}
        >
          <h2 style={{ margin: 0 }}>🍽️ FoodShare</h2>
        </Link>

        <div>
          <Link
            to="/login"
            style={{
              textDecoration: "none",
              color: "#4CAF50",
              marginRight: "20px",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              textDecoration: "none",
              backgroundColor: "#FF6B35",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: isMobile ? "60px 20px" : "80px 20px",
        }}
      >
        <h1
          style={{
            fontSize: isMobile ? "40px" : "55px",
            color: "#FF6B35",
            marginBottom: "20px",
            lineHeight: "1.2",
          }}
        >
          Share Food. Spread Hope.
        </h1>

        <p
          style={{
            fontSize: isMobile ? "18px" : "22px",
            maxWidth: "700px",
            margin: "0 auto 40px",
            color: "#555",
            padding: "0 10px",
          }}
        >
          FoodShare connects restaurants, NGOs, and volunteers
          to reduce food waste and fight hunger together.
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <Link to="/donate">
            <button
              style={{
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                padding: "15px 30px",
                borderRadius: "10px",
                fontSize: "18px",
                width: isMobile ? "250px" : "auto",
                cursor: "pointer",
              }}
            >
              Donate Food
            </button>
          </Link>

          <Link to="/donations">
            <button
              style={{
                backgroundColor: "#FF6B35",
                color: "white",
                border: "none",
                padding: "15px 30px",
                borderRadius: "10px",
                fontSize: "18px",
                width: isMobile ? "250px" : "auto",
                cursor: "pointer",
              }}
            >
              View Donations
            </button>
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {[
          "🍛 5,000+ Meals Saved",
          "🤝 120 NGOs Connected",
          "🏪 350 Restaurants Registered",
          "🌍 Reduced Food Waste",
        ].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "white",
              padding: "25px",
              borderRadius: "15px",
              minWidth: isMobile ? "250px" : "220px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item}</h3>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#FF6B35" }}>How It Works</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "25px",
            marginTop: "40px",
          }}
        >
          {[
            "🍱 Donate Food",
            "📢 NGOs Get Notified",
            "🚚 Pickup is Arranged",
            "❤️ Feed Communities",
          ].map((step) => (
            <div
              key={step}
              style={{
                backgroundColor: "white",
                padding: "30px",
                width: isMobile ? "250px" : "220px",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section
        style={{
          backgroundColor: "#FF6B35",
          color: "white",
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <h2>Be a Part of the Change</h2>

        <p style={{ fontSize: isMobile ? "16px" : "18px" }}>
          Join FoodShare today and help us build a hunger-free
          community.
        </p>

        <Link to="/register">
          <button
            style={{
              marginTop: "20px",
              backgroundColor: "white",
              color: "#FF6B35",
              border: "none",
              padding: "15px 30px",
              borderRadius: "10px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Join Now
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          textAlign: "center",
          padding: "30px",
        }}
      >
        <h2>🍽️ FoodShare</h2>

        <p>Supporting SDG 2: Zero Hunger</p>

        <p>Email: contact@foodshare.org</p>

        <p style={{ marginTop: "20px" }}>
          © 2026 FoodShare. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;

