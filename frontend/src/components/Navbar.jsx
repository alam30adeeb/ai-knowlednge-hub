import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import "../styles/navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="nav-left">
        🧠 Knowledge Hub
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <Link className="nav-link" to="/">Dashboard</Link>
            <Link className="nav-link" to="/create">Create</Link>

            {user.role === "admin" && (
              <Link className="nav-link" to="/admin/users">Users</Link>
            )}

            <button className="nav-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register">Register</Link>
          </>
        )}

        <ThemeToggle />
      </div>
    </div>
  );
}

export default Navbar;
