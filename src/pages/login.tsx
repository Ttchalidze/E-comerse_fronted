import React, { useState } from "react";
import { useAuth } from "../auth/auth";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState(" ");
  const [password, setPassword] = useState(" ");
  const [errorMsg, setErrorMsg] = useState(" ");

  async function onSubmitEvent(event: React.FormEvent) {
    event.preventDefault();
    const successfulLogin = await login(email, password);
    if (successfulLogin) navigate("/");
    else setErrorMsg("Invalid email or password");
  }

  return (
    <div className="loginDiv">
      <h2 className="loginName">Login</h2>
      <form onSubmit={onSubmitEvent} className="loginForm">
        <input
          className="loginInput"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="loginInput"
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="loginButton">
          Login
        </button>
        {errorMsg && <div>{errorMsg}</div>}
      </form>
      <div className="loginToRegister">
        Don't have Accaunt? <Link to="/register">Create Account</Link>
      </div>
    </div>
  );
}
