import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Orb } from "@/components/Orb";
import { PearlTabs } from "@/components/PearlTabs";
import { WaitlistForm } from "@/components/WaitlistForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pearl Health by AptoSwasthy — Your health, finally understood." },
      { name: "description", content: "Pearl is a private, on-device health companion for iPhone. Join the waitlist for beta access." },
      { property: "og:title", content: "Pearl Health by AptoSwasthy" },
      { property: "og:description", content: "Your phone now knows your body inside out. None of it ever leaves your phone." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <div className="bg-field" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>

      <nav className="floatnav">
        <a href="#meet">About</a>
        <a href="#waitlist">Socials</a>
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
            <div className="eyebrow accent reveal">Meet Pearl</div>
            <h2 className="h-section reveal d1" style={{ margin: "14px 0 0" }}>
              Your phone now<br />
              knows your body<br />
              <span className="serif-it brand-fill">inside out.</span>
            </h2>
            <p className="lede reveal d2" style={{ margin: "22px auto 0", maxWidth: 520 }}>
              <span style={{ fontWeight: 700, color: "var(--accent-b)", marginRight: 6 }}>P.S.</span>
              None of it ever leaves your phone.
            </p>
          </div>
        </section>

        {/* TABS */}
        <section className="section-pad tabs-section">
          <div className="wrap">
            <div className="eyebrow accent reveal">Inside the app</div>
            <h2 className="h-section reveal d1" style={{ margin: "14px 0 0" }}>
              Five tabs. <span className="serif-it">One you.</span>
            </h2>
            <p className="lede reveal d2" style={{ margin: "18px auto 0", maxWidth: 460 }}>
              Hover or tap to peek inside each one.
            </p>
            <PearlTabs />
          </div>
        </section>

        {/* WAITLIST */}
        <section id="waitlist" className="section-pad cta-section">
          <div className="wrap cta-grid">
            <div className="card reveal">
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

            <div className="reveal d1">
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
