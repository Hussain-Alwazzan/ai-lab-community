export function Footer() {
  return (
    <footer
      style={{
        padding: "48px 0 40px",
        borderTop: "1.5px solid var(--hair)",
        background: "var(--cream)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr 1fr",
            gap: 48,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontWeight: 600,
                  fontSize: 22,
                  color: "var(--forest)",
                }}
              >
                AI Lab
              </span>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--terracotta)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                Field Notebook
              </span>
            </div>
            <p
              style={{
                fontSize: 15,
                color: "var(--muted)",
                lineHeight: 1.6,
                maxWidth: "32ch",
                margin: 0,
              }}
            >
              A community for builders who ship real AI systems. Built in Kuwait.
            </p>
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--terracotta)",
                margin: "0 0 16px",
              }}
            >
              Community
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Join the Lab", href: "#join" },
                { label: "Curriculum", href: "#builds" },
                { label: "Community", href: "#community" },
                { label: "FAQ", href: "#faq" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    textDecoration: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    letterSpacing: "0.12em",
                    color: "var(--muted)",
                    transition: "color var(--dur) var(--ease)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--terracotta)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--muted)")
                  }
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--terracotta)",
                margin: "0 0 16px",
              }}
            >
              Legal
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Contact", href: "mailto:hussain@nexclique.com" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    textDecoration: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    letterSpacing: "0.12em",
                    color: "var(--muted)",
                    transition: "color var(--dur) var(--ease)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--terracotta)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--muted)")
                  }
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid var(--hair)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          <span>© 2026 AI Lab Community · Built in Kuwait</span>
          <span>NexClique · AI Automation Agency</span>
        </div>
      </div>
    </footer>
  );
}
