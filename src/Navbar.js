// Navbar.js
import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Navbar() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      {user ? (
        <>
          <span>Welcome, {user.name} </span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={() => login("Kalawati", "kalawati@example.com")}>
          Login
        </button>
      )}
    </nav>
  );
}

export default Navbar;
