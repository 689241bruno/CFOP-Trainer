import { useEffect, useRef } from "react";
import { TwistyPlayer } from "cubing/twisty";
import type { Category } from "../types/cube";

interface CubeDiagramProps {
  notation: string;
  category: Category;
  size?: number;
  className?: string;
}

export function CubeDiagram({
  notation,
  category,
  size = 140,
  className = "",
}: CubeDiagramProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const player = new TwistyPlayer({
      puzzle: "3x3x3",
      alg: notation,
      experimentalStickering: "full",

      background: "none",
      viewerLink: "none",
      hintFacelets: "none",
    });

    player.style.width = `${size}px`;
    player.style.height = `${size}px`;
    player.style.display = "block";

    container.appendChild(player);

    return () => {
      container.innerHTML = "";
    };
  }, [notation, category, size]);

  return (
    <div
      ref={containerRef}
      style={{
        width: `${size}px`,
        height: `${size + 95}px`,
      }}
      className={`brightness-90 saturate-65 ${className}`}
    />
  );
}
