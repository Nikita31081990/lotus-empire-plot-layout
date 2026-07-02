import { useContext } from "react";
import plotsData from "../data/plotsData";
import { PlotContext } from "../context/PlotContext";

export default function PlotOverlay({
  showColors = true,
  clickable = true,
  showOnlySold = false,
}) {
  const { selectedPlot, setSelectedPlot } = useContext(PlotContext);

  return (
    <svg
      viewBox="0 0 6144 6144"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    >
      {plotsData.map((plot) => (
        <polygon
          key={plot.id}
          points={plot.points.map((p) => p.join(",")).join(" ")}
          onClick={() => {
            if (clickable) {
              setSelectedPlot(plot);
            }
          }}
          style={{
            cursor: clickable ? "pointer" : "default",

            fill: showOnlySold
              ? plot.status === "Sold"
                ? "rgba(255,0,0,0.45)"
                : "transparent"
              : showColors
                ? selectedPlot?.id === plot.id
                  ? "rgba(0,140,255,0.6)"
                  : plot.status === "Available"
                    ? "rgba(0,255,0,0.35)"
                    : plot.status === "Sold"
                      ? "rgba(255,0,0,0.35)"
                      : "transparent"
                : "transparent",

            stroke: "none",
            strokeWidth: 0,
          }}
        />
      ))}
    </svg>
  );
}
