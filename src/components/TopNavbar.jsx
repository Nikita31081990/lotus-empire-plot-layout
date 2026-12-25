// src/components/TopLogos.jsx

import logo from "../assets/logo.jpeg";
import mindforce from "../assets/mindforce.jpeg";

export default function TopLogos() {
  const isMobile = window.innerWidth <= 768;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: isMobile ? "70px" : "110px",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: isMobile ? "0 10px" : "0 10px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        zIndex: 999,
        boxSizing: "border-box",
      }}
    >
      {/* Left Section */}
      {/* Left Logo */}
      <div
        style={{
          width: isMobile ? "95px" : "210px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        {/* <img
          src={logo}
          alt="Lotus Properties"
          style={{
            width: isMobile ? "95px" : "210px",
            height: isMobile ? "38px" : "72px",
            objectFit: "contain",
          }}
        /> */}
      </div>

      {/* Center Project Name */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 10px",
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "#102417",
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? "11px" : "32px",
            fontWeight: "600",
            letterSpacing: isMobile ? "0.5px" : "2px",
            textTransform: "uppercase",
            lineHeight: 1.1,
          }}
        >
          Lotus Empire
        </h1>

        <span
          style={{
            marginTop: isMobile ? "2px" : "6px",
            color: "#B8860B",
            fontFamily: "'Poppins', sans-serif",
            fontSize: isMobile ? "7px" : "12px",
            letterSpacing: isMobile ? "1px" : "3px",
            fontWeight: "500",
          }}
        >
          YOUR LAND. YOUR LEGACY.
        </span>
      </div>

      {/* Right Logo */}
      <div
        style={{
          width: isMobile ? "38px" : "90px",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        {/* <img
          src={mindforce}
          alt="Mindforce"
          style={{
            width: isMobile ? "38px" : "90px",
            height: isMobile ? "38px" : "90px",
            objectFit: "contain",
          }}
        /> */}
      </div>
    </div>
  );
}
