import React, { useState } from "react";
import "./EmekaLogin.css"

const EmekaLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleButtonClick = () => {
    console.log("This is Login Details", {
      email,
      password,
    });

    setEmail("");
    setPassword("");
  };
  return (
    <div className="login_Card_Body">
      <h3>Login</h3>
      <form>
        <div className="login_Card_Info">
          <input
            type="text"
            placeholder="Enter your email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="login_Card_Info">
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="button" className="Btn" onClick={handleButtonClick}>
          Login
        </button>
      </form>
    </div>
  );
};

export default EmekaLogin;
