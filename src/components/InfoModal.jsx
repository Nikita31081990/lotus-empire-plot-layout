import plotData from "../data/plotsData"; // Change path if needed

import "../App.css";

const titleStyle = {
  background: "#005c5c",
  color: "#f5e6b3",
  padding: "10px",
  textAlign: "center",
  fontWeight: "bold",
  lineHeight: "20px",
};

const cellStyle = {
  // border: "1px solid black",
  // padding: "4px",
  // textAlign: "center",
  // fontSize: "12px",
  border: "1px solid black",
  padding: "4px",
  // textAlign: "ce",
  fontSize: "10px",
  whiteSpace: "normal",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  verticalAlign: "middle",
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
          PROPOSED RESIDENTIAL LAYOUT PLAN 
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
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <table
                  className="status-table"
                  style={{
                    width: isMobile ? "1300px" : "100%",
                    minWidth: isMobile ? "1300px" : "100%",
                    borderCollapse: "collapse",
                    tableLayout: "fixed",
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
                      {/* <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        SR. NO
                      </th> */}
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                          position: isMobile ? "sticky" : "static",
                          left: 0,
                          zIndex: 20,
                          minWidth: "80px",
                        }}
                      >
                        PLOT NO.
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        PLOT AREA
                        <br />
                        (SQ.M.)
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        CORNER ROUNDING AREA
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        REMAINING PLOT AREA
                        <br />
                        (SQ.M.)
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        REMAINING PLOT AREA
                        <br />
                        (SQ.FT.)
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        PRO-RATA
                        <br />
                        FSI
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        BUILT UP AREA
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        FRONT ROAD
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        FSI
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        PERMISSIBLE BUILT-UP
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        NO.
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        TOTAL AREA
                      </th>
                      <th
                        style={{
                          ...cellStyle,
                          background: "#005c5c",
                          color: "#f5e6b3",
                        }}
                      >
                        REMARK
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      {/* <td style={cellStyle}>1</td> */}
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>723.11</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>723.11</td>
                      <td style={cellStyle}>7783.56</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>997.89</td>
                      <td style={cellStyle}>45.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>795.42</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>723.11</td>
                      <td style={cellStyle}>DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>2</td> */}
                      <td style={cellStyle}>2</td>
                      <td style={cellStyle}>675.57</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>675.57</td>
                      <td style={cellStyle}>7271.84</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>932.29</td>
                      <td style={cellStyle}>45.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>743.13</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>675.57</td>
                      <td style={cellStyle}>DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>3</td> */}
                      <td style={cellStyle}>3</td>
                      <td style={cellStyle}>599.47</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>599.47</td>
                      <td style={cellStyle}>6452.70</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>827.27</td>
                      <td style={cellStyle}>45.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>659.42</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>599.47</td>
                      <td style={cellStyle}>DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>4</td> */}
                      <td style={cellStyle}>4</td>
                      <td style={cellStyle}>546.02</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>546.02</td>
                      <td style={cellStyle}>5877.36</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>753.51</td>
                      <td style={cellStyle}>45.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>600.62</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>546.02</td>
                      <td style={cellStyle}>DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>5</td> */}
                      <td style={cellStyle}>5</td>
                      <td style={cellStyle}>517.34</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>517.34</td>
                      <td style={cellStyle}>5568.65</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>713.93</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>569.07</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>517.34</td>
                      <td style={cellStyle}>DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>6</td> */}
                      <td style={cellStyle}>6</td>
                      <td style={cellStyle}>78.36</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>78.36</td>
                      <td style={cellStyle}>843.47</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>108.14</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>86.20</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>78.36</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>7</td> */}
                      <td style={cellStyle}>7</td>
                      <td style={cellStyle}>108.20</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>108.20</td>
                      <td style={cellStyle}>1164.66</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>149.32</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>119.02</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>108.20</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>8</td> */}
                      <td style={cellStyle}>8</td>
                      <td style={cellStyle}>123.36</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>123.36</td>
                      <td style={cellStyle}>1327.85</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>170.24</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>135.70</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>123.36</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>9</td> */}
                      <td style={cellStyle}>9 TO 13</td>
                      <td style={cellStyle}>125.20</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>125.20</td>
                      <td style={cellStyle}>1347.65</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>172.78</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>137.72</td>
                      <td style={cellStyle}>5</td>
                      <td style={cellStyle}>626.00</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>10</td> */}
                      <td style={cellStyle}>14</td>
                      <td style={cellStyle}>118.19</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>118.19</td>
                      <td style={cellStyle}>1272.20</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>163.10</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>130.01</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>118.19</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>
                    <tr>
                      {/* <td style={cellStyle}>11</td> */}
                      <td style={cellStyle}>15</td>
                      <td style={cellStyle}>140.91</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>140.91</td>
                      <td style={cellStyle}>1516.76</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>194.46</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>155.00</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>140.91</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>12</td> */}
                      <td style={cellStyle}>16 TO 17</td>
                      <td style={cellStyle}>125.11</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>125.11</td>
                      <td style={cellStyle}>1346.68</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>172.65</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>137.62</td>
                      <td style={cellStyle}>2</td>
                      <td style={cellStyle}>250.22</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>13</td> */}
                      <td style={cellStyle}>18</td>
                      <td style={cellStyle}>125.11</td>
                      <td style={cellStyle}>4.35</td>
                      <td style={cellStyle}>120.76</td>
                      <td style={cellStyle}>1299.86</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>166.65</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>132.84</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>120.76</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>14</td> */}
                      <td style={cellStyle}>19</td>
                      <td style={cellStyle}>162.51</td>
                      <td style={cellStyle}>4.35</td>
                      <td style={cellStyle}>158.16</td>
                      <td style={cellStyle}>1702.43</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>218.26</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>173.98</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>158.16</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>15</td> */}
                      <td style={cellStyle}>20 TO 22</td>
                      <td style={cellStyle}>147.51</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>147.51</td>
                      <td style={cellStyle}>1587.80</td>
                      <td style={cellStyle}>1.38</td>
                      <td style={cellStyle}>203.56</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>162.26</td>
                      <td style={cellStyle}>3</td>
                      <td style={cellStyle}>442.53</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr>
                      {/* <td style={cellStyle}>16</td> */}
                      <td style={cellStyle}>23</td>
                      <td style={cellStyle}>148.75</td>
                      <td style={cellStyle}>0.00</td>
                      <td style={cellStyle}>148.75</td>
                      <td style={cellStyle}>1601.15</td>
                      <td style={cellStyle}>2.38</td>
                      <td style={cellStyle}>354.03</td>
                      <td style={cellStyle}>9.00</td>
                      <td style={cellStyle}>1.10</td>
                      <td style={cellStyle}>163.63</td>
                      <td style={cellStyle}>1</td>
                      <td style={cellStyle}>148.75</td>
                      <td style={cellStyle}>SEMI DETACHED PLOT</td>
                    </tr>

                    <tr style={{ fontWeight: "bold", background: "#f5f5f5" }}>
                      {/* <td style={cellStyle}></td> */}
                      <td style={cellStyle}>TOTAL</td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}>8.70</td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}></td>
                      <td style={cellStyle}>23</td>
                      <td style={cellStyle}>5245.82</td>
                      <td style={cellStyle}></td>
                    </tr>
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

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            flexDirection: isMobile ? "column" : "row",
          }}
        >
          {/* RIGHT TABLE */}
          <div
            style={{
              flex: 1,
              border: "1px solid #0b5d3b",
              overflow: "hidden",
            }}
          >
            <div style={titleStyle}>AREA STATEMENT</div>

            <div
              style={{
                overflowX: "auto",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "12px",
                }}
              >
                <tbody>
                  <tr>
                    <td style={cellStyle}>Area Statement</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      Area of Plot (Minimum area of a, b, c to be considered)
                    </td>
                    <td style={cellStyle}>0H : 88R</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      a) As per ownership document (7/12, CTS extract)
                    </td>
                    <td style={cellStyle}>8800.00 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>b) as per measurement sheet</td>
                    <td style={cellStyle}>8800.00 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(c) as per site</td>
                    <td style={cellStyle}>8800.00 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>2. Deductions for</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      (a) Proposed D.P./ D.P. Road widening Area/Service Road /
                      Highway widening
                    </td>
                    <td style={cellStyle}>779.48 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(b) Any D.P. Reservation area</td>
                    <td style={cellStyle}>0.00</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(Total a+b)</td>
                    <td style={cellStyle}>779.48 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>3. Balance area of plot (1-2)</td>
                    <td style={cellStyle}>8020.52 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>4. Amenity Space (if applicable)</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(a) Required -</td>
                    <td style={cellStyle}>802.05 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(b) Adjustment of 2(b), if any -</td>
                    <td style={cellStyle}>0.00</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(c) Balance Proposed -</td>
                    <td style={cellStyle}>802.15 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>5. Net Plot Area (3-4 (c))</td>
                    <td style={cellStyle}>7218.37 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      6. Recreational Open space ( if applicable)
                    </td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(a) Required -</td>
                    <td style={cellStyle}>802.05 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(b) Proposed - OPEN SPACE</td>
                    <td style={cellStyle}>803.68 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>7. Internal Road area</td>
                    <td style={cellStyle}>1143.87 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      8. Service road and Highway widening
                    </td>
                    <td style={cellStyle}>779.48 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>9. Plottable area</td>
                    <td style={cellStyle}>5245.82 SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>
                      10. Pro-rata factor for FSI calculation on layout plots =
                      (5/9)
                    </td>
                    <td style={cellStyle}>1.38</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>11. Area for inclusive housing</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(a) Required -</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>(b) Proposed -</td>
                    <td style={cellStyle}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* LEFT TABLE */}
          <div
            style={{
              flex: 1,
              border: "1px solid #0b5d3b",
              overflow: "hidden",
            }}
          >
            <div style={titleStyle}>AREA STATEMENT OF LAND</div>

            <div
              style={{
                overflowX: "auto",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "12px",
                }}
              >
                <tbody>
                  <tr>
                    <td style={cellStyle}>1</td>
                    <td style={cellStyle}>A.</td>
                    <td style={cellStyle}>
                      TOTAL AREA OF LAND AS PER 7/12 SUR. NO 132 PART
                    </td>
                    <td style={cellStyle}>0 H : 88R</td>
                    <td style={cellStyle}></td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>B.</td>
                    <td style={cellStyle}>
                      AREA AS PER MOUJNI SUR. NO. 132 PART
                    </td>
                    <td style={cellStyle}>8800.00</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>C.</td>
                    <td style={cellStyle}>AREA UNDER ROAD WIDENING</td>
                    <td style={cellStyle}>779.48</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>D.</td>
                    <td style={cellStyle}>AREA UNDER CONSIDERATION</td>
                    <td style={cellStyle}>8020.52</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>2</td>
                    <td colSpan={4} style={{ ...cellStyle, textAlign: "left" }}>
                      DEDUCTION FOR LAYOUT
                    </td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>A.</td>
                    <td style={cellStyle}>OPEN SPACE AS PER UDCPR-2020</td>
                    <td style={cellStyle}>803.68</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>B.</td>
                    <td style={cellStyle}>AREA UNDER P.S.S.</td>
                    <td style={cellStyle}>25.00</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>C.</td>
                    <td style={cellStyle}>AREA UNDER W.W.T.R.</td>
                    <td style={cellStyle}>0.00</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>D.</td>
                    <td style={{ ...cellStyle, textAlign: "left" }}>
                      AMINITY SPACE (AS PER SHASAN NIRNAY NO. :-
                      TPS-1818/CR.236/18(PART-3)/SEC.37(1AA)©
                      <br />
                      &SEC.20(4)/MODIFICATION/UD-13,DATED 16/06/2021)
                    </td>
                    <td style={cellStyle}>802.15</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>E.</td>
                    <td style={cellStyle}>INTERNAL ROAD AND CURVTS</td>
                    <td style={cellStyle}>1143.87</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}></td>
                    <td style={cellStyle}>F.</td>
                    <td style={cellStyle}>TOTAL AREA :- (A+B+C)</td>
                    <td style={cellStyle}>2774.70</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>3</td>
                    <td colSpan={2} style={{ ...cellStyle, textAlign: "left" }}>
                      NET AREA UNDER RESIDETIAL PLOT (1C-2D)
                    </td>
                    <td style={cellStyle}>5245.82</td>
                    <td style={cellStyle}>SQ.M</td>
                  </tr>

                  <tr>
                    <td style={cellStyle}>4</td>
                    <td colSpan={2} style={{ ...cellStyle, textAlign: "left" }}>
                      NET AREA UNDER RESIDETIAL PLOT (1C-2D)
                    </td>
                    <td style={cellStyle}>56466.01</td>
                    <td style={cellStyle}>SQ.FT</td>
                  </tr>
                </tbody>
              </table>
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
