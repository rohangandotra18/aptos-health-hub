import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Orb } from "@/components/Orb";
import { PearlTabs } from "@/components/PearlTabs";
import { WaitlistForm } from "@/components/WaitlistForm";
import { HowItWorks } from "@/components/HowItWorks";
import { PrivacyStrip } from "@/components/PrivacyStrip";
import { FAQ } from "@/components/FAQ";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pearl Health by AptoSwasthy — Your health, finally understood." },
      {
        name: "description",
        content:
          "Pearl is a private, on-device health companion for iPhone. Snap meals, track body and mind, and grow with quiet, honest nudges. Join the beta waitlist.",
      },
      { property: "og:title", content: "Pearl Health — Your health, finally understood." },
      {
        property: "og:description",
        content:
          "A private, on-device health companion for iPhone. None of your data ever leaves your phone.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Pearl Health by AptoSwasthy" },
      {
        name: "twitter:description",
        content: "Your phone now knows your body inside out. None of it ever leaves your phone.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Pearl Health",
          brand: { "@type": "Brand", name: "AptoSwasthy" },
          description:
            "A private, on-device health companion for iPhone. Captures meals, body, and mind signals locally.",
          category: "HealthApplication",
          operatingSystem: "iOS",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Where does my data live?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Entirely on your iPhone. Pearl uses on-device models, so your health signals never touch a server.",
              },
            },
            {
              "@type": "Question",
              name: "When does the beta open?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Pearl is inviting waitlist members in small waves through 2026.",
              },
            },
            {
              "@type": "Question",
              name: "Is Pearl a medical device?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Pearl is a personal companion that helps you notice patterns; it does not diagnose or treat any condition.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useScrollReveal();

  return (
    <>
      <div className="bg-field" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>

      <nav className="floatnav" aria-label="Primary">
        <a href="#meet">About</a>
        <a href="#how">How</a>
        <a href="#faq">FAQ</a>
        <a href="#waitlist" className="floatnav-cta">Join</a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero-stage">
          <div className="hero-sticky">
            <div className="hero-kicker">
              <span className="hero-kicker-name">
                <span className="hero-kicker-a">Pearl </span>
                <span className="hero-kicker-b">Health</span>
              </span>
              <span className="hero-kicker-by">by AptoSwasthy</span>
            </div>

            <Orb />

            <h1 className="hero-tagline">
              Your health,<br />
              finally <span className="serif-it brand-fill">understood.</span>
            </h1>

            <div className="hero-scrollhint">
              <span>scroll</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </section>

        {/* MEET PEARL */}
        <section id="meet" className="section-pad" style={{ textAlign: "center" }}>
          <div className="wrap">
            <div className="eyebrow accent reveal-on-scroll">Meet Pearl</div>
            <h2 className="h-section reveal-on-scroll" style={{ margin: "14px 0 0" }}>
              Your phone now<br />
              knows your body<br />
              <span className="serif-it brand-fill">inside out.</span>
            </h2>
            <p className="lede reveal-on-scroll" style={{ margin: "22px auto 0", maxWidth: 520 }}>
              <span style={{ fontWeight: 700, color: "var(--accent-b)", marginRight: 6 }}>P.S.</span>
              None of it ever leaves your phone.
            </p>
            <div style={{ marginTop: 36 }}>
              <PrivacyStrip />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="section-pad" style={{ paddingTop: 60 }}>
          <div className="wrap" style={{ textAlign: "center" }}>
            <div className="eyebrow accent reveal-on-scroll">How it works</div>
            <h2 className="h-section reveal-on-scroll" style={{ margin: "14px auto 0", maxWidth: 720 }}>
              Three quiet steps. <span className="serif-it brand-fill">One you.</span>
            </h2>
            <p className="lede reveal-on-scroll" style={{ margin: "18px auto 48px", maxWidth: 520 }}>
              Pearl meets you where you already are — your phone — and slowly learns the shape of your days.
            </p>
            <HowItWorks />
          </div>
        </section>

        {/* TABS */}
        <section className="section-pad tabs-section" style={{ paddingTop: 60 }}>
          <div className="wrap">
            <div className="eyebrow accent reveal-on-scroll">Inside the app</div>
            <h2 className="h-section reveal-on-scroll" style={{ margin: "14px 0 0" }}>
              Five tabs. <span className="serif-it">One you.</span>
            </h2>
            <p className="lede reveal-on-scroll" style={{ margin: "18px auto 0", maxWidth: 460 }}>
              Hover or tap to peek inside each one.
            </p>
            <PearlTabs />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-pad" style={{ paddingTop: 60 }}>
          <div className="wrap" style={{ maxWidth: 760 }}>
            <div style={{ textAlign: "center" }}>
              <div className="eyebrow accent reveal-on-scroll">Questions</div>
              <h2 className="h-section reveal-on-scroll" style={{ margin: "14px 0 40px" }}>
                Good questions, <span className="serif-it brand-fill">honest answers.</span>
              </h2>
            </div>
            <FAQ />
          </div>
        </section>

        {/* WAITLIST */}
        <section id="waitlist" className="section-pad cta-section">
          <div className="wrap cta-grid">
            <div className="card reveal-on-scroll">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <Orb size={36} />
                <div>
                  <div className="eyebrow accent" style={{ fontSize: 10 }}>Beta access</div>
                  <div className="serif" style={{ fontSize: 22, color: "var(--fg1)", lineHeight: 1.1 }}>
                    Join the waitlist
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 14, color: "var(--fg2)", lineHeight: 1.55, margin: "0 0 18px" }}>
                Tell us where to reach you. We'll send an invite the moment Pearl opens on your iPhone.
              </p>
              <WaitlistForm />
            </div>

            <div className="reveal-on-scroll">
              <h2 className="h-display" style={{ margin: 0 }}>
                So, what are you<br />
                <span className="serif-it brand-fill">waiting for?</span>
              </h2>
              <p className="lede" style={{ margin: "22px 0 0", maxWidth: 460 }}>
                Join the waitlist and become one of the first to live with Pearl as a beta tester.
              </p>
            </div>
          </div>
        </section>

        <footer style={{ padding: "40px 0 60px", textAlign: "center", color: "var(--fg3)", fontSize: 13 }}>
          © {new Date().getFullYear()} AptoSwasthy. Crafted with care.
        </footer>
      </main>

      <Toaster position="top-center" />
    </>
  );
}
