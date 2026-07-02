// src/context/PlotContext.jsx

import { createContext, useState } from "react";

export const PlotContext = createContext();

export default function PlotProvider({ children }) {
  const [selectedPlot, setSelectedPlot] = useState(null);

  return (
    <PlotContext.Provider
      value={{
        selectedPlot,
        setSelectedPlot,
      }}
    >
      {children}
    </PlotContext.Provider>
  );
}
