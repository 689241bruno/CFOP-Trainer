import { useEffect, useRef } from "react";
import { Alg } from "cubing/alg";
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
  size = 165,
  className = "",
}: CubeDiagramProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.replaceChildren();

    const cleanAlg = notation.trim();

    let setupAlg = "";
    try {
      const inverseAlg = new Alg(cleanAlg).invert();
      setupAlg = new Alg("x2").concat(inverseAlg).toString();
    } catch {
      setupAlg = "";
    }

    const player = new TwistyPlayer({
      puzzle: "3x3x3",
      alg: cleanAlg,
      experimentalSetupAlg: setupAlg,
      visualization: "3D",
      experimentalStickering: "full",
      hintFacelets: "none",
      backView: "none",
      background: "none",
      viewerLink: "none",
    });

    player.style.width = "100%";
    player.style.height = "100%";
    player.style.display = "block";

    container.appendChild(player);

    return () => {
      container.replaceChildren();
    };
  }, [notation, category]);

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
