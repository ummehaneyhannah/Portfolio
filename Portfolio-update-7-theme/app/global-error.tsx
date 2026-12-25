"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", background: "#f1f4fa" }}>
        <div style={{ textAlign: "center", maxWidth: 420, padding: 24 }}>
          <h1 style={{ color: "#12213f" }}>Something went wrong</h1>
          <p style={{ color: "#475569" }}>The site hit an unexpected error. Please try again.</p>
          <button onClick={reset} style={{ marginTop: 16, background: "#1a2f5a", color: "#fff", border: 0, borderRadius: 8, padding: "10px 20px", cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
