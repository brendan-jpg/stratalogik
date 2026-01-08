import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "./components/LeadForm";

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="container row-gap-s">
          <div className="pill">
            <span aria-hidden="true" className="pill-dot" />
            <span className="small">
              Custom internal operating systems for real operations
            </span>
          </div>

          <h1 className="h1">
            Fully custom internal OS for your org. <br />
            Your Business. Your Logik.
          </h1>

          <p className="lead">
            No duct tape. No forcing five different tools to work together. When
            operations outgrow cookie-cutter platforms, you need a system built
            for your business — and your business only.
          </p>

          <Link href="#lead" className="btn">
            Try V1
          </Link>
        </div>

        <div data-etch-element="container" className="container grid-3">
          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot" />
              <span className="font-heavy small">End-to-End</span>
            </div>
            <div className="muted">From requirements → build → launch → iteration.</div>
          </div>

          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot" />
              <span className="font-heavy small">One-to-One</span>
            </div>
            <div className="muted">
              You have a direct, ongoing relationship with the developer.
            </div>
          </div>

          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot" />
              <span className="font-heavy small">Your Logik</span>
            </div>
            <div className="muted">
              Rules, workflows, permissions, approvals — your way.
            </div>
          </div>
        </div>
      </section>

      {/* ADAPTATION SECTION */}
      <section data-etch-element="section" className="section">
        <div
          data-etch-element="container"
          className="container center row-gap-s align-center"
        >
          <h2 className="h2 text-center">
            You shouldn't have to make your business adapt to a system — your
            system should adapt to your business.
          </h2>
          <p className="lead text-center">
            Big programs want to appeal to everyone, so they try to fit you into
            their box. They profit — and you pay the price by trying to "make it
            work."
          </p>
        </div>

        <div
          data-etch-element="container"
          className="container align-center row-gap-s"
        >
          <h3 className="h3 text-center">What no longer gets in the way when you go custom:</h3>

          <div className="friction-grid">
            {[
              "Admin work",
              "Cross team confusion",
              "Manual logging, creating, tracking",
              "Poor client experience",
              "'Working around' your system",
              "Slow, clunky workflows",
            ].map((label) => (
              <div key={label} className="friction-cell">
                <div className="pill">
                  <span aria-hidden="true" className="red-pill-dot" />
                  <span className="font-heavy small">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* RELIABILITY CALLOUT */}
<section data-etch-element="section" className="section">
  <div data-etch-element="container" className="container">
    <div className="card row-gap-s">
      <div>
        <p className="muted">I know what you're thinking —</p>
        <h2 className="h2">"If it's not a big brand, it won't be reliable…."</h2>
      </div>

      <div>
        <p className="muted">Here's the thing (and what they don't want you to know) —</p>
        <p className="h3">
          A custom OS built specifically for your business is often <br />
          more reliable, more effective, more efficient — and costs less.
        </p>
      </div>
    </div>
  </div>
</section>


{/* IMPROVES */}
<section data-etch-element="section" className="section">
  <div data-etch-element="container" className="container row-gap-m">
    {/* Heading */}
    <div className="row-gap-xs">
      <h2 className="h2">What gets better</h2>
      <p className="muted">
        These aren’t features. They’re the systems that quietly make everything work.
      </p>
    </div>

    {/* Pills */}
    <div className="card pills-grid">
      {[
        "Automations",
        "Workflows",
        "Departments",
        "Business Logic",
        "Roles",
        "Permissions",
        "Integrations",
        "Intelligence",
      ].map((label) => (
        <div key={label} className="pill">
          <span aria-hidden="true" className="pill-dot" />
          <span className="font-heavy">{label}</span>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* WHAT'S YOUR LOGIK */}
      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="row-gap-xs container">
          <h2 className="h2">So — what's your logik?</h2>
          <p className="muted">
            Most platforms force one answer. Custom software lets you define the rules.
          </p>
        </div>

        <div
          data-etch-element="container"
          className="container stretch-column grid-2"
        >
          {[
            ["Payroll", "Bi-weekly employees, weekly contractors?"],
            ["Proposals", "Manual every time — or automated"],
            ["Onboarding", "Same flow or personalized?"],
            ["Workflow", "Change by department or deal size?"],
            ["Inventory", "Centralized counts — or real-time by location?"],
            ["Tracking", "High-level summaries — or action-level visibility?"],
          ].map(([title, subtitle]) => (
            <div key={title} className="card flex-column">
              <div className="font-heavy">{title}</div>
              <div className="muted">{subtitle}</div>
            </div>
          ))}
        </div>

        <div data-etch-element="container" className="container">
          <div data-etch-element="container" className="width-fit banner">
            <p className="h2 banner-text">
              Imagine every piece of your system built for <br />
              <span>YOUR</span> operations, <span>YOUR</span> workflow,{" "}
              <span>YOUR LOGIK</span>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="lead" className="section">
        <div data-etch-element="container" className="container">
          <div className="card row-gap-m card-strong">
            <div>
            <h2 className="h2">Get Your Version 1 for Free</h2>
            <p className="lead">
              We'll map out your needs, your business logic, and a plan for your system.
              <br />
              We'll build it out, and let you use it before deciding if it's right for you.
            </p>
            </div>
            <LeadForm />
          </div>
          
        </div>
      </section>
    </main>
  );
}