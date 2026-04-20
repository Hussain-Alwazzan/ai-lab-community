import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <main style={{ minHeight: "100vh", paddingTop: 64, paddingBottom: 96 }}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--muted)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 48,
          }}
        >
          ← Back to home
        </Link>

        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            display: "block",
            marginBottom: 16,
          }}
        >
          Legal · Terms of Service
        </span>
        <h1 style={{ marginBottom: 8 }}>Terms of Service</h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted)", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 48 }}>
          Last updated: April 2026
        </p>

        <div style={{ lineHeight: 1.75, color: "var(--ink)" }}>
          <p style={{ fontSize: 17 }}>
            [TODO: Add full terms of service. Cover: membership terms, billing, cancellation, acceptable use, intellectual property, and limitation of liability.]
          </p>

          <h2 style={{ fontSize: 24, marginTop: 48, marginBottom: 12 }}>Membership</h2>
          <p>AI Lab Community is a paid membership hosted on Skool. By joining, you agree to pay the applicable monthly fee for your tier. Billing is handled by Skool — AI Lab Community does not store payment information.</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Cancellation</h2>
          <p>You may cancel your membership at any time through your Skool account settings. Access continues until the end of your current billing period. No refunds for partial months.</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Acceptable use</h2>
          <p>Members agree to use the community in good faith — sharing knowledge, asking real questions, and contributing to a high-signal environment. Spam, self-promotion without context, and harassment are grounds for removal without refund.</p>

          <h2 id="giveaway" style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Prize terms</h2>
          <p>[TODO: Add full prize/giveaway rules when prizes are confirmed — include eligibility, draw date, method of selection, and how winners are notified.]</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Intellectual property</h2>
          <p>Content created by Hussain and shared in the community (field notes, templates, code) is owned by NexClique. Members may use templates and code for personal and client projects. Redistribution or resale of community content is not permitted.</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Contact</h2>
          <p>
            Questions? Email <a href="mailto:hussain@nexclique.com">hussain@nexclique.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
