import React from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar({ supervisorName, communityName }) {
  const navigate = useNavigate();

  const Logout = () => {
    localStorage.removeItem("token");
    navigate("/signin", { replace: true });
  };
  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 32px",
          background: "#E62727",
          color: "#F3F2EC",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 600 }}>{supervisorName}</div>

        <button
          onClick={Logout}
          style={{
            background: "#1E93AB",
            border: "none",
            padding: "8px 16px",
            borderRadius: 8,
            color: "#F3F2EC",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Logout
        </button>
      </header>

      {/* Intro Banner */}
      <div
        style={{
          padding: "40px 20px",
          textAlign: "center",
          background: "#1E93AB",
          color: "#F3F2EC",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
          {communityName}
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.9 }}>
          Empowering communities to learn, share, and connect 🚀
        </p>
      </div>
    </div>
  );
}
