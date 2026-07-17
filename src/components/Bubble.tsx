import React, { useEffect, useState } from "react";

interface BubbleProps {
  id: string;
  x: number;
  y: number;
  size: number;
  isPopped: boolean;
  /** pop this bubble (from a click, a tap, or a drag passing over it) */
  onPop: (id: string) => void;
  /** pointer entered this bubble — grid decides whether a drag should pop it */
  onEnter: (id: string) => void;
}

const Bubble: React.FC<BubbleProps> = ({
  id,
  x,
  y,
  size,
  isPopped,
  onPop,
  onEnter,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);

  const doPop = () => {
    if (isPopped || isAnimating) return;
    setIsAnimating(true);
    onPop(id);

    const newParticles = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 100,
      y: (Math.random() - 0.5) * 100,
    }));
    setParticles(newParticles);
    window.setTimeout(() => setParticles([]), 500);
  };

  useEffect(() => {
    if (!isPopped) setIsAnimating(false);
  }, [isPopped]);

  const bubbleStyle: React.CSSProperties = {
    position: "absolute",
    left: x - size / 2,
    top: y - size / 2,
    width: size,
    height: size,
    borderRadius: "50%",
    cursor: isPopped ? "default" : "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    transform: isAnimating ? "scale(1.3)" : isPopped ? "scale(0)" : "scale(1)",
    opacity: isPopped ? 0 : 1,
    touchAction: "none",
  };

  if (isPopped && !isAnimating) return null;

  return (
    <>
      <div
        style={bubbleStyle}
        onPointerDown={(e) => {
          e.preventDefault();
          doPop();
        }}
        onPointerEnter={() => onEnter(id)}
        role="button"
        aria-label="Bubble"
        className={`bubble-gradient shadow-lg hover:shadow-xl ${
          !isPopped ? "hover:scale-110" : ""
        } ${isAnimating ? "animate-pulse" : ""}`}
      >
        <div
          className="absolute top-1 left-1 bg-white/60 rounded-full"
          style={{ width: size * 0.15, height: size * 0.15 }}
        />
        <div className="absolute inset-2 bg-gradient-to-br from-white/30 to-transparent rounded-full" />
      </div>

      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full pointer-events-none animate-ping"
          style={{
            left: x + particle.x,
            top: y + particle.y,
            backgroundColor: "var(--particle)",
            animationDuration: "0.5s",
          }}
        />
      ))}
    </>
  );
};

export default Bubble;
