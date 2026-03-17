"use client";

import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  src: string;
  isTransitioning: boolean;
  onReady: () => void;
}

export default function VideoPlayer({
  src,
  isTransitioning,
  onReady,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setLoaded(false);
    video.src = src;
    video.load();

    const handleCanPlay = () => {
      // Randomize start time
      if (video.duration && video.duration > 10) {
        video.currentTime = Math.random() * (video.duration - 5);
      }
      setLoaded(true);
      onReady();
      video.play().catch(() => {
        // Autoplay may be blocked; user interaction will start it
      });
    };

    video.addEventListener("canplaythrough", handleCanPlay, { once: true });
    return () => {
      video.removeEventListener("canplaythrough", handleCanPlay);
    };
  }, [src, onReady]);

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        loaded && !isTransitioning ? "opacity-100" : "opacity-0"
      }`}
      autoPlay
      muted
      loop
      playsInline
    />
  );
}
