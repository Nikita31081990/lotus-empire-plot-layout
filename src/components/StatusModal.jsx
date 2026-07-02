import layoutMap from "../assets/final.webp";
import PlotOverlay from "./PlotOverlay";

export default function StatusModal({ onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        // marginTop: "50px",
        // height: "90vh",

        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          zIndex: 10000,
          background: "#fff",
          border: "none",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          cursor: "pointer",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        ×
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100vw",
          height: "90vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "relative",
          }}
        >
          <img
            src={layoutMap}
            alt="Layout"
            draggable={false}
            style={{
              maxWidth: "100%",
              maxHeight: "100vh",
              objectFit: "contain",
              userSelect: "none",
              pointerEvents: "none",
              //   border: "1px solid red",
            }}
          />
          <PlotOverlay showColors={true} clickable={false} />
        </div>
      </div>
    </div>
  );
}
