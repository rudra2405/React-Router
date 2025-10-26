import React from "react";
import Header from "./Header";

export default function About() {
  return (
    <>
      <Header></Header>
      <div
        style={{
          textAlign: "center",
          height: "200px",
          paddingTop: "30vh",
          marginTop: "100px",
          backgroundColor: "blue",
          color: "white",
        }}
      >
        <p>Hello, this is About Page</p>
      </div>
    </>
  );
}
