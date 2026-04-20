"use client";

import { useState } from "react";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TypeformTakeover } from "@/components/TypeformTakeover";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { TapeLabel } from "@/components/TapeLabel";
import { Stamp } from "@/components/Stamp";
import { Marginalia } from "@/components/Marginalia";
import { PRICING_TIERS } from "@/lib/constants";

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onJoin }: { onJoin: () => void }) {
  return (
    <section
      style={{ position: "relative", padding: "96px 0 72px", overflow: "hidden" }}
    >
      {/* Spiral binding dots */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 14,
          top: 140,
          display: "flex",
          flexDirection: "column",
          gap: 44,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              width: 18,
              height: 18,
              border: "2px solid var(--terracotta)",
              borderRadius: "50%",
              opacity: 0.55,
              display: "block",
            }}
          />
        ))}
      </div>

      <div className="container" style={{ position: "relative" }}>
        {/* Corner stamp */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 64,
          }}
        >
          <Stamp top="Applications · Open" big="N°01" rotateDeg={5} />
        </div>

        <SectionEyebrow>AI Lab Community · Est. 2026 · Kuwait</SectionEyebrow>

        <div style={{ margin: "14px 0 34px" }}>
          <TapeLabel>A field notebook for builders</TapeLabel>
        </div>

        <h1
          className="display"
          style={{ maxWidth: 900, marginTop: 28 }}
        >
          Build with AI, <em>the craftsman way.</em>
        </h1>

        <p
          style={{
            fontSize: "var(--fs-body-lg)",
            maxWidth: 620,
            marginTop: 24,
            color: "var(--ink)",
            lineHeight: 1.55,
          }}
        >
          A community for anyone who doesn&apos;t want to be left behind by AI —
          whether you&apos;ve shipped a hundred systems or you&apos;re still figuring out
          where to start. Weekly live builds, real-world playbooks, and a
          community that moves from idea to working thing.
        </p>

        <div style={{ display: "flex", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={onJoin}>
            Apply to join
          </button>
          <a href="#note" className="btn btn-secondary">
            Read Field Note N°01
          </a>
        </div>

        <Marginalia style={{ maxWidth: 520, marginTop: 56 }}>
          Built in Kuwait. Shipped to builders everywhere. Applications reviewed by
          hand — usually within 48 hours. No chatbot gatekeepers.
        </Marginalia>
      </div>
    </section>
  );
}

// ─── Benefits ─────────────────────────────────────────────────────────────────

const BENEFITS = [
  {
    n: "01",
    title: "Weekly live builds",
    desc: "Watch Hussain ship something real every week on Zoom. Interrupt, ask questions, steal the code. It's a live workbench, not a lecture.",
  },
  {
    n: "02",
    title: "A real curriculum",
    desc: "4 modules, 40+ lessons on Claude Code, n8n, Cursor, ElevenLabs. End-to-end guides for the patterns that actually ship — not theory.",
  },
  {
    n: "03",
    title: "Templates + prompts",
    desc: "CLAUDE.md files, n8n workflows, component libraries — the exact stack NexClique uses with paying clients. Ready to fork.",
  },
  {
    n: "04",
    title: "A community that ships",
    desc: "Other builders working on real products. Shared repos, paired reviews, a Discord that reads like a lab group. Not tutorial-watchers.",
  },
];

function Benefits({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="section" id="builds">
      <div className="container">
        <SectionEyebrow>Section 01 · What you get</SectionEyebrow>
        <h2 style={{ marginBottom: 12, maxWidth: 720 }}>
          A membership that reads like a{" "}
          <em>workshop roster</em>, not a newsletter list.
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 560, fontSize: 17, margin: 0 }}>
          Four things, done seriously. If we can&apos;t do something well, we don&apos;t add it.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 0,
            marginTop: 48,
            borderTop: "1.5px solid var(--hair)",
            borderLeft: "1.5px solid var(--hair)",
          }}
        >
          {BENEFITS.map((b) => (
            <div
              key={b.n}
              style={{
                padding: "40px 36px",
                borderRight: "1.5px solid var(--hair)",
                borderBottom: "1.5px solid var(--hair)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.3em",
                  color: "var(--terracotta)",
                  textTransform: "uppercase",
                }}
              >
                Item · {b.n}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 28,
                  fontWeight: 600,
                  color: "var(--forest)",
                  lineHeight: 1.15,
                  margin: "16px 0 12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {b.title}
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--muted)", maxWidth: "42ch", margin: 0 }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, display: "flex", gap: 14 }}>
          <button className="btn btn-primary" onClick={onJoin}>
            Join the Lab
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Founder ──────────────────────────────────────────────────────────────────

function Founder() {
  return (
    <section className="section" id="founder" style={{ background: "var(--cream-soft)" }}>
      <div className="container">
        <SectionEyebrow>Section 02 · Who runs this</SectionEyebrow>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: 72,
            alignItems: "center",
            marginTop: 8,
          }}
        >
          {/* Photo — Polaroid style */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                background: "#fff",
                padding: "16px 16px 48px",
                boxShadow: "var(--shadow-card)",
                transform: "rotate(-2deg)",
                maxWidth: 320,
              }}
            >
              <div
                style={{
                  background: "var(--hair)",
                  aspectRatio: "3/4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Image
                  src="/hussain.jpg"
                  alt="Hussain — founder of AI Lab Community"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="320px"
                />
              </div>
              {/* Tape corners */}
              {[
                { top: -10, left: 20, rotateDeg: -8 },
                { top: -10, right: 20, rotateDeg: 8 },
              ].map((pos, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 32,
                    height: 16,
                    top: pos.top,
                    left: "left" in pos ? pos.left : undefined,
                    right: "right" in pos ? pos.right : undefined,
                    background: "var(--tape)",
                    opacity: 0.85,
                    boxShadow: "var(--shadow-tape)",
                    transform: `rotate(${pos.rotateDeg}deg)`,
                  }}
                />
              ))}
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: 15,
                  color: "var(--muted)",
                  textAlign: "center",
                  marginTop: 16,
                  marginBottom: 0,
                }}
              >
                Hussain · Kuwait
              </p>
            </div>
          </div>

          {/* Copy */}
          <div>
            <h2 style={{ marginBottom: 20 }}>
              Taught by a builder who <em>ships every week.</em>
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--ink)", marginBottom: 20 }}>
              Hussain runs <strong>NexClique</strong> — an AI automation agency building operational systems for Kuwait &amp; GCC businesses. The AI Lab is where he teaches the exact stack he uses with paying clients.
            </p>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--ink)", marginBottom: 0 }}>
              When you learn here, you&apos;re learning what actually ships — not theory, not YouTube tutorials, not &ldquo;AI agency in 30 days.&rdquo; Real systems, real clients, real code.
            </p>
            <Marginalia style={{ marginTop: 28 }}>
              &ldquo;Built in Kuwait. Taught by a builder who ships every week.&rdquo;
            </Marginalia>
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 28,
                paddingTop: 24,
                borderTop: "1.5px dashed var(--hair)",
              }}
            >
              {[
                { num: "40+", label: "Lessons shipped" },
                { num: "4", label: "Core modules" },
                { num: "GCC", label: "Client base" },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 36,
                      fontWeight: 700,
                      color: "var(--forest)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    {num}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      marginTop: 6,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

function Pricing({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionEyebrow>Section 03 · Launch pricing</SectionEyebrow>
        <h2 style={{ marginBottom: 12, maxWidth: 720 }}>
          Early builders pay <em>less. Forever.</em>
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 560, fontSize: 17, marginBottom: 48 }}>
          The price rises as the community fills. Lock in your tier and it never goes up — your rate is yours to keep.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              style={{
                background: tier.highlight ? "var(--forest)" : "var(--cream-soft)",
                border: `1.5px solid ${tier.highlight ? "var(--forest)" : "var(--hair)"}`,
                borderRadius: "var(--r-lg)",
                padding: "36px 32px 32px",
                boxShadow: "var(--shadow-card)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {tier.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: -14,
                    left: 24,
                  }}
                >
                  <span
                    style={{
                      background: "var(--terracotta)",
                      color: "var(--cream)",
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: "var(--r-sm)",
                    }}
                  >
                    Best price
                  </span>
                </div>
              )}

              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: tier.highlight ? "rgba(244,236,216,0.65)" : "var(--terracotta)",
                  marginBottom: 16,
                }}
              >
                {tier.name}
              </div>

              <div style={{ marginBottom: 8 }}>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 52,
                    fontWeight: 700,
                    color: tier.highlight ? "var(--cream)" : "var(--forest)",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {tier.price}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    color: tier.highlight ? "rgba(244,236,216,0.6)" : "var(--muted)",
                    letterSpacing: "0.12em",
                    marginLeft: 6,
                  }}
                >
                  {tier.period}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 28,
                  paddingBottom: 20,
                  borderBottom: `1.5px dashed ${tier.highlight ? "rgba(244,236,216,0.2)" : "var(--hair)"}`,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    letterSpacing: "0.16em",
                    color: tier.highlight ? "rgba(244,236,216,0.7)" : "var(--muted)",
                  }}
                >
                  {tier.label}
                </span>
              </div>

              <div
                style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: tier.highlight ? "rgba(244,236,216,0.8)" : "var(--muted)",
                  flexGrow: 1,
                  marginBottom: 24,
                }}
              >
                Full access. Every module, every live session, every template. Cancel anytime through Skool.
              </div>

              <button
                className="btn"
                style={{
                  background: tier.highlight ? "var(--terracotta)" : "var(--forest)",
                  color: "var(--cream)",
                  width: "100%",
                  textAlign: "center",
                }}
                onClick={onJoin}
              >
                Apply now →
              </button>
            </div>
          ))}
        </div>

        <Marginalia style={{ maxWidth: 540, marginTop: 32 }}>
          Monthly subscription. No annual lock-in. Your rate is grandfathered — if the price rises, yours doesn&apos;t.
        </Marginalia>
      </div>
    </section>
  );
}

// ─── Weekly Rhythm ────────────────────────────────────────────────────────────

const WEEKLY_SCHEDULE = [
  { day: "Mon", label: "Field note published", desc: "A written teardown of a recent build — stack, prompts, what broke, what we threw out." },
  { day: "Wed", label: "Weekly live build", desc: "Hussain ships something real on Zoom. Members watch, interrupt, ask questions, steal code." },
  { day: "Thu", label: "Resource drop", desc: "A new template, workflow, or CLAUDE.md dropped into the community. Fork and use." },
  { day: "Fri", label: "Office hours thread", desc: "Async Q&A. Post your blockers. Get answers from builders who've hit the same wall." },
  { day: "Monthly", label: "Deep-dive workshop", desc: "One topic chosen by the community — run deeper than a field note, broader than a live session." },
];

function WeeklyRhythm() {
  return (
    <section className="section" id="community" style={{ background: "var(--cream-soft)" }}>
      <div className="container">
        <SectionEyebrow>Section 04 · A week in the lab</SectionEyebrow>
        <h2 style={{ marginBottom: 12 }}>
          A notebook you actually <em>open every week.</em>
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 560, fontSize: 17, marginBottom: 48 }}>
          Not a firehose. Not a dead Discord. One rhythm, repeated every week.
        </p>

        <div
          style={{
            position: "relative",
            paddingLeft: 48,
            borderLeft: "3px solid var(--hair)",
          }}
        >
          {/* Binding holes */}
          {WEEKLY_SCHEDULE.map((_, i) => (
            <div
              key={i}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: -10,
                top: `${i * 100 / WEEKLY_SCHEDULE.length}%`,
                marginTop: 20,
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: "2px solid var(--hair)",
                background: "var(--cream)",
              }}
            />
          ))}

          {WEEKLY_SCHEDULE.map(({ day, label, desc }, i) => (
            <div
              key={day}
              style={{
                display: "flex",
                gap: 32,
                alignItems: "flex-start",
                paddingBottom: i < WEEKLY_SCHEDULE.length - 1 ? 36 : 0,
                borderBottom: i < WEEKLY_SCHEDULE.length - 1 ? "1.5px dashed var(--hair)" : "none",
                marginBottom: i < WEEKLY_SCHEDULE.length - 1 ? 36 : 0,
              }}
            >
              <div style={{ minWidth: 72 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--terracotta)",
                  }}
                >
                  {day}
                </span>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "var(--forest)",
                    marginBottom: 6,
                    letterSpacing: "-0.005em",
                  }}
                >
                  {label}
                </div>
                <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  {
    q: "Is this a course or a community?",
    a: "Both. The course content is structured (modules, lessons, templates). The community is live — weekly builds, async Q&A, and a group of people actively building. You get the full stack.",
  },
  {
    q: "How much does it cost?",
    a: "Launch pricing: 7 KD/month for the first 30 members, 12 KD for the next 45, 18 KD after that. Your rate is locked in — it never goes up once you join.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You don't need to be a developer. Claude Code and tools like n8n let you build real, working systems without writing traditional code. Some members code every day; others have never opened a terminal. What matters is that you want to build something real.",
  },
  {
    q: "Where do you meet?",
    a: "Online: a live build every week on Zoom, open to all members. In person: once a month at Al Tijariye in Kuwait, for members who are in the area. All live sessions are recorded.",
  },
  {
    q: "Is the curriculum in English?",
    a: "Yes. The website and all written materials are in English. Hussain sometimes switches to Arabic during live sessions when the room is mostly GCC — recordings are subtitled.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Skool handles billing — cancel in one click, no forms, no emails. Your rate is grandfathered if you rejoin within 30 days.",
  },
  {
    q: "Do I have to attend the live sessions?",
    a: "No — every session is recorded and filed in the notebook. But attending is where the compounding happens. You'll ask questions you didn't know you had.",
  },
  {
    q: "What stacks and models do you use?",
    a: "Claude Code is the primary tool — it's what Hussain uses every day. We also work with the Anthropic API, n8n for automation workflows, and Next.js for web products. But the honest answer is: we use what works. The curriculum isn't locked to a specific stack.",
  },
  {
    q: "Who is this NOT for?",
    a: "People who want to talk about AI without ever building anything. If you want to watch but never ship, this will frustrate you. The Lab moves — every week something gets built, something gets deployed, something gets broken and fixed.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionEyebrow>Section 05 · Questions you might have</SectionEyebrow>
        <h2 style={{ marginBottom: 12 }}>
          Common questions, <em>answered straight.</em>
        </h2>

        <div style={{ marginTop: 48, borderTop: "1.5px solid var(--hair)" }}>
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              style={{
                borderBottom: "1.5px solid var(--hair)",
                padding: "24px 4px",
                cursor: "pointer",
                transition: "background var(--dur) var(--ease)",
              }}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                  fontFamily: "var(--font-serif)",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "var(--forest)",
                  letterSpacing: "-0.005em",
                }}
              >
                <span>{item.q}</span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 20,
                    color: "var(--terracotta)",
                    fontWeight: 400,
                    transition: "transform var(--dur) var(--ease)",
                    transform: open === i ? "rotate(45deg)" : "none",
                    flexShrink: 0,
                  }}
                >
                  +
                </span>
              </div>
              {open === i && (
                <div
                  style={{
                    color: "var(--muted)",
                    fontSize: 16,
                    lineHeight: 1.65,
                    marginTop: 14,
                    maxWidth: "68ch",
                  }}
                >
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA band ───────────────────────────────────────────────────────────

function CTABand({ onJoin }: { onJoin: () => void }) {
  return (
    <section
      style={{
        marginTop: 96,
        padding: "80px 0",
        background: "var(--forest)",
        color: "var(--cream)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(244,236,216,0.08) 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}
      />
      <div className="container" style={{ position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr",
            gap: 48,
            alignItems: "end",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(244,236,216,0.65)",
                marginBottom: 20,
                display: "block",
              }}
            >
              Applications · Open · Spring intake
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 56,
                fontWeight: 700,
                color: "var(--cream)",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              Come build <em style={{ color: "var(--terracotta)" }}>with us.</em>
            </h2>
            <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button
                onClick={onJoin}
                style={{
                  background: "var(--cream)",
                  color: "var(--forest)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  padding: "16px 28px",
                  borderRadius: "var(--r)",
                  border: "1.5px solid var(--cream)",
                  cursor: "pointer",
                  transition: "background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "var(--terracotta)";
                  el.style.color = "var(--cream)";
                  el.style.borderColor = "var(--terracotta)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "var(--cream)";
                  el.style.color = "var(--forest)";
                  el.style.borderColor = "var(--cream)";
                }}
              >
                Apply to join →
              </button>
            </div>
          </div>
          <div
            style={{
              justifySelf: "end",
              textAlign: "right",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(244,236,216,0.55)",
              lineHeight: 2,
            }}
          >
            Reviewed by hand<br />
            Reply in 48 hours<br />
            Monthly · Cancel anytime
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [takeoverOpen, setTakeoverOpen] = useState(false);

  return (
    <>
      <Nav onJoinClick={() => setTakeoverOpen(true)} />
      <main>
        <Hero onJoin={() => setTakeoverOpen(true)} />
        <Benefits onJoin={() => setTakeoverOpen(true)} />
        <Founder />
        <Pricing onJoin={() => setTakeoverOpen(true)} />
        <WeeklyRhythm />
        <FAQ />
        <CTABand onJoin={() => setTakeoverOpen(true)} />
      </main>
      <Footer />
      <TypeformTakeover
        isOpen={takeoverOpen}
        onClose={() => setTakeoverOpen(false)}
      />
    </>
  );
}
