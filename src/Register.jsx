import { Link } from "react-router-dom";

function Register() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "450px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#FF6B35",
            marginBottom: "10px",
          }}
        >
          🍽️ FoodShare
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email Address"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          style={inputStyle}
        />

        <div style={{ marginBottom: "25px" }}>
          <label>
            <strong>Register As:</strong>
          </label>

          <div style={{ marginTop: "10px" }}>
            <label>
              <input type="radio" name="role" /> Restaurant
            </label>

            <br />

            <label>
              <input type="radio" name="role" /> NGO
            </label>

            <br />

            <label>
              <input type="radio" name="role" /> Volunteer
            </label>
          </div>
        </div>

        <button
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#FF6B35",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Register
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#4CAF50",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </p>

        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "#FF6B35",
              textDecoration: "none",
            }}
          >
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  boxSizing: "border-box",
};

export default Register;