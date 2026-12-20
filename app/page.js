"use client";

import { useEffect, useState } from "react";
import ThemeSwitcher from "./theme-switcher";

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

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  }, []);

  const time = now
    ? [now.getHours(), now.getMinutes(), now.getSeconds()].map(n => String(n).padStart(2, "0"))
    : ["--", "--", "--"];
  const date = now?.toLocaleDateString("fr-FR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  const zone = now && Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <main className="page">
      <header className="brand">
        <img src="/logo.svg?v=2" alt="" width="42" height="42" />
        <span>Direct Live</span>
      </header>
      <ThemeSwitcher />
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


