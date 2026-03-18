import React, { useState } from "react";
import LightPillar from "./LightPillar";
import "./Login.css";

export default function AdminRegister({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("admin", JSON.stringify({ email, password }));
    alert("Admin Registered Successfully!");
    setPage("adminLogin");
  };

  return (
    <div className="login-page">
          <LightPillar />
      <div className="login-container">
        <h2>Admin Register</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleRegister}>Register</button>

        <p>
          Already admin?{" "}
          <span className="reg" onClick={() => setPage("adminLogin")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
