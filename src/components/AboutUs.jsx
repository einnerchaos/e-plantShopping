import React from "react";
import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <div className="overlay">
        <h1 className="title">Paradise Nursery</h1>
        <p className="subtitle">
          Welcome to Paradise Nursery — your cozy online plant shop for houseplants that bring calm,
          beauty, and fresh air into your home. We carefully select plants that are beginner-friendly
          and easy to care for.
        </p>

        <button className="btn" onClick={() => navigate("/plants")}>
          Get Started
        </button>
      </div>
    </div>
  );
}
