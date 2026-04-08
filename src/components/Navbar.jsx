import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GlobalState } from '../App'; // App.js path correct-ah irukanu check panniko

const Navbar = () => {
  const { cart, User, SetUser } = useContext(GlobalState);
  const navigate = useNavigate();

  const handleLogout = () => {
    SetUser(null);
    navigate('/'); 
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 50px",
      background: "#0F172A", 
      borderBottom: "1px solid #334155",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      fontFamily: "Segoe UI"
    }}>
     
      <Link to="/home" style={{ textDecoration: 'none' }}>
        <h2 style={{ color: "#38BDF8", margin: 0, letterSpacing: "2px" }}>R - MART</h2>
      </Link>

     
      <div style={{ display: "flex", gap: "30px" }}>
        <Link to="/home" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/Service" style={linkStyle}>Services</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>

      
      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        
        <Link to="/cart" style={{ position: "relative", textDecoration: "none", fontSize: "22px" }}>
          🛒
          {cart.length > 0 && (
            <span style={{
              position: "absolute",
              top: "-10px",
              right: "-12px",
              background: "#EF4444",
              color: "white",
              fontSize: "12px",
              padding: "2px 6px",
              borderRadius: "50%",
              fontWeight: "bold"
            }}>
              {cart.length}
            </span>
          )}
        </Link>

        
        {User ? (
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ color: "#94A3B8" }}>{User.name}</span>
            <button onClick={handleLogout} style={btnStyle}>Logout</button>
          </div>
        ) : (
          <Link to="/" style={btnStyle}>Sign In</Link>
        )}
      </div>
    </nav>
  );
};


const linkStyle = {
  color: "#94A3B8",
  textDecoration: "none",
  fontWeight: "500",
  fontSize: "16px",
  transition: "0.3s"
};

const btnStyle = {
  background: "#38BDF8",
  color: "#0F172A",
  border: "none",
  padding: "8px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  textDecoration: "none"
};

export default Navbar;