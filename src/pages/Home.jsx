// src/pages/Home.jsx

import { useState } from "react";

import layoutMap from "../assets/final.webp";

import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

import TopLogos from "../components/TopNavbar";
import ZoomControls from "../components/ZoomControls";
import PlotOverlay from "../components/PlotOverlay";
import Plot3D from "../components/Plot3D";
import PlotCard from "../components/PlotCard";

import GalleryModal from "../components/GalleryModal";
import InfoModal from "../components/InfoModal";
import LocateModal from "../components/LocateModal";
import ShareModal from "../components/ShareModal";

import { PlotContext } from "../context/PlotContext";
import WhatsAppButton from "../components/WhatsAppButton";
import LegendCard from "../components/LegendCard";
import ContactModal from "../components/contactModel";
import StatusModal from "../components/StatusModal";
import WelcomePopup from "../components/WelcomePopup";

export default function Home() {
  const [showGallery, setShowGallery] = useState(false);

  const [showInfo, setShowInfo] = useState(false);

  const [showLocate, setShowLocate] = useState(false);

  const [showShare, setShowShare] = useState(false);

  const [showContact, setShowContact] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [showStatus, setShowStatus] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const [is3D, setIs3D] = useState(false);
  const isMobile = window.innerWidth <= 768;

  return (
    <PlotContext.Provider value={{ selectedPlot, setSelectedPlot }}>
      <div className="w-screen h-screen bg-black overflow-hidden relative">
        <TopLogos />
        <LegendCard />

        {showWelcome && <WelcomePopup onClose={() => setShowWelcome(false)} />}
        {/* <WhatsAppButton /> */}

        {showGallery && <GalleryModal onClose={() => setShowGallery(false)} />}

        {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}

        {showLocate && <LocateModal onClose={() => setShowLocate(false)} />}

        {showShare && <ShareModal onClose={() => setShowShare(false)} />}
        {showContact && <ContactModal onClose={() => setShowContact(false)} />}
        {showStatus && <StatusModal onClose={() => setShowStatus(false)} />}

        {is3D ? (
          <>
            <ZoomControls
              onShareClick={() => setShowShare(true)}
              onGalleryClick={() => setShowGallery(true)}
              onInfoClick={() => setShowInfo(true)}
              onLocateClick={() => setShowLocate(true)}
              on3DToggle={() => setIs3D(false)}
              onContactClick={() => setShowContact(true)}
              onStatusClick={() => setShowStatus(true)}
              is3D={is3D}
              onHomeClick={() => {
                window.location.reload();
              }}
            />

            <Plot3D />
          </>
        ) : (
          <TransformWrapper
            initialScale={0.9}
            minScale={0.9}
            maxScale={7}
            centerOnInit={true}
            limitToBounds={true}
            centerZoomedOut={true}
            smooth={true}
          >
            {({ setTransform, resetTransform }) => (
              <>
                <ZoomControls
                  onShareClick={() => setShowShare(true)}
                  onGalleryClick={() => setShowGallery(true)}
                  onInfoClick={() => setShowInfo(true)}
                  onLocateClick={() => setShowLocate(true)}
                  on3DToggle={() => setIs3D(true)}
                  onContactClick={() => setShowContact(true)}
                  onStatusClick={() => setShowStatus(true)}
                  is3D={is3D}
                  onHomeClick={() => {
                    resetTransform();
                    setSelectedPlot(null);
                  }}
                  onSearchPlot={(plot) => {
                    setSelectedPlot(plot);

                    const scale = 1.05;

                    const plotCenterX = plot.x + plot.width / 2;
                    const plotCenterY = plot.y + plot.height / 2;

                    const viewportCenterX = window.innerWidth / 2;
                    const viewportCenterY = window.innerHeight / 2;

                    const positionX = viewportCenterX - plotCenterX * scale;

                    const positionY = viewportCenterY - plotCenterY * scale;

                    setTransform(positionX, positionY, scale, 800);
                  }}
                />

                <TransformComponent
                  wrapperStyle={{
                    width: "100vw",
                    height: "100vh",
                  }}
                >
                  <div
                    style={{
                      width: "100vw",
                      height: "100vh",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                      }}
                    >
                      <img
                        src={layoutMap}
                        alt="layout"
                        draggable={false}
                        style={{
                          width: isMobile ? "105vw" : "auto",
                          height: isMobile ? "auto" : "100vh",
                          maxWidth: "none",
                          maxHeight: "100vh",
                          objectFit: "contain",
                          userSelect: "none",
                          pointerEvents: "none",
                        }}
                      />

                      <PlotOverlay
                        showColors={false}
                        showOnlySold={true}
                        clickable={true}
                      />
                    </div>
                  </div>
                </TransformComponent>

                {/* FLOATING WHITE CARD */}
                {selectedPlot && (
                  <PlotCard
                    plot={selectedPlot}
                    onClose={() => setSelectedPlot(null)}
                  />
                )}
              </>
            )}
          </TransformWrapper>
        )}
      </div>
    </PlotContext.Provider>
  );
}
