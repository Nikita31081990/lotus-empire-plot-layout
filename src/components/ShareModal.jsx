// src/components/ShareModal.jsx

export default function ShareModal({ onClose }) {
  const shareUrl = "https://lotuslandmark.netlify.app/";

  const handleShareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "PlotVista Layout",
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);

        alert("Link copied!");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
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

        padding: "20px",
      }}
    >
      {/* MODAL */}
      <div
        style={{
          width: "380px",

          background: "linear-gradient(to bottom, #2c2c2c, #1f1f1f)",

          border: "1px solid rgba(255,255,255,0.12)",

          borderRadius: "24px",

          padding: "24px",

          position: "relative",

          display: "flex",
          flexDirection: "column",
          alignItems: "center",

          gap: "16px",

          color: "white",
        }}
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "8px",
            right: "16px",

            background: "transparent",
            border: "none",

            color: "#777",

            fontSize: "44px",

            cursor: "pointer",
          }}
        >
          ×
        </button>

        {/* TITLE */}
        <h2
          style={{
            marginTop: "20px",
            fontSize: "28px",
          }}
        >
          Share Project
        </h2>

        {/* DESCRIPTION */}
        <p
          style={{
            textAlign: "center",
            color: "#aaa",
            lineHeight: "28px",
          }}
        >
          Share this project link with your friends and family.
        </p>

        {/* SHARE BUTTON */}
        <button onClick={handleShareLink} style={buttonStyle}>
          Share Link
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  width: "100%",

  height: "58px",

  borderRadius: "30px",

  border: "1px solid rgba(255,255,255,0.12)",

  background: "rgba(255,255,255,0.08)",

  color: "white",

  fontSize: "18px",

  cursor: "pointer",
};
