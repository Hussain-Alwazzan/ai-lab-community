"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { SKOOL_URL } from "@/lib/constants";

type Step = 1 | 2 | 3 | 4 | 5 | "success";

interface FormData {
  name: string;
  email: string;
  nationality: string;
  level: string;
  build: string;
}

interface TypeformTakeoverProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOTAL = 5;
const MAX_BUILD_CHARS = 600;

const NATIONALITY_CHIPS = [
  "Kuwaiti", "Saudi", "Emirati", "Egyptian", "Lebanese",
  "Jordanian", "American", "British", "Indian", "Pakistani",
];

const EXPERIENCE_CHOICES = [
  { key: "A", value: "curious", main: "Curious.", sub: "I've played with ChatGPT, nothing in production." },
  { key: "B", value: "tinkering", main: "Tinkering.", sub: "Small scripts, side projects, a couple of agents." },
  { key: "C", value: "shipping", main: "Shipping.", sub: "AI features in a real product with real users." },
  { key: "D", value: "operating", main: "Operating.", sub: "Running an AI system at scale — evals, ops, the works." },
];

export function TypeformTakeover({ isOpen, onClose }: TypeformTakeoverProps) {
  const [step, setStep] = useState<Step>(1);
  const [animKey, setAnimKey] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: "", email: "", nationality: "", level: "", build: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const progressPct =
    step === "success" ? 100 : (((step as number) - 1) / TOTAL) * 100;

  const fractionCur = step === "success" ? "✓" : String(step).padStart(2, "0");
  const fractionTotal = step === "success" ? " / filed" : ` / ${String(TOTAL).padStart(2, "0")}`;

  const goToStep = useCallback((next: Step) => {
    setStep(next);
    setAnimKey((k) => k + 1);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 340);
  }, []);

  const validate = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (step === 1) {
      const v = formData.name.trim();
      if (v.length < 2) newErrors.name = "Please enter your full name to continue.";
      else if (!v.includes(" ")) newErrors.name = "First and last name, please — the notebook keeps it old-school.";
    }
    if (step === 2) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        newErrors.email = "That doesn't look like a valid email.";
      }
    }
    if (step === 3) {
      if (formData.nationality.trim().length < 2) {
        newErrors.nationality = "Tell us where you're building from.";
      }
    }
    if (step === 4) {
      if (!formData.level) newErrors.level = "Pick the option that fits best — you can always change it.";
    }
    if (step === 5) {
      if (formData.build.trim().length < 20) {
        newErrors.build = "Give us at least one sentence — we read every application.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [step, formData]);

  const advance = useCallback(() => {
    if (typeof step !== "number") return;
    if (!validate()) return;
    if (step < TOTAL) {
      goToStep((step + 1) as Step);
    } else {
      goToStep("success");
      setTimeout(() => {
        window.location.href = SKOOL_URL;
      }, 2800);
    }
  }, [step, validate, goToStep]);

  const goBack = useCallback(() => {
    if (typeof step === "number" && step > 1) {
      goToStep((step - 1) as Step);
    }
  }, [step, goToStep]);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setAnimKey((k) => k + 1);
    setErrors({});
    setTimeout(() => inputRef.current?.focus(), 340);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (step === 4 && /^[a-dA-D]$/.test(e.key)) {
        const idx = e.key.toLowerCase().charCodeAt(0) - 97;
        const choice = EXPERIENCE_CHOICES[idx];
        if (choice) {
          setFormData((d) => ({ ...d, level: choice.value }));
          setErrors((er) => ({ ...er, level: undefined }));
          e.preventDefault();
        }
        return;
      }
      if (e.key === "Enter") {
        if (e.target instanceof HTMLTextAreaElement && !e.shiftKey) {
          e.preventDefault();
          advance();
        } else if (!(e.target instanceof HTMLTextAreaElement)) {
          e.preventDefault();
          advance();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, step, advance, onClose]);

  const setField = (field: keyof FormData, value: string) => {
    setFormData((d) => ({ ...d, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <div className={`takeover${isOpen ? " open" : ""}`} aria-hidden={!isOpen}>
      {/* Top bar */}
      <div className="takeover-top">
        <div className="fraction">
          <span>{fractionCur}</span>
          <span className="total">{fractionTotal}</span>
        </div>
        <button className="close-btn" onClick={onClose}>Close · Esc</button>
        <div className="progress-rail">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Body */}
      <div className="takeover-body">
        <div className="step step-enter" key={animKey} style={{ width: "100%", maxWidth: 760 }}>

          {/* Step 1 — Name */}
          {step === 1 && (
            <>
              <div className="step-meta"><span className="num">01 →</span><span>Your Introduction</span></div>
              <h2 className="step-q">What&apos;s your <em>full name</em>?</h2>
              <p className="step-help">We sign the notebook with the builder&apos;s name. No pseudonyms, no &ldquo;devguy_2049&rdquo;.</p>
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="tf-input"
                type="text"
                placeholder="Type your full name…"
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setField("name", e.target.value)}
              />
              <div className="tf-error">{errors.name ?? ""}</div>
              <div className="step-actions">
                <button className="btn-ok" onClick={advance}>
                  OK <span style={{ fontSize: 14 }}>✓</span>
                  <span className="hint">press Enter ↵</span>
                </button>
              </div>
            </>
          )}

          {/* Step 2 — Email */}
          {step === 2 && (
            <>
              <div className="step-meta"><span className="num">02 →</span><span>Where do the field notes land?</span></div>
              <h2 className="step-q">What&apos;s your <em>email</em>?</h2>
              <p className="step-help">One field note per week. No spam, no growth hacks, no &ldquo;10X your prompts&rdquo; nonsense.</p>
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="tf-input"
                type="email"
                placeholder="you@domain.com"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setField("email", e.target.value)}
              />
              <div className="tf-error">{errors.email ?? ""}</div>
              <div className="step-actions">
                <button className="btn-ok" onClick={advance}>
                  OK <span style={{ fontSize: 14 }}>✓</span>
                  <span className="hint">press Enter ↵</span>
                </button>
              </div>
            </>
          )}

          {/* Step 3 — Nationality */}
          {step === 3 && (
            <>
              <div className="step-meta"><span className="num">03 →</span><span>Where in the world are you building from?</span></div>
              <h2 className="step-q">What&apos;s your <em>nationality</em>?</h2>
              <p className="step-help">The lab is global — builders from ~40 countries so far. We sometimes group by region for live sessions.</p>
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="tf-input"
                type="text"
                placeholder="Type a country or nationality…"
                autoComplete="country-name"
                value={formData.nationality}
                onChange={(e) => setField("nationality", e.target.value)}
              />
              <div className="tf-error">{errors.nationality ?? ""}</div>
              <div className="chip-row">
                {NATIONALITY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    className="chip"
                    onClick={() => setField("nationality", chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div className="step-actions">
                <button className="btn-ok" onClick={advance}>
                  OK <span style={{ fontSize: 14 }}>✓</span>
                  <span className="hint">press Enter ↵</span>
                </button>
              </div>
            </>
          )}

          {/* Step 4 — Experience level */}
          {step === 4 && (
            <>
              <div className="step-meta"><span className="num">04 →</span><span>Setting the altitude</span></div>
              <h2 className="step-q">How much have you <em>actually shipped</em> with AI?</h2>
              <p className="step-help">No wrong answer. We group reading lists by experience so nobody&apos;s bored or lost.</p>
              <div className="choice-list">
                {EXPERIENCE_CHOICES.map(({ key, value, main, sub }) => (
                  <button
                    key={value}
                    className={`choice${formData.level === value ? " selected" : ""}`}
                    onClick={() => {
                      setField("level", value);
                    }}
                  >
                    <span className="key">{key}</span>
                    <span>
                      <span style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 500, color: "var(--forest)", marginRight: 4 }}>{main}</span>
                      <span style={{ fontSize: 14, color: "var(--muted)", marginLeft: 4 }}>{sub}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="tf-error">{errors.level ?? ""}</div>
              <div className="step-actions" style={{ marginTop: 28 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span className="kbd">A–D</span> to choose ·{" "}
                  <span className="kbd">↵</span> to continue
                </span>
              </div>
            </>
          )}

          {/* Step 5 — Motivation */}
          {step === 5 && (
            <>
              <div className="step-meta"><span className="num">05 →</span><span>What brought you here</span></div>
              <h2 className="step-q">What are you <em>excited to build</em>?</h2>
              <p className="step-help">Tell us what you want to build and what motivated you to apply. A sentence or two is fine — we read every application by hand.</p>
              <textarea
                ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                className="tf-textarea"
                rows={4}
                placeholder="e.g. I want to automate the invoicing workflow at my family's business using n8n and Claude. I've been watching AI tools evolve and I don't want to be left behind…"
                value={formData.build}
                onChange={(e) => {
                  const val = e.target.value.slice(0, MAX_BUILD_CHARS);
                  setField("build", val);
                }}
              />
              <div className={`char-count${formData.build.length > MAX_BUILD_CHARS - 100 ? " near" : ""}`}>
                {formData.build.length} / {MAX_BUILD_CHARS}
              </div>
              <div className="tf-error">{errors.build ?? ""}</div>
              <div className="step-actions">
                <button className="btn-ok" onClick={advance}>
                  Send application <span style={{ fontSize: 14 }}>→</span>
                  <span className="hint">Shift + ↵ for newline</span>
                </button>
              </div>
            </>
          )}

          {/* Success */}
          {step === "success" && (
            <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
              <div style={{ display: "inline-block", marginBottom: 32 }}>
                <div className="stamp stamp-animate" style={{ transform: "none" }}>
                  <span className="stamp-top">Received</span>
                  <span className="stamp-big">N°01</span>
                </div>
              </div>
              <div className="step-meta" style={{ justifyContent: "center" }}>
                <span className="num">✓ FILED</span>
                <span>Application received</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 48, fontWeight: 700, color: "var(--forest)", letterSpacing: "-0.02em", lineHeight: 1.05, margin: "12px 0" }}>
                Welcome to the workbench.
              </h2>
              <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: "48ch", margin: "12px auto 28px", lineHeight: 1.6 }}>
                {formData.name ? `${formData.name.split(" ")[0]}, we` : "We"} read every application by hand. Heading to the Lab now…
              </p>
              <aside className="marginalia" style={{ textAlign: "left", maxWidth: 480, margin: "24px auto 0" }}>
                Redirecting you to Skool in a moment. If it doesn&apos;t happen automatically, click below.
              </aside>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
                <a href={SKOOL_URL} className="btn btn-primary">Go to the Lab →</a>
                <button className="btn btn-secondary" onClick={onClose}>Close</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer nav */}
      <div className="takeover-foot">
        <div style={{ display: "flex", gap: 10, alignItems: "baseline", fontFamily: "var(--font-serif)", fontSize: 18, fontStyle: "italic", color: "var(--forest)", fontWeight: 600 }}>
          <span>AI Lab</span>
          <span style={{ width: 6, height: 6, background: "var(--terracotta)", borderRadius: "50%", display: "inline-block" }} />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="foot-arrow"
            aria-label="Previous"
            disabled={step === 1 || step === "success"}
            onClick={goBack}
          >
            ↑
          </button>
          <button
            className="foot-arrow"
            aria-label="Next"
            disabled={step === "success"}
            onClick={advance}
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  );
}
