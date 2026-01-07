import Image from "next/image";
import { LeadForm } from "./components/LeadForm";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#" className="logo-link" aria-label="strataLOGIK home">
            <Image
              src="/strata-logo.png"
              alt="strataLOGIK"
              width={200}
              height={200}
              priority
              className="logo-img"
            />
          </a>

          <a className="btn" href="#lead">
            Build V1
          </a>
        </div>
      </header>

      <main className="bg-grid">
        {/* Hero */}
        <section className="section">
          <div className="container">
            <div className="pill" style={{ marginBottom: 18 }}>
              <span className="pill-dot" aria-hidden="true" />
              <span className="small">
                Custom internal operating systems for real operations
              </span>
            </div>

            <h1 className="h1">
              Fully custom internal OS for your org.
              <br />
              Your business. Your Logik.
            </h1>

            <p className="lead" style={{ marginTop: 12 }}>
              No duct tape. No forcing five different tools to work together.
              When operations outgrow cookie-cutter platforms, you need a system
              built for your business — and your business only.
            </p>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <a className="btn" href="#lead">
                Build V1
              </a>
            </div>

            {/* Hero cards */}
            <div style={{ marginTop: 120 }} className="grid-3">
              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>End-to-end</span>
                </div>
                <div className="muted">
                  From requirements → build → launch → iteration.
                </div>
              </div>

              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>One-to-one</span>
                </div>
                <div className="muted">
                  You have a direct relationship with the developer.
                </div>
              </div>

              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>Your Logik</span>
                </div>
                <div className="muted">
                  Rules, workflows, permissions, approvals — your way.
                </div>
              </div>
            </div>
          </div>
        </section>

                <section className="section">
          <div className="container">
            <div className="pill" style={{ marginBottom: 18 }}>
              <span className="pill-dot" aria-hidden="true" />
              <span className="small">
                Custom internal operating systems for real operations
              </span>
            </div>

            <h1 className="h1">
              Fully custom internal OS for your org.
              <br />
              Your business. Your Logik.
            </h1>

            <p className="lead" style={{ marginTop: 12 }}>
              No duct tape. No forcing five different tools to work together.
              When operations outgrow cookie-cutter platforms, you need a system
              built for your business — and your business only.
            </p>

            <div
              style={{
                marginTop: 28,
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <a className="btn" href="#lead">
                Build V1
              </a>
            </div>

            {/* Hero cards */}
            <div style={{ marginTop: 120 }} className="grid-3">
              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>End-to-end</span>
                </div>
                <div className="muted">
                  From requirements → build → launch → iteration.
                </div>
              </div>

              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>One-to-one</span>
                </div>
                <div className="muted">
                  You have a direct relationship with the developer.
                </div>
              </div>

              <div className="card">
                <div className="pill" style={{ marginBottom: 10 }}>
                  <span className="pill-dot" aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>Your Logik</span>
                </div>
                <div className="muted">
                  Rules, workflows, permissions, approvals — your way.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem / Reframe */}
        <section className="section-sm">
          <div className="container">
            <div className="grid-2">
              <div className="card card-strong">
                <h2 className="h2">The box problem</h2>
                <p className="muted" style={{ margin: 0 }}>
                  Big programs want to appeal to everyone, so they try to fit you
                  into their box. They profit — and you pay the price by trying to
                  “make it work.”
                </p>
              </div>

              <div className="card card-strong">
                <h2 className="h2">The right direction</h2>
                <p className="muted" style={{ margin: 0 }}>
                  You shouldn’t have to make your business adapt to a system.
                  Your system should adapt to your business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Friction Removal + Reframe */}
<section className="section-sm">
  <div className="container">
    <div className="grid-2">
      {/* Left: What disappears */}
      <div className="card card-strong">
        <h3 className="h3" style={{ marginBottom: 12 }}>
          What no longer gets in the way
        </h3>

        <ul className="clean-list muted" style={{ lineHeight: 1.7 }}>
          <li>Admin work</li>
          <li>Confusion across teams</li>
          <li>Manual logging, creating, tracking</li>
          <li>Poor client experience</li>
          <li>Slow, clunky workflows</li>
          <li>Navigating through things you don’t need</li>
          <li>“Working around” your system</li>
        </ul>
      </div>

      {/* Right: Objection + confidence */}
      <div className="card card-strong">
        <p className="lead" style={{ marginTop: 0 }}>
          I know what you’re thinking —
          <br />
          <strong>
            “If it’s not one of the big brands, it won’t be reliable.”
          </strong>
        </p>

        <p className="muted">
          Here’s the thing (and what they don’t want you to know):
          <br />
          a custom OS built specifically for your business is often
          <strong> more reliable, more effective, more efficient</strong> —
          and costs <strong>less</strong>.
        </p>

        <p className="muted">
          It’s not just “better.” It’s the kind of decision that makes you say:
          <br />
          <em>“I can’t believe we didn’t do this years ago.”</em>
        </p>

        <p style={{ marginBottom: 0 }}>
          In fact — we’re confident enough to build you a{" "}
          <strong>Version 1</strong> that you can test and decide if it’s right
          for you.
        </p>
      </div>
    </div>

    {/* Capabilities */}
    <div
      className="card"
      style={{
        marginTop: 18,
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      {[
        "Automations",
        "Workflows",
        "Departments",
        "Business Logic",
        "Features",
      ].map((label) => (
        <div key={label} className="pill">
          <span className="pill-dot" aria-hidden="true" />
          <span style={{ fontWeight: 700 }}>{label}</span>
        </div>
      ))}
    </div>
  </div>
</section>


        {/* Logik */}
        <section id="logik" className="section">
          <div className="container">
            <h2 className="h2">So — what’s your logik?</h2>
            <p className="lead" style={{ marginTop: 8 }}>
              Most platforms force one answer. Custom software lets you define
              the rules.
            </p>

            <div className="grid-2" style={{ marginTop: 18 }}>
              {[
                ["Payments", "Bi-weekly employees, weekly contractors?"],
                ["Proposals", "Manual every time — or automated?"],
                ["Onboarding", "Same flow or personalized?"],
                ["Workflow", "Change by department or deal size?"],
              ].map(([title, desc]) => (
                <div key={title} className="card">
                  <div style={{ fontWeight: 750, marginBottom: 10 }}>
                    {title}
                  </div>
                  <div className="muted">{desc}</div>
                </div>
              ))}
            </div>

            <div className="card card-strong" style={{ marginTop: 18 }}>
              <p style={{ margin: 0 }}>
                Imagine every piece of your system built for{" "}
                <span style={{ color: "var(--accent)", fontWeight: 750 }}>
                  YOUR
                </span>{" "}
                operations,{" "}
                <span style={{ color: "var(--accent)", fontWeight: 750 }}>
                  YOUR
                </span>{" "}
                workflow,{" "}
                <span style={{ color: "var(--accent)", fontWeight: 750 }}>
                  YOUR
                </span>{" "}
                logic — from the ground up.
              </p>
            </div>
          </div>
        </section>

        {/* Lead */}
        <section id="lead" className="section">
          <div className="container" style={{ maxWidth: 760 }}>
            <div className="card card-strong">
              <h2 className="h2">Get your Version 1</h2>
              <p className="lead">
                Tell me a bit about your ops and I’ll respond with next steps.
              </p>

              <LeadForm />
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container">
            <div className="small">
              Built for businesses that have outgrown “make it work.”
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
