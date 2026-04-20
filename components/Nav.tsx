"use client";

interface NavProps {
  onJoinClick: () => void;
}

export function Nav({ onJoinClick }: NavProps) {
  return (
    <nav className="nav">
      <div className="brand">
        <span className="mark">AI Lab</span>
        <span className="dot" />
        <span className="sub">Field Notebook</span>
      </div>
      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        <a
          href="#builds"
          style={{
            textDecoration: "none",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            color: "var(--muted)",
            transition: "color var(--dur) var(--ease)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--forest)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          Curriculum
        </a>
        <a
          href="#community"
          style={{
            textDecoration: "none",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            color: "var(--muted)",
            transition: "color var(--dur) var(--ease)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--forest)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          Community
        </a>
        <a
          href="#faq"
          style={{
            textDecoration: "none",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            color: "var(--muted)",
            transition: "color var(--dur) var(--ease)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--forest)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          FAQ
        </a>
        <button className="btn btn-primary" onClick={onJoinClick}>
          Join the Lab
        </button>
      </div>
    </nav>
  );
}
