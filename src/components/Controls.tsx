"use client";

import { Environment, Scene, Route } from "@/lib/scenes";

interface ControlsProps {
  scenes: Scene[];
  currentEnvironment: Environment;
  currentRoute: Route;
  volume: number;
  audioPlaying: boolean;
  onEnvironmentChange: (env: Environment) => void;
  onRouteChange: (routeId: string) => void;
  onVolumeChange: (vol: number) => void;
  onAudioToggle: () => void;
}

export default function Controls({
  scenes,
  currentEnvironment,
  currentRoute,
  volume,
  audioPlaying,
  onEnvironmentChange,
  onRouteChange,
  onVolumeChange,
  onAudioToggle,
}: ControlsProps) {
  const currentScene = scenes.find((s) => s.id === currentEnvironment)!;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-30">
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

      <div className="relative px-6 pb-6 pt-16">
        <div className="max-w-4xl mx-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {/* Left: Environment tabs + route */}
          <div className="flex flex-col gap-3">
            {/* Environment tabs */}
            <div className="flex gap-2">
              {scenes.map((scene) => (
                <button
                  key={scene.id}
                  onClick={() => onEnvironmentChange(scene.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    currentEnvironment === scene.id
                      ? "bg-white/20 text-white backdrop-blur-sm shadow-lg"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
                  }`}
                >
                  <span className="mr-1.5">{scene.icon}</span>
                  {scene.label}
                </button>
              ))}
            </div>

            {/* Route selector */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-white/50 uppercase tracking-wider">
                Route
              </label>
              <select
                value={currentRoute.id}
                onChange={(e) => onRouteChange(e.target.value)}
                className="bg-white/10 text-white text-sm rounded-lg px-3 py-1.5 border border-white/10 backdrop-blur-sm outline-none focus:border-white/30 transition-colors cursor-pointer appearance-none pr-8"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23ffffff80' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
                  backgroundPosition: "right 0.5rem center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "1.25em 1.25em",
                }}
              >
                {currentScene.routes.map((route) => (
                  <option
                    key={route.id}
                    value={route.id}
                    className="bg-zinc-900"
                  >
                    {route.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right: Audio controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={onAudioToggle}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/80 hover:text-white"
              title={audioPlaying ? "Mute" : "Unmute"}
            >
              {audioPlaying ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-24 accent-white"
              title={`Volume: ${Math.round(volume * 100)}%`}
            />
          </div>
        </div>

        {/* Branding */}
        <div className="mt-4 text-center">
          <span className="text-xs text-white/30 tracking-widest uppercase">
            WindowWork
          </span>
        </div>
      </div>
    </div>
  );
}
