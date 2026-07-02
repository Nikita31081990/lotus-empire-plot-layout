import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/9922968687?text=Hi%20I%20want%20details%20about%20Lotus%20Landmark"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",

        bottom: "20px",
        left: "20px",

        width: "58px",
        height: "58px",

        borderRadius: "50%",

        background: "#25D366",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        zIndex: 99999,

        boxShadow: "0 0 5px rgba(37,211,102,0.5)",

        textDecoration: "none",

        transition: "0.3s",
      }}
    >
      <FaWhatsapp size={28} color="white" />
    </a>
  );
}
