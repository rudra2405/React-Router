import React from "react";
import Header from "./Header";
export default function Home() {
  return (
    <>
      <Header></Header>
      <div
        style={{
          textAlign: "center",
          height: "200px",
          marginTop: "100px",
          paddingTop: "30vh",
          backgroundColor: "red",
          color: "white",
        }}
      >
        <p>Hello, this is Home Page</p>
      </div>
    </>
  );
}
