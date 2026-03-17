"use client";

import { Environment } from "@/lib/scenes";

interface PlaceholderVideoProps {
  environment: Environment;
  routeName: string;
}

const gradients: Record<Environment, string> = {
  train:
    "from-emerald-900 via-green-800 to-emerald-950",
  plane:
    "from-sky-600 via-blue-400 to-indigo-300",
  cafe:
    "from-amber-900 via-orange-800 to-yellow-900",
};

const animations: Record<Environment, string> = {
  train: "animate-train-scroll",
  plane: "animate-cloud-drift",
  cafe: "animate-cafe-ambient",
};

export default function PlaceholderVideo({
  environment,
  routeName,
}: PlaceholderVideoProps) {
  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${gradients[environment]} transition-all duration-1000`}
    >
      {/* Animated elements based on environment */}
      {environment === "train" && <TrainScene />}
      {environment === "plane" && <PlaneScene />}
      {environment === "cafe" && <CafeScene />}

      {/* Route label */}
      <div className="absolute bottom-4 right-4 z-20 text-white/30 text-xs font-mono">
        {routeName}
      </div>
    </div>
  );
}

function TrainScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Scrolling landscape */}
      <div className="absolute inset-0 animate-[scroll_20s_linear_infinite]">
        {/* Mountains */}
        <svg
          className="absolute bottom-0 w-[200%] h-3/4 opacity-30"
          viewBox="0 0 1600 400"
          preserveAspectRatio="none"
        >
          <polygon points="0,400 200,100 400,300 600,50 800,250 1000,80 1200,200 1400,120 1600,400" fill="#1a3a2a" />
          <polygon points="0,400 150,200 350,350 500,150 700,300 900,180 1100,320 1300,200 1600,400" fill="#0d2618" />
        </svg>
      </div>
      {/* Trees passing by */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute bottom-0 animate-[slideRight_8s_linear_infinite]"
          style={{
            left: `${i * 13}%`,
            animationDelay: `${i * -1}s`,
          }}
        >
          <div className="w-2 h-16 bg-emerald-950/60 mx-auto" />
          <div className="w-12 h-20 bg-emerald-800/40 rounded-full -mt-8 -ml-5" />
        </div>
      ))}
      {/* Power lines */}
      <div className="absolute top-[20%] w-full h-px bg-white/10" />
      <div className="absolute top-[22%] w-full h-px bg-white/5" />

      <style jsx>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes slideRight {
          from { transform: translateX(100vw); }
          to { transform: translateX(-100px); }
        }
      `}</style>
    </div>
  );
}

function PlaneScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky gradient already set by parent */}
      {/* Moving clouds */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-[cloudDrift_30s_linear_infinite] opacity-60"
          style={{
            top: `${10 + i * 15}%`,
            animationDelay: `${i * -5}s`,
            animationDuration: `${20 + i * 5}s`,
          }}
        >
          <div
            className="bg-white/30 rounded-full blur-sm"
            style={{
              width: `${80 + i * 30}px`,
              height: `${30 + i * 10}px`,
            }}
          />
        </div>
      ))}
      {/* Sun glow */}
      <div className="absolute top-[10%] right-[15%] w-32 h-32 bg-yellow-200/20 rounded-full blur-2xl" />
      {/* Wing tip (bottom right) */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/4">
        <svg viewBox="0 0 300 150" className="w-full h-full opacity-20">
          <polygon points="300,150 100,150 300,50" fill="#888" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes cloudDrift {
          from { transform: translateX(100vw); }
          to { transform: translateX(-200px); }
        }
      `}</style>
    </div>
  );
}

function CafeScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Street scene */}
      {/* Buildings in background */}
      <div className="absolute bottom-0 w-full h-3/4 flex items-end">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex-1 bg-amber-950/40 mx-0.5 relative"
            style={{ height: `${50 + Math.random() * 40}%` }}
          >
            {/* Windows on buildings */}
            {[...Array(3)].map((_, j) => (
              <div
                key={j}
                className="absolute w-3 h-4 bg-yellow-300/30 rounded-sm animate-pulse"
                style={{
                  left: `${20 + j * 30}%`,
                  top: `${15 + j * 25}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
      {/* Street level */}
      <div className="absolute bottom-0 w-full h-8 bg-stone-800/60" />
      {/* Occasional pedestrian silhouette */}
      <div className="absolute bottom-2 animate-[walkBy_15s_linear_infinite]">
        <div className="w-4 h-10 bg-black/30 rounded-full" />
      </div>
      {/* Rain effect */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-px bg-white/10 animate-[rain_1s_linear_infinite]"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${10 + Math.random() * 20}px`,
            animationDelay: `${Math.random()}s`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes walkBy {
          from { transform: translateX(100vw); }
          to { transform: translateX(-50px); }
        }
        @keyframes rain {
          from { transform: translateY(-20px); opacity: 0; }
          50% { opacity: 1; }
          to { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
