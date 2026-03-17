"use client";

import { useEffect, useRef } from "react";

interface AmbientAudioProps {
  src: string;
  volume: number;
  isPlaying: boolean;
}

export default function AmbientAudio({
  src,
  volume,
  isPlaying,
}: AmbientAudioProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const prevSrcRef = useRef(src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (prevSrcRef.current !== src) {
      // Fade out, switch, fade in
      const fadeOut = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume = Math.max(0, audio.volume - 0.05);
        } else {
          clearInterval(fadeOut);
          audio.src = src;
          audio.volume = 0;
          audio.load();
          if (isPlaying) {
            audio.play().catch(() => {});
          }
          // Fade in
          const fadeIn = setInterval(() => {
            if (audio.volume < volume - 0.05) {
              audio.volume = Math.min(1, audio.volume + 0.05);
            } else {
              audio.volume = volume;
              clearInterval(fadeIn);
            }
          }, 50);
        }
      }, 50);
      prevSrcRef.current = src;
      return () => {};
    }

    audio.volume = volume;
  }, [src, volume, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  return <audio ref={audioRef} src={src} loop preload="auto" />;
}
