"use client";

export default function CenterCardSkeleton() {
  const shimmer: React.CSSProperties = {
    background: "linear-gradient(90deg, var(--bg-secondary) 25%, var(--border) 50%, var(--bg-secondary) 75%)",
    backgroundSize: "200% 100%",
    animation: "skshimmer 1.4s ease-in-out infinite",
    borderRadius: 8,
  };

  return (
    <>
      <style>{`@keyframes skshimmer{0%{background-position:200% center}100%{background-position:-200% center}}`}</style>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} style={{ background: "var(--surface-raised)", border: "1px solid var(--border)", borderRadius: 16, padding: "14px 16px", marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ ...shimmer, height: 16, width: "70%", marginBottom: 8 }} />
              <div style={{ ...shimmer, height: 11, width: "45%" }} />
            </div>
            <div style={{ ...shimmer, height: 22, width: 80, borderRadius: 999 }} />
          </div>
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            {[60, 70, 55].map((w, j) => (
              <div key={j} style={{ ...shimmer, height: 20, width: w, borderRadius: 999 }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ ...shimmer, height: 12, width: "40%" }} />
            <div style={{ ...shimmer, height: 28, width: 80, borderRadius: 999 }} />
          </div>
        </div>
      ))}
    </>
  );
}
