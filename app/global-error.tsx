"use client";

import { useEffect } from "react";






export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[leetfut] global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1a1a1a",
          color: "#e6edf3",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          textAlign: "center",
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 460 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.3em", color: "#ffa116" }}>LEETFUT</div>
          <h1 style={{ margin: "14px 0 0", fontSize: 34, fontWeight: 800, lineHeight: 1.05 }}>Match abandoned</h1>
          <p style={{ margin: "14px 0 0", fontSize: 15.5, lineHeight: 1.5, color: "#a8b3bd" }}>
            Something went badly wrong. Reload to get back to the pitch.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: 28,
              height: 46,
              padding: "0 24px",
              border: 0,
              borderRadius: 12,
              background: "#ffa116",
              color: "#1a1200",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.04em",
              cursor: "pointer",
            }}
          >
            RELOAD
          </button>
          {error.digest && (
            <p
              style={{
                marginTop: 22,
                fontSize: 11,
                letterSpacing: "0.04em",
                color: "#6e7681",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              ref: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
