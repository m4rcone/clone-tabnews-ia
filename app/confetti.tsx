"use client";

import { useEffect, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";

// Carregado sob demanda: tira o react-confetti do bundle crítico da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONFETTI_STYLE: CSSProperties = {
  position: "fixed",
  inset: 0,
  pointerEvents: "none",
};

export default function Confetti() {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Com reduced motion, não registra nada: `size` fica null e nada é renderizado.
    if (done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, [done]);

  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      style={CONFETTI_STYLE}
      // Remove o canvas e o listener de resize quando a animação termina.
      onConfettiComplete={() => setDone(true)}
    />
  );
}
