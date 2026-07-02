// src/components/GalleryModal.jsx

import { useState } from "react";
import plot1 from "../assets/plot11.jpeg";
import plot2 from "../assets/plot12.jpeg";
import plot3 from "../assets/plot13.jpeg";
import plot4 from "../assets/plot14.jpeg";

const images = [plot1, plot2, plot3, plot4];

export default function GalleryModal({ onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isMobile = window.innerWidth <= 768;

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <>
      {/* ================= MAIN GALLERY ================= */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(6px)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: isMobile ? "0" : "30px",
        }}
      >
        <div
          style={{
            width: isMobile ? "100%" : "90%",
            height: "100%",
            background: "rgba(30,30,30,0.95)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: isMobile ? "0" : "24px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: isMobile ? "10px" : "15px",
              right: isMobile ? "15px" : "20px",
              zIndex: 99,
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: isMobile ? "34px" : "42px",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          {/* Gallery */}
          <div
            style={{
              height: "100%",
              overflowY: "auto",
              padding: isMobile ? "55px 12px 20px" : "60px 20px 20px",
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : "repeat(auto-fill, minmax(280px,1fr))",
              gap: isMobile ? "10px" : "16px",
            }}
          >
            {images.map((img, index) => (
              <div
                key={index}
                style={{
                  height: isMobile ? "160px" : "250px",
                  overflow: "hidden",
                  borderRadius: "16px",
                  background: "#111",
                }}
              >
                <img
                  src={img}
                  alt={`plot-${index + 1}`}
                  onClick={() => setSelectedIndex(index)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    cursor: "pointer",
                    transition: ".3s",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= IMAGE PREVIEW ================= */}
      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.94)",
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "15px" : "40px",
          }}
        >
          {/* Previous */}
          <button
            onClick={prevImage}
            style={{
              position: "absolute",
              left: isMobile ? "10px" : "20px",
              top: "50%",
              transform: "translateY(-50%)",
              width: isMobile ? "42px" : "60px",
              height: isMobile ? "42px" : "60px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(255,255,255,.2)",
              color: "#fff",
              fontSize: isMobile ? "22px" : "32px",
              cursor: "pointer",
            }}
          >
            ❮
          </button>

          {/* Image */}
          <img
            src={images[selectedIndex]}
            alt="preview"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: isMobile ? "100%" : "90%",
              maxHeight: isMobile ? "75%" : "90%",
              borderRadius: isMobile ? "12px" : "20px",
              objectFit: "contain",
              boxShadow: "0 0 40px rgba(255,255,255,.15)",
            }}
          />

          {/* Next */}
          <button
            onClick={nextImage}
            style={{
              position: "absolute",
              right: isMobile ? "10px" : "20px",
              top: "50%",
              transform: "translateY(-50%)",
              width: isMobile ? "42px" : "60px",
              height: isMobile ? "42px" : "60px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(255,255,255,.2)",
              color: "#fff",
              fontSize: isMobile ? "22px" : "32px",
              cursor: "pointer",
            }}
          >
            ❯
          </button>

          {/* Close */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            style={{
              position: "absolute",
              top: isMobile ? "12px" : "20px",
              right: isMobile ? "15px" : "30px",
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: isMobile ? "38px" : "50px",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          {/* Counter */}
          <div
            style={{
              position: "absolute",
              bottom: isMobile ? "18px" : "25px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "#fff",
              fontSize: isMobile ? "14px" : "18px",
              background: "rgba(0,0,0,.45)",
              padding: isMobile ? "6px 14px" : "8px 18px",
              borderRadius: "20px",
            }}
          >
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
