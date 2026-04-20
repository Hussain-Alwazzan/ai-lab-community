import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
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
          Legal · Privacy Policy
        </span>
        <h1 style={{ marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted)", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 48 }}>
          Last updated: April 2026
        </p>

        <div style={{ lineHeight: 1.75, color: "var(--ink)" }}>
          <p style={{ fontSize: 17 }}>
            [TODO: Add full privacy policy. Cover: data collected, how it&apos;s used, third-party services (Skool), member data rights, and contact for requests.]
          </p>

          <h2 style={{ fontSize: 24, marginTop: 48, marginBottom: 12 }}>What we collect</h2>
          <p>When you apply to join the AI Lab Community, we collect your name, email address, nationality, and the description of what you&apos;re building. This information is used solely to review your application and communicate with you about membership.</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>How we use it</h2>
          <p>Your information is used to: review your application, send you a weekly field note (if admitted), and communicate about your membership. We do not sell or share your data with third parties except as required to operate the community (e.g., Skool for community hosting).</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Third-party services</h2>
          <p>The AI Lab Community runs on <strong>Skool</strong>. By joining, you also agree to Skool&apos;s terms and privacy policy. We recommend reading their policies at skool.com.</p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Your rights</h2>
          <p>You may request deletion of your data at any time by emailing{" "}
            <a href="mailto:hussain@nexclique.com">hussain@nexclique.com</a>.
          </p>

          <h2 style={{ fontSize: 24, marginTop: 40, marginBottom: 12 }}>Contact</h2>
          <p>
            Questions? Email <a href="mailto:hussain@nexclique.com">hussain@nexclique.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
