import { LeadForm } from "./components/LeadForm";

export default function Page() {
  return (
    <main>
      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="container row-gap-m">
          <div className="row-gap-s">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot"></span>
              <span className="small">
                Custom internal operating systems for real operations
              </span>
            </div>

            <h1 className="h1">
              Fully custom internal OS for your org. <br />
              Your Business. Your Logik.
            </h1>
          </div>

          <div className="row-gap-s">
            <p className="lead">
              No duct tape. No forcing five different tools to work together.
              When operations outgrow cookie-cutter platforms, you need a system
              built for your business — and your business only.
            </p>

            <div className="btn">
              <a href="#lead">Try V1</a>
            </div>
          </div>
        </div>

        <div data-etch-element="container" className="container grid-3">
          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot"></span>
              <span className="font-heavy small">End-to-End</span>
            </div>
            <div className="muted">From requirements → build → launch → iteration.</div>
          </div>

          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot"></span>
              <span className="font-heavy small">One-to-One</span>
            </div>
            <div className="muted">
              You have a direct, ongoing relationship with the developer.
            </div>
          </div>

          <div className="card flex-column">
            <div className="pill">
              <span aria-hidden="true" className="pill-dot"></span>
              <span className="font-heavy small">Your Logik</span>
            </div>
            <div className="muted">
              Rules, workflows, permissions, approvals — your way.
            </div>
          </div>
        </div>
      </section>

      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="container center row-gap-xs">
          <h2 className="h2 text-center">
            Your system should adapt to your business. <br />
            Most businesses have to adapt to their system.
          </h2>
        </div>

        <div data-etch-element="container" className="container align-center row-gap-s">
          <h3 className="h3">What no longer gets in the way when you go custom:</h3>

          <div className="friction-grid">
            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">Admin work</span>
              </div>
            </div>

            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">Cross team confusion</span>
              </div>
            </div>

            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">
                  Manual logging, creating, tracking
                </span>
              </div>
            </div>

            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">Poor client experience</span>
              </div>
            </div>

            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">“Working around” your system</span>
              </div>
            </div>

            <div className="friction-cell">
              <div className="pill">
                <span aria-hidden="true" className="red-pill-dot"></span>
                <span className="font-heavy small">Slow, clunky workflows</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="container">
          <div className="card row-gap-m">
            <div className="row-gap-xs">
              <p className="muted">I know what you’re thinking –</p>
              <h2 className="h2">
                “If it’s not a <span className="accent">big brand,</span> it won’t
                be reliable….”
              </h2>
            </div>

            <div className="row-gap-xs">
              <p className="muted">Here’s what they don’t want you to know –</p>
              <h2 className="h3">
                A custom OS built specifically for your business is often
                <br /> more reliable, more effective, and costs less.
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="container row-gap-xs">
          <div className="row-gap-xs">
            <h2 className="h2">What this improves</h2>
          </div>

          <div data-etch-element="container" className="card pills-grid">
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
                <span aria-hidden="true" className="pill-dot"></span>
                <span className="font-heavy">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-etch-element="section" className="section">
        <div data-etch-element="container" className="row-gap-xs container">
          <h2 className="h2">
            So — what’s your <span className="accent">LOGIK</span>?
          </h2>
          <p className="muted">
            Most platforms force one answer. Custom software lets you define the
            rules.
          </p>
        </div>

        <div data-etch-element="container" className="container stretch-column grid-2">
          <div className="card">
            <div className="h3 accent">Payroll</div>
            <div className="muted">Bi-weekly employees, weekly contractors?</div>
          </div>

          <div className="card">
            <div className="h3 accent">Proposals</div>
            <div className="muted">Manual every time — or automated</div>
          </div>

          <div className="card">
            <div className="h3 accent">Onboarding</div>
            <div className="muted">Same flow or personalized?</div>
          </div>

          <div className="card">
            <div className="h3 accent">Workflow</div>
            <div className="muted">Change by department or deal size?</div>
          </div>

          <div className="card">
            <div className="h3 accent">Inventory</div>
            <div className="muted">Centralized counts — or real-time by location?</div>
          </div>

          <div className="card">
            <div className="h3 accent">Tracking</div>
            <div className="muted">High-level summaries — or action-level visibility?</div>
          </div>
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

      <section data-etch-element="section" id="lead" className="section">
        <div data-etch-element="container" className="container">
          <div className="card card-strong row-gap-m">
            <div>
             <h2 className="h2">Get Your Version 1 for Free</h2>
             <p className="lead">
              We'll map out your needs, your business logic, and a plan for your
              system.
              <br />
              We'll build it out, and let you use it before deciding if it's
              right for you.
            </p>
          </div>
        
          
          <div className="form-wrap">
          <LeadForm />
          </div>
</div>
          </div>
          <div>
        </div>
      </section>
    </main>
  );
}
