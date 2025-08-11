import { jwtDecode } from "jwt-Decode";
import { api, localySavedToken } from "../axios/axiosClient";
import { createContext, useContext, useEffect, useState } from "react";
import type { Role } from "../types";

type DecodedToken = {
  userId: string;
  role?: Role;
  exp?: number;
};

type AuthContextVal = {
  role: Role | null;
  login: (email: string, password: string) => Promise<boolean>;
  token: string | null;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextVal | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    if (!token) {
      setRole(null);
      localySavedToken(null);
      return;
    }
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      const expiredToken = decodedToken.exp
        ? Date.now() >= decodedToken.exp * 1000
        : false;

      if (expiredToken) {
        setToken(null);
        setRole(null);
        localySavedToken(null);
      } else {
        setRole(decodedToken.role ?? "seller");
        localySavedToken(token);
      }
    } catch {
      setRole(null);
      localySavedToken(null);
    }
  }, [token]);

  async function login(email: string, password: string) {
    try {
      const response = await api.post("/users/login", { email, password });
      setToken(response.data.token);
      return true;
    } catch {
      return false;
    }
  }

  async function register(name: string, email: string, password: string) {
    try {
      const response = await api.post("/users/register", {
        name,
        email,
        password,
      });
      setToken(response.data.token);
      return true;
    } catch {
      return false;
    }
  }

  function logout() {
    setToken(null);
  }
  return (
    <AuthContext.Provider value={{ token, role, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("use useauth in authprovider!");
  return context;
}
