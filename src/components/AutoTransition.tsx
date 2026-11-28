"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import AutoRickshaw from "./art/AutoRickshaw";
import { useFestiveGreeting } from "./Festive";
import { introDone } from "@/lib/mascot";

const INTRO_MS = 5000;
const HOP_MS = 1500;
const REDUCED_MS = 400;
const SEEN_KEY = "chennai-intro-seen";
const PUFFS = 9;

type Run = { id: number; ms: number; intro: boolean };

function seenIntro() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}
function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}
function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Auto-rickshaw page transition: jitters (engine starting), shoots off right,
 * leaves a smoke trail that dissolves to reveal the page.
 * Timeline as a share of the run: jitter 0–52%, drive 52–84%, reveal 78–100%.
 */
export default function AutoTransition() {
  const pathname = usePathname();
  const greeting = useFestiveGreeting();
  // Server + first client render: overlay already up, so the page never flashes before the intro.
  const [run, setRun] = useState<Run | null>({ id: 0, ms: INTRO_MS, intro: true });
  const [prevPath, setPrevPath] = useState(pathname);

  // Route change → quick drive-by (derived during render, no effect cascade)
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setRun({ id: (run?.id ?? 0) + 1, ms: reducedMotion() ? REDUCED_MS : HOP_MS, intro: false });
  }

  // First mount: returning visitors (this session) or reduced motion get the short version
  const introSeen = useRef<boolean | null>(null);
  useEffect(() => {
    // Read once per mount (StrictMode re-runs effects; the ref survives that)
    if (introSeen.current === null) {
      introSeen.current = seenIntro();
      markIntroSeen();
    }
    if (!introSeen.current && !reducedMotion()) return;
    const raf = requestAnimationFrame(() =>
      setRun((r) => (r && r.id === 0 ? { id: 1, ms: reducedMotion() ? REDUCED_MS : HOP_MS, intro: false } : r)),
    );
    return () => cancelAnimationFrame(raf);
  }, []);

  // Remove the overlay when the run ends
  useEffect(() => {
    if (!run) return;
    const t = window.setTimeout(() => {
      setRun(null);
      introDone(); // pick Anna or Akka (once per page load)
    }, run.ms);
    return () => window.clearTimeout(t);
  }, [run]);

  if (!run) return null;

  const d = run.ms;
  const vars = {
    "--d": `${d}ms`,
    "--drive-at": `${d * 0.52}ms`,
    "--drive-len": `${d * 0.32}ms`,
    "--reveal-at": `${d * 0.78}ms`,
    "--reveal-len": `${d * 0.22}ms`,
  } as CSSProperties;

  return (
    <div key={run.id} className="auto-transition" style={vars} aria-hidden="true">
      <div className="auto-transition-bg" />

      {run.intro && (
        <div className="auto-transition-title">
          <span className="font-script text-brick text-3xl md:text-4xl">{greeting ?? "vanakkam"}</span>
          <span className="font-display text-ink text-6xl md:text-8xl font-extrabold tracking-[0.08em] leading-none misprint">
            CHENNAI
          </span>
          <span className="font-display text-mayil text-sm md:text-base tracking-[0.3em] mt-2">
            13.0827° N · 80.2707° E
          </span>
        </div>
      )}

      <div className="auto-transition-trail">
        {Array.from({ length: PUFFS * 2 }, (_, k) => {
          const i = Math.floor(k / 2);
          const upper = k % 2 === 0;
          const size = 62 + ((k * 7) % 5) * 12;
          return (
            <span
              key={k}
              className="puff auto-puff-trail"
              style={
                {
                  left: `${36 + i * 6.8 + (upper ? 0 : 2.5)}%`,
                  "--i": i,
                  width: `${size}px`,
                  height: `${size}px`,
                  marginTop: `${upper ? -18 - (i % 3) * 6 : 22 + (i % 2) * 8}px`,
                } as CSSProperties
              }
            />
          );
        })}
      </div>

      <div className="auto-transition-vehicle">
        <div className="auto-drive">
          <div className="auto-jitter relative">
            <span className="puff auto-puff-exhaust" />
            <span className="puff auto-puff-exhaust" style={{ animationDelay: "240ms" }} />
            <span className="puff auto-puff-exhaust" style={{ animationDelay: "480ms" }} />
            <AutoRickshaw className="w-40 md:w-56 h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
