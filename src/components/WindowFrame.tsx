"use client";

import { Environment } from "@/lib/scenes";

interface WindowFrameProps {
  environment: Environment;
}

function TrainFrame() {
  return (
    <svg
      viewBox="0 0 800 600"
      className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      preserveAspectRatio="none"
    >
      {/* Outer wall */}
      <rect width="800" height="600" fill="#2a2a2a" />
      {/* Window cutout */}
      <rect
        x="60"
        y="50"
        width="680"
        height="500"
        rx="30"
        ry="30"
        fill="transparent"
      />
      {/* Mask to create frame */}
      <defs>
        <mask id="train-mask">
          <rect width="800" height="600" fill="white" />
          <rect
            x="60"
            y="50"
            width="680"
            height="500"
            rx="30"
            ry="30"
            fill="black"
          />
        </mask>
      </defs>
      {/* Wall with window hole */}
      <rect
        width="800"
        height="600"
        fill="#1a1a1e"
        mask="url(#train-mask)"
      />
      {/* Window border/trim */}
      <rect
        x="55"
        y="45"
        width="690"
        height="510"
        rx="32"
        ry="32"
        fill="none"
        stroke="#555"
        strokeWidth="6"
      />
      <rect
        x="60"
        y="50"
        width="680"
        height="500"
        rx="30"
        ry="30"
        fill="none"
        stroke="#333"
        strokeWidth="3"
      />
      {/* Center divider */}
      <rect x="395" y="50" width="10" height="500" fill="#1a1a1e" />
      <rect x="396" y="50" width="8" height="500" fill="#444" rx="2" />
      {/* Bottom ledge */}
      <rect x="40" y="540" width="720" height="20" rx="4" fill="#222" />
      <rect x="40" y="538" width="720" height="4" fill="#444" />
      {/* Rivets */}
      {[80, 160, 640, 720].map((x) => (
        <circle key={x} cx={x} cy="35" r="4" fill="#444" />
      ))}
      {[80, 160, 640, 720].map((x) => (
        <circle key={`b-${x}`} cx={x} cy="565" r="4" fill="#444" />
      ))}
    </svg>
  );
}

function PlaneFrame() {
  return (
    <svg
      viewBox="0 0 800 600"
      className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      preserveAspectRatio="none"
    >
      {/* Fuselage wall */}
      <rect width="800" height="600" fill="#d4d0c8" />
      <defs>
        <mask id="plane-mask">
          <rect width="800" height="600" fill="white" />
          <ellipse cx="400" cy="280" rx="260" ry="220" fill="black" />
        </mask>
        <linearGradient id="plane-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8e4dc" />
          <stop offset="100%" stopColor="#c8c4bc" />
        </linearGradient>
      </defs>
      {/* Wall with oval window */}
      <rect
        width="800"
        height="600"
        fill="url(#plane-wall)"
        mask="url(#plane-mask)"
      />
      {/* Window frame ring */}
      <ellipse
        cx="400"
        cy="280"
        rx="265"
        ry="225"
        fill="none"
        stroke="#999"
        strokeWidth="8"
      />
      <ellipse
        cx="400"
        cy="280"
        rx="260"
        ry="220"
        fill="none"
        stroke="#bbb"
        strokeWidth="3"
      />
      {/* Inner shadow */}
      <ellipse
        cx="400"
        cy="280"
        rx="255"
        ry="215"
        fill="none"
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="2"
      />
      {/* Shade pull tab */}
      <rect x="385" y="505" width="30" height="8" rx="4" fill="#aaa" />
      {/* Texture dots on wall */}
      {[150, 650, 200, 600, 100, 700].map((x, i) => (
        <circle
          key={i}
          cx={x}
          cy={100 + i * 80}
          r="1"
          fill="rgba(0,0,0,0.05)"
        />
      ))}
    </svg>
  );
}

function CafeFrame() {
  return (
    <svg
      viewBox="0 0 800 600"
      className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      preserveAspectRatio="none"
    >
      {/* Wall */}
      <rect width="800" height="600" fill="#2c1810" />
      <defs>
        <mask id="cafe-mask">
          <rect width="800" height="600" fill="white" />
          {/* Large window pane */}
          <rect x="50" y="40" width="700" height="440" fill="black" />
        </mask>
        <linearGradient id="cafe-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d2517" />
          <stop offset="100%" stopColor="#2c1810" />
        </linearGradient>
      </defs>
      {/* Wall with cutout */}
      <rect
        width="800"
        height="600"
        fill="url(#cafe-wall)"
        mask="url(#cafe-mask)"
      />
      {/* Window frame wood trim */}
      <rect
        x="44"
        y="34"
        width="712"
        height="452"
        fill="none"
        stroke="#5a3a28"
        strokeWidth="12"
      />
      <rect
        x="50"
        y="40"
        width="700"
        height="440"
        fill="none"
        stroke="#4a2a18"
        strokeWidth="4"
      />
      {/* Mullions (cross bars) */}
      <rect x="265" y="40" width="8" height="440" fill="#4a2a18" />
      <rect x="527" y="40" width="8" height="440" fill="#4a2a18" />
      <rect x="50" y="250" width="700" height="6" fill="#4a2a18" />
      {/* Window sill */}
      <rect x="30" y="478" width="740" height="22" rx="2" fill="#5a3a28" />
      <rect x="30" y="476" width="740" height="4" fill="#6a4a38" />
      {/* Bottom wall / counter */}
      <rect x="0" y="500" width="800" height="100" fill="#2c1810" />
      {/* Counter surface */}
      <rect x="0" y="500" width="800" height="8" fill="#5a3a28" />
      <rect x="0" y="498" width="800" height="4" fill="#6a4a38" />
      {/* Coffee cup on counter */}
      <ellipse cx="680" cy="560" rx="25" ry="8" fill="#1a0f08" />
      <rect x="658" y="530" width="44" height="30" rx="4" fill="#f5f0e8" />
      <ellipse cx="680" cy="530" rx="22" ry="7" fill="#e8e0d0" />
      <ellipse cx="680" cy="530" rx="17" ry="5" fill="#4a2a18" />
      {/* Cup handle */}
      <path
        d="M 702 538 Q 718 545 702 555"
        fill="none"
        stroke="#f5f0e8"
        strokeWidth="3"
      />
    </svg>
  );
}

export default function WindowFrame({ environment }: WindowFrameProps) {
  switch (environment) {
    case "train":
      return <TrainFrame />;
    case "plane":
      return <PlaneFrame />;
    case "cafe":
      return <CafeFrame />;
  }
}
