// src/components/ContactModal.jsx

import { useState } from "react";
import logo from "../assets/logo.jpeg";
import banner from "../assets/visitingCard (2).png";

export default function ContactModal({ onClose }) {
  const [showCardPreview, setShowCardPreview] = useState(false);

  const isMobile = window.innerWidth <= 768;

  return (
    <>
      {/* Overlay */}
      <div style={overlayStyle}>
        <div style={modalStyle}>
          {/* Close Button */}
          <button onClick={onClose} style={closeStyle}>
            ×
          </button>

          {/* Logo */}
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "18px",
              marginBottom: "25px",
            }}
          >
            {/* <img
              src={logo}
              alt="Lotus Landmark"
              style={{
                width: isMobile ? "180px" : "110px",
                height: isMobile ? "85px" : "110px",
                objectFit: "contain",
              }}
            /> */}

            <div style={{ textAlign: isMobile ? "center" : "left" }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: isMobile ? "30px" : "38px",
                  color: "#fff",
                }}
              >
                Lotus Empire
              </h2>

              <p
                style={{
                  marginTop: "8px",
                  color: "#f5e6b3",
                  letterSpacing: "2px",
                  fontSize: "15px",
                }}
              >
                YOUR LAND • YOUR VISION
              </p>
            </div>
          </div>

          {/* Description */}

          <p
            style={{
              color: "#d7d7d7",
              lineHeight: "1.2",
              fontSize: isMobile ? "16px" : "19px",
              textAlign: "center",
              marginBottom: "15px",
            }}
          >
            Lotus Empire offers thoughtfully planned residential plots in a
            peaceful and well-connected location. Build your dream home in a
            premium township designed for a better lifestyle.
          </p>

          <hr
            style={{
              border: "1px solid rgba(255,255,255,.08)",
              // marginBottom: "8px",
            }}
          />

          {/* Contact Section */}

          <div
            style={{
              background: "rgba(255,255,255,.06)",
              borderRadius: "18px",
              padding: "25px",
              border: "1px solid rgba(255,255,255,.12)",
            }}
          >
            <h2
              style={{
                textAlign: "center",
                color: "#f5e6b3",
                marginTop: 0,
                marginBottom: "25px",
              }}
            >
              Contact Details
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: "20px",
              }}
            >
              {/* Contact Card */}

              <div
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,.05)",
                  border: "1px solid rgba(255,255,255,.15)",
                  borderRadius: "14px",
                  padding: "25px",
                  textAlign: "center",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    marginBottom: "15px",
                    color: "#fff",
                    fontSize: "24px",
                  }}
                >
                  Nikita Nawandar
                </h3>

                <a
                  href="tel:7558662900"
                  style={{
                    display: "inline-block",
                    textDecoration: "none",
                    color: "#f5e6b3",
                    fontWeight: "600",
                    // fontSize: "20px",
                    fontSize: isMobile ? "16px" : "20px",
                  }}
                >
                  📞 +91 7558662900
                </a>
              </div>
            </div>

            {/* Visiting Card Button */}

            {/* <button
              onClick={() => setShowCardPreview(true)}
              style={viewCardButton}
            >
              View Visiting Card
            </button> */}
          </div>
        </div>
      </div>

      {/* Visiting Card Preview */}

      {showCardPreview && (
        <div onClick={() => setShowCardPreview(false)} style={previewOverlay}>
          <button
            onClick={() => setShowCardPreview(false)}
            style={previewClose}
          >
            ×
          </button>

          <img
            src={banner}
            alt="Visiting Card"
            onClick={(e) => e.stopPropagation()}
            style={previewImage}
          />
        </div>
      )}
    </>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,.75)",
  backdropFilter: "blur(8px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const modalStyle = {
  width: "820px",
  maxWidth: "95%",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "linear-gradient(135deg,#232323 0%, #383838 50%, #232323 100%)",
  borderRadius: "24px",
  padding: "30px",
  position: "relative",
  color: "#fff",
  boxShadow: "0 20px 45px rgba(0,0,0,.45)",
};

const closeStyle = {
  position: "absolute",
  top: "12px",
  right: "18px",
  background: "transparent",
  border: "none",
  color: "#bbb",
  fontSize: "40px",
  cursor: "pointer",
};

const viewCardButton = {
  width: "100%",
  marginTop: "28px",
  padding: "14px",
  background: "#f5e6b3",
  color: "#222",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "18px",
  fontWeight: "600",
};

const previewOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,.93)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 10000,
  padding: "20px",
};

const previewClose = {
  position: "absolute",
  top: "18px",
  right: "28px",
  background: "transparent",
  border: "none",
  color: "#fff",
  fontSize: "48px",
  cursor: "pointer",
};

const previewImage = {
  maxWidth: "95vw",
  maxHeight: "90vh",
  objectFit: "contain",
  borderRadius: "14px",
  boxShadow: "0 0 40px rgba(255,255,255,.15)",
};
