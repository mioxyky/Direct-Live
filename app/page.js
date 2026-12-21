"use client";

import { useEffect, useState } from "react";
import DisplayControls from "./display-controls";

function RollingDigit({ digit }) {
  const [frame, setFrame] = useState({ digit, previous: null, step: 0 });

  if (frame.digit !== digit) {
    setFrame({
      digit,
      previous: frame.digit === "-" ? null : frame.digit,
      step: frame.step + 1,
    });
  }

  return (
    <span className="rolling-digit" aria-hidden="true">
      {frame.previous !== null && (
        <span className="digit-out" key={"out-" + frame.step}>{frame.previous}</span>
      )}
      <span className={frame.previous === null ? "digit-static" : "digit-in"} key={"in-" + frame.step}>
        {frame.digit}
      </span>
    </span>
  );
}

export default function Home() {
  const [now, setNow] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (event) => {
      if (event.key === "Escape") exitFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  function exitFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setFullscreen(false);
  }
  const time = now
    ? [now.getHours(), now.getMinutes(), now.getSeconds()].map(n => String(n).padStart(2, "0"))
    : ["--", "--", "--"];
  const date = now?.toLocaleDateString("fr-FR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  const zone = now && Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <main className={fullscreen ? "page is-fullscreen" : "page"} onClick={fullscreen ? exitFullscreen : undefined} title={fullscreen ? "Cliquer pour quitter le plein écran" : undefined}>
      <header className="brand">
        <img className="wordmark wordmark-light" src="/logo-light.svg" alt="Direct Live" />
        <img className="wordmark wordmark-dark" src="/logo-dark.svg" alt="Direct Live" />
      </header>
      <DisplayControls fullscreen={fullscreen} setFullscreen={setFullscreen} />
      <section className="clock" aria-label="Horloge locale">
        <div className="digits" role="timer" aria-label={time.join(":")}>
          {time.map((pair, index) => (
            <div className="part" key={index} aria-hidden="true">
              {index > 0 && <span className="separator">:</span>}
              <div className="pair">
                {[...pair].map((digit, i) => <RollingDigit digit={digit} key={i} />)}
              </div>
            </div>
          ))}
        </div>
        <p className="date">{date || "Chargement…"}</p>
        <p className="zone">Heure locale{zone ? " · " + zone.replaceAll("_", " ") : ""}</p>
      </section>
    </main>
  );
}




