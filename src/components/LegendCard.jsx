export default function LegendCard() {
  const isMobile = window.innerWidth <= 768;
  const items = [
    { color: "#22c55e", label: "Available" },
    { color: "#ef4444", label: "Sold" },
    { color: "#fee995", label: "Reserved" },
    // { color: "#3b82f6", label: "Open Space" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        // border: "1px solid red",
        top: isMobile ? "100px" : "150px",
        right: "10px",
        zIndex: 999,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(10px)",
        borderRadius: "12px",
        padding: "12px 20px",
        color: "white",
        minWidth: "130px",
      }}
    >
      <h4
        style={{
          margin: "0 0 10px",
          fontSize: "16px",
        }}
      >
        Plot Status
      </h4>

      {items.map((item) => (
        <div
          key={item.label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "4px",
              background: item.color,
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
