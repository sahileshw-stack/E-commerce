import React, { useState } from "react";
import LightPillar from "./LightPillar";
import "./Register.css";

export default function Register({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registered Successfully!");
    setPage("login");
  };

  return (
    <div className="login-page">
      <LightPillar />

      <div className="login-container">
        <h2>Register</h2>

        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleRegister}>Register</button>

        <p>
          Already have account?{" "}
          <span className="reg" onClick={() => setPage("login")}>Login</span>
        </p>
      </div>
    </div>
  );
}
