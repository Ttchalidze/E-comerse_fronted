import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth";

export default function Navbar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  function onLogoutClick() {
    logout();
    navigate("/");
  }
  return (
    <nav className="Navbarcss">
      <Link to="/" className="navbarName">
        Store
      </Link>
      {" | "}
      {token ? (
        <>
          <Link to="/user-products" className="navbarlinks">
            My Products
          </Link>
          {" | "}
          <Link to="/cart" className="navbarlinks">
            Cart
          </Link>
          {" | "}
          <Link to="/profile" className="navbarlinks">
            Profile
          </Link>
          {" | "}
          {role === "admin" && (
            <>
              <Link to="/admin" className="navbarAdmin">
                Admin
              </Link>
              {" | "}
            </>
          )}
          <button onClick={onLogoutClick} className="navbarLogout">
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="navbarlinks">
            Login
          </Link>
          {" | "}
          <Link to="/register" className="navbarlinks">
            Register
          </Link>
        </>
      )}
    </nav>
  );
}
