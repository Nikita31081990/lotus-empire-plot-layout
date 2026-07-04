import plotData from "../data/plotsData"; // Change path if needed

import "../App.css";

const titleStyle = {
  background: "#005c5c",
  color: "#f5e6b3",
  padding: "10px",
  textAlign: "center",
  fontWeight: "bold",
};

const cellStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
  fontSize: "12px",
};

export default function InfoModal({ onClose }) {
  const isMobile = window.innerWidth <= 768;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "20px",
      }}
    >
      <div
        style={{
          width: isMobile ? "100%" : "85%",
          height: "90%",
          background: "white",
          borderRadius: "16px",
          padding: "20px",
          overflowY: "auto",
          position: "relative",
          color: "black",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "fixed",
            top: isMobile ? "15px" : "70px",
            right: isMobile ? "15px" : "150px",
            border: "3px solid black",
            background: "#fff",
            fontSize: isMobile ? "24px" : "30px",
            cursor: "pointer",
            color: "Black",
            padding: isMobile ? "2px 8px" : "4px 12px",
            borderRadius: "50%",
            zIndex: 10000,
          }}
        >
          ×
        </button>

        {/* Heading */}
        <h2
          style={{
            fontSize: isMobile ? "15px" : "20px",
            textAlign: "center",
            color: "#005c5c",
            // marginBottom: "15px",
            lineHeight: isMobile ? "20px" : "34px",
          }}
        >
          PROPOSED RESIDENTIAL LAYOUT PLAN SR No 115 PART <br /> MAUZA- BABHALI,
          TQ-DARYAPUR, DIST-AMRAVATI
        </h2>

        {/* Main */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "20px",
          }}
        >
          {/* LEFT TABLE */}
          <div style={{ flex: 2 }}>
            <div
              style={{
                border: "1px solid #0b5d3b",
                overflow: "hidden",
              }}
            >
              <div style={titleStyle}>AREA STATEMENT PLOTS</div>

              <div
                style={{
                  maxHeight: isMobile ? "350px" : "335px",
                  overflowY: "auto",
                  overflowX: "auto",
                }}
              >
                <table
                  className="status-table"
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    minWidth: "650px",
                  }}
                >
                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      zIndex: 5,
                      background: "#005c5c",
                    }}
                  >
                    <tr>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Plot No
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Plot Area <br /> SQ.M.
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Rounding Area of Road <br />
                        (Road Curve)
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Remaining Plot Area
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        No.
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Total Area SQ.M
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        Plot Area (SQ.Ft)
                      </th>
                    </tr>
                    <tr>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        A
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        B
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        C
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        D
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        E
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        F
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      ></th>
                    </tr>
                  </thead>

                  <tbody>
                    {plotData.map((plot) => (
                      <tr key={plot.id}>
                        <td style={cellStyle}>{plot.id}</td>

                        <td style={cellStyle}>{plot.plotArea}</td>
                        <td style={cellStyle}>{plot.roadCurve}</td>
                        <td style={cellStyle}>{plot.areasqm}</td>
                        <td style={cellStyle}>{plot.no}</td>
                        <td style={cellStyle}>{plot.areasqm}</td>
                        <td style={cellStyle}>{plot.areasqft}</td>
                        {/* <td style={cellStyle}>₹{plot.rate}</td>
                        <td style={cellStyle}>
                          ₹{plot.amount.toLocaleString()}
                        </td>
                        <td style={cellStyle}>{plot.status}</td> */}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div
            style={{
              width: isMobile ? "100%" : "300px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {/* Features */}
            <div
              style={{
                border: "1px solid #0b5d3b",
                // borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <div style={titleStyle}>FEATURES</div>

              <ul style={{ lineHeight: 1.6, paddingLeft: "8px" }}>
                <li>Wide Internal Roads</li>
                <li>Underground Electricity</li>
                <li>Water Supply</li>
                <li>Sewerage Line</li>
                <li>Open Green Spaces</li>
                <li>Street Lighting</li>
              </ul>
            </div>

            {/* Highlights */}
            <div
              style={{
                border: "1px solid #0b5d3b",
                // borderRadius: "6px",
                // padding: "10px",
                overflow: "hidden",
              }}
            >
              <div style={titleStyle}>PROJECT HIGHLIGHTS</div>

              <ul style={{ lineHeight: 1.6, paddingLeft: "8px" }}>
                <li>Premium Residential Plots</li>
                <li>Excellent Connectivity</li>
                <li>Clear Title Property</li>
                <li>Ready For Construction</li>
                <li>Peaceful Environment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div
          style={{
            fontSize: isMobile ? "12px" : "20px",
            marginTop: "20px",
            background: "#005c5c",
            color: "#f5e6b3",
            textAlign: "center",
            padding: "15px",
            fontWeight: "bold",
            borderRadius: "6px",
          }}
        >
          WELL PLANNED &nbsp; | &nbsp; CLEAR TITLE &nbsp; | &nbsp; READY FOR
          CONSTRUCTION &nbsp; | &nbsp; SECURE INVESTMENT
        </div>
      </div>
    </div>
  );
}
