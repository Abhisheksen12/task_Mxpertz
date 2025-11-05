import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav style={{ background: "#0b5ed7", padding: "10px", color: "white" }}>
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>Hospital</Link>
      {user ? (
        <>
          <Link to="/appointments" style={{ color: "white", marginRight: "20px" }}>
            Appointments
          </Link>
          <span>Hello, {user.name}</span>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            style={{ marginLeft: "15px" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: "white", marginRight: "20px" }}>Login</Link>
          <Link to="/register" style={{ color: "white" }}>Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
