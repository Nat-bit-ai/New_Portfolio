"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailProps {
  email: string;
}

export function CopyEmail({ email }: CopyEmailProps) {
  const [label, setLabel] = useState("Copy email");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const done = (msg: string) => {
    setLabel(msg);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setLabel("Copy email");
    }, 2000);
  };

  const handleClick = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => done("Copied ✓"),
        () => {
          window.location.href = `mailto:${email}`;
        }
      );
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      className="btn"
      id="copyMail"
      type="button"
      data-mag=""
      data-mail={email}
      onClick={handleClick}
    >
      <span>{label}</span>
    </button>
  );
}
