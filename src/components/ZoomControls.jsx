// src/components/ZoomControls.jsx

import { useState, useContext } from "react";

import {
  FaShareAlt,
  FaMapMarkedAlt,
  FaCube,
  FaHome,
  FaPhoneAlt,
  FaInfoCircle,
  FaWhatsapp,
} from "react-icons/fa";

import plotsData from "../data/plotsData";

import { PlotContext } from "../context/PlotContext";

export default function ZoomControls({
  onShareClick,
  onGalleryClick,
  onInfoClick,
  onLocateClick,
  onSearchPlot,
  onHomeClick,
  on3DToggle,
  onContactClick,
  onStatusClick,
  is3D,
}) {
  const [search, setSearch] = useState("");
  const isMobile = window.innerWidth <= 768;

  const { setSelectedPlot } = useContext(PlotContext);

  const handleSearch = (value) => {
    const cleaned = value.trim().toLowerCase();

    if (!cleaned) return;

    const matchedPlot = plotsData.find(
      (plot) => String(plot.id).toLowerCase() === cleaned,
    );

    if (matchedPlot) {
      setSelectedPlot(matchedPlot);
      onSearchPlot(matchedPlot);
    }
  };

  const topButtons = [
    {
      icon: <FaShareAlt />,
      onClick: onShareClick,
    },

    {
      icon: is3D ? "2D" : <FaCube />,
      onClick: on3DToggle,
    },

    {
      icon: <FaHome />,
      onClick: onHomeClick,
    },

    {
      icon: <FaPhoneAlt />,
      onClick: onContactClick,
    },
    {
      icon: <FaWhatsapp />,
      onClick: () =>
        window.open(
          "https://wa.me/7558662900?text=Hi%20I%20want%20details%20about%20Lotus%20Landmark",
          "_blank",
        ),
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        // bottom: "40px",
        bottom: isMobile ? "20px" : "90px",
        right: "10px",
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        width: "350px",
      }}
    >
      {/* TOP BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "12px",
        }}
      >
        {topButtons.map((item, index) => (
          <button
            type="button"
            key={index}
            onClick={item.onClick}
            style={{
              width: "62px",
              height: "62px",

              borderRadius: "50%",

              border: "1px solid rgba(255,255,255,0.15)",

              background: "rgba(255,255,255,0.08)",

              backdropFilter: "blur(10px)",

              color: "white",

              fontSize: "22px",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              cursor: "pointer",
            }}
          >
            {item.icon}
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div
        style={{
          height: "58px",

          borderRadius: "30px",

          background: "rgba(255,255,255,0.08)",

          border: "1px solid rgba(255,255,255,0.12)",

          backdropFilter: "blur(10px)",

          display: "flex",
          alignItems: "center",

          padding: "0 18px",

          color: "#aaa",
        }}
      >
        🔍
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch(search);
            }
          }}
          placeholder="Search Plot"
          style={{
            flex: 1,
            marginLeft: "12px",
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            fontSize: "18px",
          }}
        />
      </div>

      {/* BOTTOM BUTTONS */}
      <div
        style={{
          display: "flex",
          gap: "12px",
        }}
      >
        <button type="button" onClick={onStatusClick} style={buttonStyle}>
          Status
        </button>
        {/* GALLERY */}
        <button type="button" onClick={onGalleryClick} style={buttonStyle}>
          Gallery
        </button>

        {/* INFO */}
        <button type="button" onClick={onInfoClick} style={buttonStyle}>
          Info
        </button>

        {/* LOCATE */}
        <button type="button" onClick={onLocateClick} style={buttonStyle}>
          Location
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  flex: 1,

  height: "58px",

  borderRadius: "30px",

  border: "1px solid rgba(255,255,255,0.12)",

  background: "rgba(255,255,255,0.08)",

  backdropFilter: "blur(10px)",

  color: "white",

  fontSize: "18px",

  cursor: "pointer",
};
