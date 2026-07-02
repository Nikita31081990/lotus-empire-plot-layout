// src/components/LocateModal.jsx
import plotImage from "../assets/plot15.jpg";

export default function LocateModal({ onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.78)",
        backdropFilter: "blur(8px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* MODAL */}
      <div
        style={{
          width: "96%",
          height: "93%",
          borderRadius: "28px",
          overflow: "hidden",
          position: "relative",
          background: "#000",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "18px",
            right: "22px",
            zIndex: 999,
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(0,0,0,0.55)",
            color: "white",
            fontSize: "32px",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          ×
        </button>

        {/* TOP SEARCH BAR */}

        {/* LOCATION INFO CARD */}
        <div
          style={{
            position: "absolute",
            left: "22px",
            top: "90px",
            width: "350px",
            background: "white",
            borderRadius: "24px",
            overflow: "hidden",
            zIndex: 999,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* IMAGE */}
          <div
            style={{
              width: "100%",
              height: "180px",
              backgroundImage: `url(${plotImage})`,
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />

          {/* CONTENT */}
          <div style={{ padding: "20px" }}>
            <h2
              style={{
                margin: 0,
                fontSize: "20px",
                color: "green",
                fontWeight: "700",
              }}
            >
              LOTUS LANDMARK
            </h2>
            <h3
              style={{
                marginTop: "10px",
                fontSize: "14px",
                color: "#444",
                fontWeight: "500",
                lineHeight: "24px",
              }}
            >
              Praposed Residential Layout Plan
              <br />
              Survey No. 115 part
              <br />
              Mouza-Babhali, Taluka-Daryapur, <br /> District-Amravati
            </h3>

            {/* BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "18px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() =>
                  window.open(
                    "https://maps.app.goo.gl/JUyfqDLZ2235XGgy7?g_st=iw",
                    "_blank",
                  )
                }
                style={{
                  background: "#0b57d0",
                  color: "white",
                  border: "none",
                  padding: "12px 18px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "600",
                }}
              >
                Directions
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText("20.6877893,76.5442609");
                  alert("Location copied!");
                }}
                style={{
                  background: "#f1f3f4",
                  color: "#333",
                  border: "none",
                  padding: "12px 18px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "600",
                }}
              >
                Save
              </button>
            </div>

            {/* ADDRESS
            <div
              style={{
                marginTop: "24px",
                color: "#444",
                fontSize: "15px",
                lineHeight: "26px",
              }}
            >
              📍Mouza Shirasgaon, Taluka Khamgaon, District Buldhana,
              Maharashtra – 444303
            </div> */}
          </div>
        </div>

        {/* MAP */}
        <iframe
          title="Google Map"
          // border="10px  solid red"
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          style={{
            border: "none",
          }}
          src="https://maps.google.com/maps?q=20.9369722,77.3013611&z=16&output=embed"
        />
      </div>
    </div>
  );
}
