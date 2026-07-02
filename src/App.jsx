// src/App.jsx

import Home from "./pages/Home";

import PlotProvider from "./context/PlotContext";

export default function App() {
  return (
    <PlotProvider>
      <Home />
    </PlotProvider>
  );
}
