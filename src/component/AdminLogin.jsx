import React, { useState } from "react";
import LightPillar from "./LightPillar";
import "./Login.css";

export default function AdminLogin({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const admin = JSON.parse(localStorage.getItem("admin"));

    if (!admin) {
      alert("No admin account found. Please register.");
      return;
    }

    if (admin.email === email && admin.password === password) {
      alert("Admin Login Successful!");
      setPage("adminHome");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="login-page">
        <LightPillar />
      <div className="login-container">
        <h2>Admin Login</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p>
          No account?{" "}
          <span className="reg" onClick={() => setPage("adminRegister")}>
            Register
          </span>
        </p>

        <p>
          User Login?{" "}
          <span className="reg" onClick={() => setPage("login")}>
            Back
          </span>
        </p>
      </div>
    </div>
  );
}
