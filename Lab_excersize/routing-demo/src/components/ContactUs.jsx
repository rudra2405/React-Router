import React from "react";
import Header from "./Header";
export default function ContactUs() {
  return (
    <>
      <Header></Header>
      <div
        style={{
          textAlign: "center",
          height: "200px",
          paddingTop: "30vh",
          marginTop: "100px",
          backgroundColor: "green",
          color: "white",
        }}
      >
        <p>Hello, this is Contact Us Page</p>
      </div>
    </>
  );
}
