import React, { useCallback, useEffect, useRef, useState } from "react";
import Bubble from "./Bubble";

interface BubbleGridProps {
  onBubblePop: () => void;
}

interface BubbleData {
  id: string;
  x: number;
  y: number;
  size: number;
  isPopped: boolean;
  regenerateTime?: number;
}

const SPACING = 55;
const BUBBLE_SIZE = 45;

const BubbleGrid: React.FC<BubbleGridProps> = ({ onBubblePop }) => {
  const [bubbles, setBubbles] = useState<BubbleData[]>([]);
  const [gridDimensions, setGridDimensions] = useState({ rows: 0, cols: 0 });
  const isPressed = useRef(false);

  // Generate the bubble grid to fit the current viewport.
  const generateBubbles = useCallback(() => {
    const containerWidth = Math.min(window.innerWidth - 32, 800);
    const containerHeight = Math.min(window.innerHeight - 320, 620);

    const cols = Math.max(4, Math.floor(containerWidth / SPACING));
    const rows = Math.max(4, Math.floor(containerHeight / SPACING));

    setGridDimensions({ rows, cols });

    const newBubbles: BubbleData[] = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * SPACING + SPACING / 2;
        const y = row * SPACING + SPACING / 2;
        const sizeVariation = Math.random() * 8 - 4; // ±4px
        newBubbles.push({
          id: `bubble-${row}-${col}`,
          x,
          y,
          size: BUBBLE_SIZE + sizeVariation,
          isPopped: false,
        });
      }
    }
    setBubbles(newBubbles);
  }, []);

  useEffect(() => {
    generateBubbles();
    // Debounce resize so a drag-resize doesn't thrash the grid.
    let t: number | undefined;
    const handleResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(generateBubbles, 150);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", handleResize);
    };
  }, [generateBubbles]);

  // Bubbles regrow after their timer elapses.
  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles((prev) =>
        prev.map((bubble) =>
          bubble.isPopped &&
          bubble.regenerateTime &&
          Date.now() >= bubble.regenerateTime
            ? { ...bubble, isPopped: false, regenerateTime: undefined }
            : bubble,
        ),
      );
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const popBubble = useCallback(
    (bubbleId: string) => {
      setBubbles((prev) =>
        prev.map((bubble) => {
          if (bubble.id === bubbleId && !bubble.isPopped) {
            onBubblePop();
            return {
              ...bubble,
              isPopped: true,
              regenerateTime: Date.now() + 2000 + Math.random() * 3000, // 2–5s
            };
          }
          return bubble;
        }),
      );
    },
    [onBubblePop],
  );

  // Drag-to-pop: once the pointer is down, entering a bubble pops it too.
  const handleEnter = useCallback(
    (bubbleId: string) => {
      if (isPressed.current) popBubble(bubbleId);
    },
    [popBubble],
  );

  useEffect(() => {
    const up = () => (isPressed.current = false);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const containerWidth = gridDimensions.cols * SPACING;
  const containerHeight = gridDimensions.rows * SPACING;

  return (
    <div className="flex justify-center">
      <div
        onPointerDown={() => (isPressed.current = true)}
        className="relative rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/40"
        style={{
          width: containerWidth + 48,
          height: containerHeight + 48,
          maxWidth: "100%",
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--bubble-c1) 20%, transparent), color-mix(in srgb, var(--bubble-c3) 20%, transparent))",
        }}
      >
        <div className="absolute inset-4 sm:inset-6 overflow-hidden">
          {bubbles.map((bubble) => (
            <Bubble
              key={bubble.id}
              id={bubble.id}
              x={bubble.x}
              y={bubble.y}
              size={bubble.size}
              isPopped={bubble.isPopped}
              onPop={popBubble}
              onEnter={handleEnter}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BubbleGrid;
