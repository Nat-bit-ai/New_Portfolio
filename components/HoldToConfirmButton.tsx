"use client";

import { useEffect, useRef, useState } from "react";

interface HoldToConfirmButtonProps {
  href: string;
  fileName: string;
  label: string;
}

const HOLD_DURATION_MS = 900;

export function HoldToConfirmButton({
  href,
  fileName,
  label,
}: HoldToConfirmButtonProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = href;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const finishHold = () => {
    setHolding(false);
    setProgress(1);
    setConfirmed(true);
    triggerDownload();

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setConfirmed(false);
      setProgress(0);
    }, 2000);
  };

  const startHold = () => {
    if (confirmed || holding) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishHold();
      return;
    }

    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - startRef.current;
      const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(ratio);
      if (ratio >= 1) {
        finishHold();
      } else {
        rafRef.current = window.requestAnimationFrame(step);
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const cancelHold = () => {
    if (!holding) return;
    setHolding(false);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (!confirmed) {
      setProgress(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      cancelHold();
    }
  };

  const displayText = confirmed
    ? "Downloaded ✓"
    : holding
      ? "Hold to confirm..."
      : `${label} (Hold)`;

  return (
    <button
      type="button"
      data-mag=""
      aria-label={`${label} — hold to confirm download`}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        startHold();
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={`ghost hold-btn ${holding ? "is-holding" : ""} ${
        confirmed ? "is-confirmed" : ""
      }`}
    >
      <span
        className="hold-fill"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <span className="hold-label">{displayText}</span>
    </button>
  );
}
