"use client";

import { useEffect, useRef, useState } from "react";
import { CopyIcon } from "./icons";

export function CopyEmail() {
  const [message, setMessage] = useState("Copy email");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText("ahmmadammisse@gmail.com");
      setMessage("Email copied");
    } catch {
      setMessage("Use the email link");
    }
    timer.current = setTimeout(() => setMessage("Copy email"), 2500);
  }
  return (
    <button type="button" className="copy-email" onClick={copy}>
      <CopyIcon />
      <span aria-live="polite">{message}</span>
    </button>
  );
}
