"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { asset } from "@/lib/data";
import { useLang } from "@/lib/lang";

/** Original loop made by scripts/make-music.py, which prints these loop points. */
const TRACK = {
  title: { en: "Dhankhet Beat", bn: "ধানক্ষেতের বিট" },
  src: asset("/audio/dhankhet-beat.mp3"),
  loopStart: 0.5,
  loopLength: 66.206893,
  volume: 0.5,
};
/** Set when a visitor pauses: stays off for this visit, and plays again on the next one. */
const OFF_KEY = "music-off";

function remember(off: boolean) {
  try {
    if (off) sessionStorage.setItem(OFF_KEY, "1");
    else sessionStorage.removeItem(OFF_KEY);
  } catch {
    // Storage can be blocked; pausing still works for this visit.
  }
}

function wantsQuiet() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return true;
  try {
    return sessionStorage.getItem(OFF_KEY) === "1";
  } catch {
    return false;
  }
}

export function MusicPlayer() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const context = useRef<AudioContext | null>(null);
  const [state, setState] = useState<"off" | "loading" | "blocked" | "playing" | "failed">("off");
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedByVisitor = useRef(false);

  /** Web Audio rather than <audio loop>: it repeats without a gap. */
  const start = async () => {
    if (context.current) {
      await context.current.resume();
      return;
    }
    const ctx = new AudioContext();
    context.current = ctx;
    setState("loading");
    // Ask while the click still counts, before the download. Without a click this stays
    // pending until the browser allows sound, so it is not awaited.
    void ctx.resume();
    try {
      const res = await fetch(TRACK.src);
      if (!res.ok) throw new Error(`Music: ${res.status}`);
      const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
      if (context.current !== ctx) return;
      const source = new AudioBufferSourceNode(ctx, {
        buffer,
        loop: true,
        loopStart: TRACK.loopStart,
        loopEnd: TRACK.loopStart + TRACK.loopLength,
      });
      source.connect(new GainNode(ctx, { gain: TRACK.volume })).connect(ctx.destination);
      source.start(0, TRACK.loopStart);
      const sync = () => {
        // Sound can be allowed only after the visitor has already switched away.
        const unwanted = document.hidden || pausedByVisitor.current;
        if (unwanted && ctx.state === "running") void ctx.suspend();
        if (context.current === ctx) setState(ctx.state === "running" ? "playing" : "blocked");
      };
      ctx.addEventListener("statechange", sync);
      sync();
    } catch {
      if (context.current !== ctx) return;
      context.current = null;
      void ctx.close();
      setState("failed");
    }
  };

  useEffect(() => {
    // Let the page itself load first.
    const timer = setTimeout(() => {
      setVisible(true);
      if (!wantsQuiet()) void start();
    }, 1000);
    return () => {
      clearTimeout(timer);
      void context.current?.close();
      context.current = null;
    };
  }, []);

  // Quiet while the visitor is in another tab or app; carries on when they return.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) void context.current?.suspend();
      else if (!pausedByVisitor.current) void context.current?.resume();
    };
    const onLeave = () => void context.current?.suspend();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onLeave);
    window.addEventListener("pageshow", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onLeave);
      window.removeEventListener("pageshow", onVisibility);
    };
  }, []);

  // Browsers usually refuse sound before the visitor has touched the page.
  // When that happens, their first click, tap or key press starts it.
  useEffect(() => {
    if (state !== "off" && state !== "blocked" && state !== "loading") return;
    const onTouch = (e: Event) => {
      if (root.current?.contains(e.target as Node) || pausedByVisitor.current) return;
      if ((e as KeyboardEvent).key === "Tab") return;
      if (e.target instanceof Element && e.target.closest("[data-lang-switch]")) return;
      // "Enter without music" on the opening screen.
      if (e.target instanceof Element && e.target.closest("[data-quiet]")) {
        remember(true);
        setPaused(true);
        pausedByVisitor.current = true;
        // The browser starts a waiting player by itself on the first click, so call it off.
        void context.current?.suspend();
        return;
      }
      if (!wantsQuiet()) void start();
    };
    // Browsers differ on which of these counts as touching the page, so listen to all.
    const events = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    for (const name of events) window.addEventListener(name, onTouch, true);
    return () => {
      for (const name of events) window.removeEventListener(name, onTouch, true);
    };
  }, [state]);

  const playing = state === "playing";
  // Blocked by the browser, not paused by the visitor: tell them how to start it.
  const needsTouch = state === "blocked" && !paused;
  const toggle = () => {
    remember(playing);
    setPaused(playing);
    pausedByVisitor.current = playing;
    if (playing) void context.current?.suspend();
    else void start();
  };

  if (!visible) return null;

  return (
    <aside
      ref={root}
      aria-label="Music player"
      className="gated on-dark player-in fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-full bg-paddy p-2 text-white shadow-[0_12px_32px_-8px_#06170f99]"
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="disc-spin h-12 w-12 shrink-0"
        style={{ animationPlayState: playing ? "running" : "paused" }}
      >
        <circle cx="24" cy="24" r="24" fill="#06170f" />
        <circle cx="24" cy="24" r="19.5" fill="none" stroke="#ffffff30" />
        <circle cx="24" cy="24" r="16" fill="none" stroke="#ffffff30" />
        <circle cx="24" cy="24" r="12" fill="#ef4a2b" />
        <path
          d="M23 35C22.500 29 19 25.500 14 24.500c6-.5 9 3 10 6 .5-6 4-10 10-10-5.500 3-8 7.500-8 14.500z"
          fill="#c5e35a"
        />
      </svg>
      <p className={`w-32 leading-tight ${needsTouch ? "" : "hidden sm:block"}`}>
        <span className="block font-bold">{t(TRACK.title)}</span>
        <span className="block text-sm text-white/80">
          {state === "failed"
            ? t({ en: "Failed, try again", bn: "আসেনি, আবার চাপুন" })
            : state === "loading"
              ? t({ en: "Loading…", bn: "আসছে…" })
              : needsTouch
                ? t({ en: "Tap anywhere to play", bn: "যেকোনো জায়গায় চাপুন" })
                : t({ en: "Original beat", bn: "নিজস্ব সুর" })}
        </span>
      </p>
      <span className="flex h-6 items-end gap-[3px]" aria-hidden="true">
        {[0.9, 0.55, 1, 0.7].map((h, i) => (
          <span
            key={i}
            className={`w-1 origin-bottom rounded-full bg-sprout ${playing ? "eq-bar" : ""}`}
            style={{
              height: `${h * 100}%`,
              transform: playing ? undefined : "scaleY(0.2)",
              animationDelay: `${-i * 0.37}s`,
              animationDuration: `${0.52 + i * 0.09}s`,
            }}
          />
        ))}
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t({ en: "Pause music", bn: "গান থামান" }) : t({ en: "Play music", bn: "গান বাজান" })}
        title={playing ? t({ en: "Pause music", bn: "গান থামান" }) : t({ en: "Play music", bn: "গান বাজান" })}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sprout text-[#0c2b20] transition-transform hover:scale-105"
      >
        {playing ? (
          <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
