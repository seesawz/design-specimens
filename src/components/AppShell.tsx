"use client";

import { useCallback, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { TARGETS, type Target } from "@/lib/brands";
import ClaudeSection from "./sections/ClaudeSection";
import KimiSection from "./sections/KimiSection";
import VercelSection from "./sections/VercelSection";
import AppleSection from "./sections/AppleSection";
import GoogleSection from "./sections/GoogleSection";
import MicrosoftSection from "./sections/MicrosoftSection";
import IBMSection from "./sections/IBMSection";
import GitHubSection from "./sections/GitHubSection";
import StripeSection from "./sections/StripeSection";
import LinearSection from "./sections/LinearSection";
import SpotifySection from "./sections/SpotifySection";
import CompareSection from "./sections/CompareSection";

export default function AppShell() {
  const [active, setActive] = useState<Target>("claude");

  const switchTo = useCallback((target: Target) => {
    setActive(target);
    // Instant jump: a smooth scroll competes with the fadeIn animation and
    // reads as a wobble/jitter when switching between sections of very
    // different heights.
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // Keyboard navigation: j/k or arrow up/down
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = TARGETS.indexOf(active);
      if (idx === -1) return;
      const key = e.key.toLowerCase();
      if (e.key === "ArrowDown" || key === "j") {
        e.preventDefault();
        switchTo(TARGETS[Math.min(idx + 1, TARGETS.length - 1)]);
      } else if (e.key === "ArrowUp" || key === "k") {
        e.preventDefault();
        switchTo(TARGETS[Math.max(idx - 1, 0)]);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [active, switchTo]);

  return (
    <div className="app">
      <Sidebar active={active} onSwitch={switchTo} />
      <main className="main">
        <ClaudeSection active={active === "claude"} />
        <KimiSection active={active === "kimi"} />
        <VercelSection active={active === "vercel"} />
        <AppleSection active={active === "apple"} />
        <GoogleSection active={active === "google"} />
        <MicrosoftSection active={active === "microsoft"} />
        <IBMSection active={active === "ibm"} />
        <GitHubSection active={active === "github"} />
        <StripeSection active={active === "stripe"} />
        <LinearSection active={active === "linear"} />
        <SpotifySection active={active === "spotify"} />
        <CompareSection active={active === "compare"} />
      </main>
    </div>
  );
}
