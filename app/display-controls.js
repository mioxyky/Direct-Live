"use client";

import { useEffect, useState } from "react";
import ThemeSwitcher from "./theme-switcher";

export default function DisplayControls({ fullscreen, setFullscreen }) {
  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, [setFullscreen]);

  async function enterFullscreen() {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Keep the focused display available when native fullscreen is unavailable.
    }
    setFullscreen(true);
  }

  return (
    <div className="display-controls">
      <ThemeSwitcher />
      <button className="fullscreen-toggle" type="button" onClick={enterFullscreen}
        aria-label="Passer en plein écran" title="Plein écran">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>
        </svg>
      </button>
    </div>
  );
}
