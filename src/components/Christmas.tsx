import { useEffect, useMemo, useState } from "react";

/**
 * Seasonal silliness: falling snow, fairy lights, a Santa hat on the logo and
 * snow-capped tiles. Switches itself on from 1 December to 6 January.
 * `?xmas=1` forces it on any day, `?xmas=0` turns it off.
 */
export function isFestive(now = new Date()): boolean {
  const override = new URLSearchParams(window.location.search).get("xmas");
  if (override === "1") return true;
  if (override === "0") return false;
  const month = now.getMonth();
  return month === 11 || (month === 0 && now.getDate() <= 6);
}

const SNOW_KEY = "bangers:snow";
const BULB_COLORS = ["#e63946", "#1ed760", "#ffc862", "#3987e5", "#d55181"];

function useFestiveClass(on: boolean) {
  useEffect(() => {
    document.documentElement.classList.toggle("xmas", on);
    return () => document.documentElement.classList.remove("xmas");
  }, [on]);
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        duration: 8 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.4 + Math.random() * 0.6,
      })),
    [],
  );
  return (
    <div className="xmas-snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="xmas-flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function FairyLights() {
  const count = 28;
  return (
    <div className="xmas-lights" aria-hidden="true">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="xmas-wire">
        <path
          d={Array.from({ length: count }, (_, i) => {
            const x0 = (i / count) * 1000;
            const x1 = ((i + 1) / count) * 1000;
            return `${i === 0 ? `M${x0},6` : ""} Q${(x0 + x1) / 2},26 ${x1},6`;
          }).join(" ")}
          fill="none"
          stroke="#2d3b2d"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="xmas-bulb"
          style={
            {
              left: `${((i + 0.5) / count) * 100}%`,
              "--bulb": BULB_COLORS[i % BULB_COLORS.length],
              animationDelay: `${(i % 5) * 0.35}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Santa hat, drawn to sit jauntily over the crown on the logo. */
export function SantaHat() {
  return (
    <svg className="xmas-hat" viewBox="0 0 100 90" aria-hidden="true">
      <path d="M14 70 C 22 30, 48 6, 74 12 C 88 15, 94 34, 92 46 C 84 34, 74 30, 66 34 C 76 46, 80 58, 82 70 Z" fill="#d62828" />
      <path d="M66 34 C 74 30, 84 34, 92 46" fill="none" stroke="#a4161a" strokeWidth="2" />
      <rect x="8" y="64" width="80" height="18" rx="9" fill="#f8f8f8" />
      <circle cx="92" cy="50" r="9" fill="#f8f8f8" />
    </svg>
  );
}

export function useChristmas() {
  const festive = useMemo(() => isFestive(), []);
  useFestiveClass(festive);
  return festive;
}

export default function Christmas() {
  const [snowing, setSnowing] = useState(() => localStorage.getItem(SNOW_KEY) !== "off");

  useEffect(() => {
    localStorage.setItem(SNOW_KEY, snowing ? "on" : "off");
  }, [snowing]);

  return (
    <>
      <FairyLights />
      {snowing && <Snow />}
      <div className="xmas-drift" aria-hidden="true" />
      <button
        className="xmas-toggle"
        onClick={() => setSnowing((s) => !s)}
        title={snowing ? "Stop the snow" : "Let it snow"}
        aria-label={snowing ? "Stop the snow" : "Let it snow"}
      >
        {snowing ? "❄️" : "☃️"}
      </button>
    </>
  );
}
