import React, { useState } from "react";
import axios from "axios";
import "./Home.css";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleHome = async () => {
    setErrorMsg("");
    setLoading(true);

    try {
      const payload = {
        usernm: username,
        pwd: password,
        ip: window.location.hostname
      };
//https:/api-uat.goldmedalindia.in/api/ValidateOtherUser
    //   const result = await axios.post(
    //     "http://localhost:5000/api/login/validate",
    //     payload
    //   );
    const result = await axios.post(
        "https:/api-uat.goldmedalindia.in/api/ValidateOtherUser",
        payload
      );

      if (!result.data.success) {
        setErrorMsg(result.data.message);
        setLoading(false);
        return;
      }

      // Save JWT into localstorage
      localStorage.setItem("token", result.data.token);
      localStorage.setItem("designation", result.data.designation);

      if (result.data.designation === "6") {
        window.location.href = "/exhibition";
      } else {
        window.location.href = "/main";
      }
    } catch (error) {
      setErrorMsg("Server error. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">

        <img
          src="../img/goldmedallogo_loginpage.png"
          width={280}
          alt="Goldmedal"
        />
                {/* <img
          src="./img/goldmedallogo_loginpage.png"
          width={280}
          alt="Goldmedal"
        /> */}

        <input
          type="text"
          className="input"
          placeholder="User Name"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="input"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleHome}>
          {loading ? "Please wait..." : "Login"}
        </button>

        {errorMsg && <p className="error">{errorMsg}</p>}
      </div>
    </div>
  );
}
