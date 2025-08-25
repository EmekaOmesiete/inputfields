import React, { useState } from "react";
import "./EmekaSignUp.css"

const EmekaSignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleButtonClick = () => {
    console.log("This is my details:", {
      firstName,
      lastName,
      userName,
      email,
      password,
    });
    setFirstName("");
    setLastName("");
    setUserName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };
  return (
    <div className="card_Body">
      <h3>Sign Up Registration</h3>
      <form>
        <div className="form_Info">
          <input
            type="text"
            placeholder="Enter your first name"
            name="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div className="form_Info">
          <input
            type="text"
            placeholder="Enter your last name"
            name="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div className="form_Info">
          <input
            type="text"
            placeholder="Enter your username"
            name="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>
        <div className="form_Info">
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form_Info">
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form_Info">
          <input
            type="password"
            placeholder="Confirm your password"
            name="confirmpassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <button type="button" className="btn" onClick={handleButtonClick}>
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default EmekaSignUp;
