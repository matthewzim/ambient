"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { scenes, Environment, Route, getScene } from "@/lib/scenes";
import WindowFrame from "@/components/WindowFrame";
import VideoPlayer from "@/components/VideoPlayer";
import PlaceholderVideo from "@/components/PlaceholderVideo";
import AmbientAudio from "@/components/AmbientAudio";
import Controls from "@/components/Controls";

export default function Home() {
  const [environment, setEnvironment] = useState<Environment>("train");
  const [routeId, setRouteId] = useState<string>(scenes[0].routes[0].id);
  const [volume, setVolume] = useState(0.5);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasVideo, setHasVideo] = useState(false);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentScene = getScene(environment);
  const currentRoute =
    currentScene.routes.find((r) => r.id === routeId) || currentScene.routes[0];

  // Check if video file exists
  useEffect(() => {
    const video = document.createElement("video");
    video.src = currentRoute.video;
    video.onloadeddata = () => setHasVideo(true);
    video.onerror = () => setHasVideo(false);

    return () => {
      video.onloadeddata = null;
      video.onerror = null;
    };
  }, [currentRoute.video]);

  // Auto-hide controls
  useEffect(() => {
    const resetTimer = () => {
      setShowControls(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => setShowControls(false), 4000);
    };

    resetTimer();
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("touchstart", resetTimer);

    return () => {
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handleEnvironmentChange = useCallback(
    (env: Environment) => {
      if (env === environment) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setEnvironment(env);
        const scene = getScene(env);
        setRouteId(scene.routes[0].id);
        setHasVideo(false);
        setTimeout(() => setIsTransitioning(false), 100);
      }, 500);
    },
    [environment]
  );

  const handleRouteChange = useCallback(
    (newRouteId: string) => {
      if (newRouteId === routeId) return;
      setIsTransitioning(true);
      setHasVideo(false);
      setTimeout(() => {
        setRouteId(newRouteId);
        setTimeout(() => setIsTransitioning(false), 100);
      }, 500);
    },
    [routeId]
  );

  const handleVideoReady = useCallback(() => {
    setIsTransitioning(false);
  }, []);

  const handleAudioToggle = useCallback(() => {
    setAudioPlaying((prev) => !prev);
  }, []);

  // Start audio on first interaction
  useEffect(() => {
    const startAudio = () => {
      setAudioPlaying(true);
      window.removeEventListener("click", startAudio);
      window.removeEventListener("keydown", startAudio);
    };
    window.addEventListener("click", startAudio);
    window.addEventListener("keydown", startAudio);
    return () => {
      window.removeEventListener("click", startAudio);
      window.removeEventListener("keydown", startAudio);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black cursor-default">
      {/* Video / Placeholder background */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {hasVideo ? (
          <VideoPlayer
            src={currentRoute.video}
            isTransitioning={isTransitioning}
            onReady={handleVideoReady}
          />
        ) : (
          <PlaceholderVideo
            environment={environment}
            routeName={currentRoute.name}
          />
        )}
      </div>

      {/* Window frame overlay */}
      <div className="absolute inset-0">
        <WindowFrame environment={environment} />
      </div>

      {/* Ambient audio */}
      <AmbientAudio
        src={currentScene.audio}
        volume={volume}
        isPlaying={audioPlaying}
      />

      {/* Controls overlay */}
      <div
        className={`transition-opacity duration-500 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <Controls
          scenes={scenes}
          currentEnvironment={environment}
          currentRoute={currentRoute}
          volume={volume}
          audioPlaying={audioPlaying}
          onEnvironmentChange={handleEnvironmentChange}
          onRouteChange={handleRouteChange}
          onVolumeChange={setVolume}
          onAudioToggle={handleAudioToggle}
        />
      </div>

      {/* Initial splash / title */}
      <div className="absolute top-6 left-0 right-0 z-30 text-center pointer-events-none">
        <h1
          className={`text-lg font-light tracking-[0.3em] text-white/40 uppercase transition-opacity duration-1000 ${
            showControls ? "opacity-100" : "opacity-0"
          }`}
        >
          WindowWork
        </h1>
      </div>
    </div>
  );
}
