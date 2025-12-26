import React, { useState } from "react";
import API from "./api";

function Login_old() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        username,
        password,
      });

      // Save JWT Token
      localStorage.setItem("accessToken", res.data.token);

      alert("Login Successful!");
      window.location.href = "/dashboard";

    } catch (err) {
      console.error(err);
      alert("Invalid Credentials");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login_old;
