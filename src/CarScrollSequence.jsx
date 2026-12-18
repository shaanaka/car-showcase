import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 20;
const getFrameSrc = (index) =>
  `/frames/frame_${String(index).padStart(4, "0")}.webp`;

export default function CarScrollSequence({ containerRef }) {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    const images = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      images.push(img);

      if (i === 1) {
        img.onload = () => {
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          context.drawImage(img, 0, 0);
        };
      }
    }

    const handleScroll = () => {
      const container = containerRef?.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalTravel = rect.height - window.innerHeight;

      // Keep car stage visible while showcase is in or approaching the viewport
      const pastBottom = rect.bottom <= 80;
      const beforeTop = rect.top >= window.innerHeight;
      setIsVisible(!pastBottom && !beforeTop);

      if (totalTravel <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalTravel);
      const progress = scrolled / totalTravel;

      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress * FRAME_COUNT)
      );

      const img = images[frameIndex];
      if (img && img.complete && img.naturalWidth > 0) {
        requestAnimationFrame(() => {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(img, 0, 0);
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [containerRef]);

  return (
    <div
      style={{
        position: "fixed",
        top: "68px",
        left: 0,
        width: "40vw",
        height: "calc(100vh - 68px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? "auto" : "none",
        transition: "opacity 0.2s ease",
        zIndex: 10,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}