import React, { useState } from "react";
import { useAuth } from "../auth/auth";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(" ");
  const [email, setEmail] = useState(" ");
  const [password, setPassword] = useState(" ");
  const [errorMsg, setErrorMsg] = useState(" ");

  async function onRegisterSubmint(event: React.FormEvent) {
    event.preventDefault();
    const successfulRegister = await register(email, name, password);
    if (!successfulRegister) navigate("/");
    else setErrorMsg("Registration Failed");
  }
  return (
    <div className="registerDiv">
      <h2 className="registerName">Register</h2>
      <form onSubmit={onRegisterSubmint} className="registerForms">
        <input
          className="registerInput"
          placeholder="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          className="registerInput"
          placeholder="email"
          value={email}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          className="registerInput"
          placeholder="password"
          type="password"
          value={password}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit" className="registerButton">
          Create Accaunt
        </button>
        {errorMsg && <div>{errorMsg}</div>}
        <div className="registerToLogin">
          Already have an accoiunt?<Link to="login">Login</Link>
        </div>
      </form>
    </div>
  );
}
