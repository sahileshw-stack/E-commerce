import React, { useState } from "react";
import LightPillar from "./LightPillar";
import "./Login.css";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No account found. Please register.");
      return;
    }

    if (
      storedUser.email === email &&
      storedUser.password === password
    ) {
      alert("Login Successful!");
      setPage("home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-page">
      <LightPillar />

      <button className="admin-btn" onClick={() => setPage("adminLogin")}>
        Admin
      </button>


      <div className="login-container">
        <h2>Login</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>
         
        <div className="let">
        <p>
          No account?{" "}
          <span className="reg" onClick={() => setPage("register")}>Register</span>
        </p>
        </div>
      </div>
    </div>
  );
}
