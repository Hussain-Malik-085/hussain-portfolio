"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2800);
  }

  return (
    <div className="copy-email">
      <button type="button" className="button button-outline copy-button" onClick={copy} aria-label="Copy email address">
        {status === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}</span>
      </button>
      <span className="sr-only" role="status">{status === "copied" ? "Email address copied." : status === "failed" ? "Copy unavailable. You can select the email address to copy it." : ""}</span>
    </div>
  );
}
