import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav
      style={{
        backgroundColor: "lightgray",
        textAlign: "center",
        fontSize: "24px",
        padding: "10px 20px",
        display: "flex",
        margin: 0,
        padding: "10px",
        justifyContent: "space-between",
        alignItems: "center",
        fontWeight: "bold",
      }}
    >
      <p style={{ color: "red" }}>Logo</p>
      <ul
        style={{
          listStyleType: "none",
          display: "flex",
          gap: "20px",
          justifyContent: "end",
        }}
      >
        <li>
          <Link to="/home">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/contactus">Contact Us</Link>
        </li>
      </ul>
    </nav>
  );
}
