// src/components/PlotCard.jsx

export default function PlotCard({ plot, onClose }) {
  const statusBg =
    plot.status === "Available"
      ? "#0b5d3b"
      : plot.status === "Sold"
        ? "#b91c1c"
        : "#b8860b";

  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        bottom: "30px",
        transform: "translateX(-50%)",

        width: "75%",
        maxWidth: "380px",

        background: "#fff",
        border: "2px solid #0b5d3b",
        borderRadius: "18px",
        overflow: "hidden",

        zIndex: 99999,

        boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "#005c5c",
          color: "#f5e6b3",
          padding: "16px 20px",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",

            width: "32px",
            height: "32px",

            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.3)",

            background: "rgba(255,255,255,0.15)",
            color: "#fff",

            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          ×
        </button>

        <h2
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "700",
          }}
        >
          Plot P-{plot.id}
        </h2>

        <div
          style={{
            marginTop: "10px",
            display: "inline-block",
            background: statusBg,
            color: "#fff",

            padding: "6px 14px",
            borderRadius: "20px",

            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          {plot.status}
        </div>
      </div>

      {/* BODY */}
      <div
        style={{
          padding: "18px",
          background: "#f3f3eb",
        }}
      >
        <div style={rowStyle}>
          <span>Area (sqm)</span>
          <strong>{plot.areasqm}</strong>
        </div>

        <div style={rowStyle}>
          <span>Area (sqft)</span>
          <strong>{plot.areasqft}</strong>
        </div>

        {/* <div style={rowStyle}>
          <span>Rate</span>
          <strong>₹ {plot.rate} / sqft</strong>
        </div>

        <div style={rowStyle}>
          <span>Amount</span>
          <strong>₹ {Number(plot.amount).toLocaleString("en-IN")}</strong>
        </div> */}

        {/* TOTAL PRICE */}
        {/* <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            padding: "15px",
            background: "#fff",
            borderRadius: "12px",
            border: "1px solid rgba(11,93,59,0.15)",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#666",
              marginBottom: "5px",
            }}
          >
            Total Plot Value
          </div>

          <div
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#0b5d3b",
            }}
          >
            ₹ {Number(plot.amount).toLocaleString("en-IN")}
          </div>
        </div> */}
      </div>
    </div>
  );
}

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  padding: "12px 0",

  borderBottom: "1px solid rgba(11,93,59,0.15)",

  color: "#222",
  fontSize: "15px",
};
