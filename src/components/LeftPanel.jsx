// src/components/LeftPanel.jsx

const cellStyle = {
  border: "1px solid #0b5d3b",
  padding: "4px",
  fontSize: "10px",
  color: "black",
};

export default function LeftPanel() {
  return (
    <div
      style={{
        width: "320px",
        background: "#fff",
        border: "2px solid #0b5d3b",
        borderRadius: "10px",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "15px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#0b5d3b",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          RESIDENTIAL LAYOUT PLAN
        </h2>

        <div
          style={{
            color: "#0b5d3b",
            fontSize: "22px",
            fontWeight: "700",
            marginTop: "5px",
          }}
        >
          IN GUT NO. 109 PART
        </div>
      </div>

      {/* LOCATION */}
      <div
        style={{
          background: "#005c5c",
          color: "#fff",
          padding: "8px",
          textAlign: "center",
        }}
      >
        MOUZE - SHIRASGAON, <br />
        TQ. KHAMGAON, DISTRICT - BULDANA
      </div>

      {/* FEATURES */}
      <div
        style={{
          backgroundColor: "white",
          color: "black",
          padding: "15px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          fontSize: "14px",
        }}
      >
        {/* <div>
          <strong>🏢 DTCP / RERA</strong>
          <br />
          Approved Layout
        </div>

        <div>
          <strong>📄 Clear Title</strong>
          <br />
          Property
        </div> */}

        <div>
          <strong>🏗 Well Planned</strong>
          <br />
          Infrastructure
        </div>

        <div>
          <strong>🛠 Ready for Construction</strong>
        </div>
      </div>

      {/* AREA STATEMENT */}
      <div
        style={{
          margin: "0 10px 10px",
          border: "1px solid #0b5d3b",
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <div
          style={{
            background: "#f3f3eb",
            textAlign: "center",
            fontWeight: "700",
            padding: "6px",
            color: "#0b5d3b",
            borderBottom: "1px solid #0b5d3b",
            fontSize: "12px",
          }}
        >
          AREA STATEMENT
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead>
            <tr>
              <th style={cellStyle}>SR</th>
              <th style={cellStyle}>PARTICULARS</th>
              <th style={cellStyle}>AREA</th>
              <th style={cellStyle}>%</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={cellStyle}>1</td>
              <td style={cellStyle}>PLOT AREA (1 TO 11)</td>
              <td style={cellStyle}>1715.50</td>
              <td style={cellStyle}>25.30</td>
            </tr>

            <tr>
              <td style={cellStyle}>2</td>
              <td style={cellStyle}>PLOT AREA (12 TO 16)</td>
              <td style={cellStyle}>562.50</td>
              <td style={cellStyle}>8.30</td>
            </tr>

            <tr>
              <td style={cellStyle}>3</td>
              <td style={cellStyle}>PLOT AREA (17 TO 24)</td>
              <td style={cellStyle}>1224.00</td>
              <td style={cellStyle}>18.06</td>
            </tr>

            <tr>
              <td style={cellStyle}>4</td>
              <td style={cellStyle}>ROAD AREA</td>
              <td style={cellStyle}>2250.00</td>
              <td style={cellStyle}>33.14</td>
            </tr>

            <tr>
              <td style={cellStyle}>5</td>
              <td style={cellStyle}>OPEN SPACE</td>
              <td style={cellStyle}>759.12</td>
              <td style={cellStyle}>11.20</td>
            </tr>

            <tr style={{ fontWeight: "bold" }}>
              <td style={cellStyle} colSpan={2}>
                TOTAL AREA
              </td>
              <td style={cellStyle}>6761.12</td>
              <td style={cellStyle}>100.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* AREA UNDER LAYOUT */}
      <div
        style={{
          margin: "10px",
          border: "1px solid #0b5d3b",
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <div
          style={{
            background: "#f3f3eb",
            textAlign: "center",
            fontWeight: "700",
            padding: "6px",
            color: "#0b5d3b",
            borderBottom: "1px solid #0b5d3b",
            fontSize: "12px",
          }}
        >
          AREA UNDER LAYOUT
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead>
            <tr>
              <th style={cellStyle}>SR</th>
              <th style={cellStyle}>PARTICULARS</th>
              <th style={cellStyle}>AREA (SQ.M.)</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={cellStyle}>1</td>
              <td style={cellStyle}>PLOT AREA</td>
              <td style={cellStyle}>6761.12</td>
            </tr>

            <tr>
              <td style={cellStyle}>2</td>
              <td style={cellStyle}>RESIDENTIAL PLOTS</td>
              <td style={cellStyle}>3502.00</td>
            </tr>

            <tr>
              <td style={cellStyle}>3</td>
              <td style={cellStyle}>OPEN SPACE</td>
              <td style={cellStyle}>759.12</td>
            </tr>

            <tr>
              <td style={cellStyle}>4</td>
              <td style={cellStyle}>ROADS</td>
              <td style={cellStyle}>2500.00</td>
            </tr>

            <tr style={{ fontWeight: "bold" }}>
              <td style={cellStyle} colSpan={2}>
                TOTAL
              </td>
              <td style={cellStyle}>6761.12</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
