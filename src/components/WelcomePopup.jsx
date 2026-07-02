// src/components/WelcomePopup.jsx

export default function WelcomePopup({ onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "16px",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "25px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "12px",
            right: "15px",
            border: "none",
            background: "transparent",
            fontSize: "24px",
            cursor: "pointer",
            color: "#666",
          }}
        >
          ✕
        </button>

        {/* Title */}
        <h2
          style={{
            textAlign: "center",
            color: "#0d6efd",
            marginBottom: "20px",
            fontSize: "24px",
          }}
        >
          📍 डिजिटल लेआउट वापरण्याची माहिती
        </h2>

        {/* Content */}
        <div
          style={{
            color: "#444",
            fontSize: "16px",
            lineHeight: "1.6",
          }}
        >
          <ul
            style={{
              paddingLeft: "22px",
              margin: 0,
            }}
          >
            <li>
              कोणत्याही <strong>प्लॉट क्रमांकावर</strong> क्लिक करून त्याचे{" "}
              <strong>क्षेत्रफळ</strong> व <strong>स्टेटस</strong> पाहू शकता.
            </li>

            <li style={{ marginTop: "12px" }}>
              <strong>🎨 रंगांद्वारे प्लॉटची स्थिती ओळखा.</strong>
              <br />
              🟢 उपलब्ध (Available)
              <br />
              🔴 विकलेला (Sold)
              <br />
              <span style={{ color: "#666" }}>
                (इतर रंगांचा अर्थ लेआउटनुसार दर्शविला जाईल.)
              </span>
            </li>

            <li style={{ marginTop: "12px" }}>
              ℹ️ <strong>Info</strong> बटणावर क्लिक करून लेआउटची महत्त्वाची
              माहिती पाहा.
            </li>

            <li style={{ marginTop: "8px" }}>
              ☎️ <strong>Contact</strong> पर्यायातून आमच्याशी संपर्क साधा.
            </li>

            <li style={{ marginTop: "8px" }}>
              💬 <strong>WhatsApp</strong> वर क्लिक करून थेट आम्हाला संदेश
              पाठवा.
            </li>

            <li style={{ marginTop: "8px" }}>
              🖼️ <strong>Gallery</strong> मध्ये लेआउटचे फोटो व व्हिडिओ पाहू
              शकता.
            </li>

            <li style={{ marginTop: "8px" }}>
              📍 <strong>Location</strong> वर क्लिक करून लेआउटचे अचूक ठिकाण व
              मार्ग पाहा.
            </li>

            <li style={{ marginTop: "8px" }}>
              🔍 <strong>Search</strong> पर्यायातून इच्छित प्लॉट क्रमांक शोधून
              त्याची माहिती मिळवा.
            </li>
          </ul>

          {/* Footer Box */}
          <div
            style={{
              marginTop: "15px",
              background: "#f4fff6",
              border: "1px solid #cce8d2",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
              color: "#198754",
              fontWeight: "bold",
            }}
          >
            ✅ आपल्या सोयीसाठी सर्व आवश्यक माहिती या डिजिटल लेआउटमध्ये उपलब्ध
            आहे.
          </div>
        </div>

        {/* Button */}
        <div
          style={{
            marginTop: "25px",
            textAlign: "center",
          }}
        >
          <button
            onClick={onClose}
            style={{
              background: "#198754",
              color: "#fff",
              border: "none",
              padding: "12px 35px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            🚀 सुरुवात करा
          </button>
        </div>
      </div>
    </div>
  );
}
