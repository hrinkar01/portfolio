import GallerySection from "./components/GallerySection";
import HeroAnimated from "./components/HeroAnimated";
import SkillsInteractive from "./components/SkillsInteractive";
import PullRequestsList from "./components/PullRequestsList";
import ContactSection from "./components/ContactSection";
import ShellTalkShowcase from "./components/ShellTalkShowcase";

export default function Home() {
  return (
    <div className="portfolio-wrapper">
      {/* Fullscreen Hero Landing Area (Sticky pinned underneath while content slides over it) */}
      <section id="hero" className="hero-fullscreen">
        <div className="hero-fullscreen-inner">
          {/* Header */}
          <header className="nav-header">
            <div className="logo">
              <span>~/</span>hrinkar
            </div>

            {/* Social Icons top-right */}
            <div className="nav-socials">
              <a
                href="https://github.com/hrinkar01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/hrinkar-bothra-360093308/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </header>

          {/* Dynamic Animated Hero Section */}
          <HeroAnimated />

          {/* Scroll Cue to hint scrolling below */}
          <div className="hero-scroll-cue">
            <a href="#skills" aria-label="Scroll to Skills">
              <span className="scroll-cue-text">EXPLORE WORK</span>
              <span className="scroll-cue-arrow">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* Content Sheet — Glides smoothly over the Hero on scroll */}
      <main className="content-sheet">
        <div className="content-sheet-inner">
          <div className="content-sheet-handle" aria-hidden="true" />

          {/* Skills Section */}
          <section id="skills" className="section">
            <h2 className="section-title">01. Skills &amp; Technologies</h2>
            <SkillsInteractive />
          </section>

          {/* Projects Section */}
          <section id="projects" className="section">
            <h2 className="section-title">02. Featured Projects</h2>

            <div className="projects-bento">
              {/* Flagship Hero Card: ShellTalk — Terminal-first P2P E2EE Messenger */}
              <ShellTalkShowcase sourceHref="https://github.com/hrinkar01/shelltalk" />

              {/* Flagship Card: AXION — Autonomous AI Cyber Deception Framework */}
              <article className="project-card project-card-featured">
                <div className="featured-card-header">
                  <div className="featured-title-wrap">
                    <span className="project-subhead">
                      <span className="kicker-pulse-dot" />
                      CYBERSECURITY &amp; AI DECEPTION · ASGI GATEWAY
                    </span>
                    <h3 className="featured-title">AXION — Autonomous AI Cyber Deception Honeynet</h3>
                  </div>
                  <span className="project-badge highlight-badge">
                    🛡️ ACTIVE CYBER DECEPTION
                  </span>
                </div>

                <p className="project-lead">
                  Autonomous AI cyber deception honeynet and ASGI gateway built on Python 3.10+. Replaces predictable firewall rejections with hyper-realistic generative server illusions, socket tarpits, and canary honeytokens to exhaust attacker compute and capture true forensic attribution.
                </p>

                <div className="featured-content-split">
                  <ul className="project-bullets">
                    <li>
                      <strong>Asynchronous Socket Tarpit:</strong> Streams convincing HTTP 200 OK illusions line-by-line over 15+ seconds to exhaust automated scanner concurrency pools (sqlmap, ffuf, Nuclei).
                    </li>
                    <li>
                      <strong>Canary Honeytoken Vault:</strong> Seeds dormant cloud credentials (AWS IAM, GitHub PAT, Stripe, JWT) into responses to capture residential ISP IPs when tested externally.
                    </li>
                    <li>
                      <strong>In-Memory Anti-DoS Cache:</strong> Serves repeated botnet sweeps in &lt;0.20ms at $0 LLM cost via local Ollama inference and 1-line <code>AxionShield</code> ASGI middleware.
                    </li>
                  </ul>

                  <div className="featured-metrics-card">
                    <div className="metric-box">
                      <span className="metric-num">&lt;0.20ms</span>
                      <span className="metric-label">Anti-DoS Cache Hit</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-num">15s+</span>
                      <span className="metric-label">Async Socket Tarpit</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-num">$0 Cost</span>
                      <span className="metric-label">Local Ollama Engine</span>
                    </div>
                  </div>
                </div>

                <div className="project-card-footer">
                  <div className="project-tags">
                    <span className="tag highlight-tag">Python 3.10+</span>
                    <span className="tag highlight-tag">ASGI / FastAPI</span>
                    <span className="tag">Ollama LLM</span>
                    <span className="tag">Canary Honeytokens</span>
                    <span className="tag">Docker</span>
                    <span className="tag">Cybersecurity</span>
                  </div>
                  <div className="project-links">
                    <a
                      href="https://github.com/hrinkar01/axion"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-action-btn primary"
                    >
                      View Source ↗
                    </a>
                  </div>
                </div>
              </article>

              {/* Dual Projects Subgrid: ResQ & REWIND */}
              <div className="projects-subgrid">
                {/* Project 2: ResQ — SIH '25 National Winner */}
                <article className="project-card subgrid-card">
                  <div className="card-content-top">
                    <div className="project-header-top">
                      <div>
                        <span className="project-subhead">FLAGSHIP IOT · HARDWARE EDITION</span>
                        <h3 className="subgrid-card-title">ResQ — IoT Disaster Emergency Network</h3>
                      </div>
                      <span className="project-badge highlight-badge">🏆 SIH &apos;25 WINNER</span>
                    </div>
                    <p className="project-lead">
                      National award-winning zero-internet disaster emergency fabric engineered for active crisis zones. Combines decentralized mesh telemetry, long-range LoRa radio networks, and on-device offline multilingual AI.
                    </p>

                    <div className="project-glance" aria-label="How ResQ works">
                      <div className="project-glance-head">
                        <span className="project-glance-eyebrow">HOW IT WORKS</span>
                        <span className="project-glance-meta">works with zero internet</span>
                      </div>
                      <ol className="project-glance-steps">
                        <li>
                          <span className="project-glance-num">01</span>
                          <strong>Sensor nodes</strong>
                          <small>gas + hazard data</small>
                        </li>
                        <li>
                          <span className="project-glance-num">02</span>
                          <strong>Mesh + LoRa</strong>
                          <small>relay across zones</small>
                        </li>
                        <li>
                          <span className="project-glance-num">03</span>
                          <strong>Field terminal</strong>
                          <small>offline AI triage</small>
                        </li>
                      </ol>
                    </div>

                    <ul className="project-bullets">
                      <li>
                        <strong>Resilient Mesh Radio Fabric:</strong> Hybrid ESP-Mesh and LoRa protocol maintaining multi-hop communication across zero-internet disaster perimeters.
                      </li>
                      <li>
                        <strong>Distributed Environmental Telemetry:</strong> Autonomous edge sensor nodes for continuous telemetry, toxic hazard detection, and automated alerts.
                      </li>
                      <li>
                        <strong>Decentralized LLM Terminal:</strong> Raspberry Pi field terminal running on-device multilingual LLM inference (Hindi, English, Tamil) for real-time triage.
                      </li>
                    </ul>
                  </div>
                  <div className="card-content-bottom">
                    <div className="project-tags">
                      <span className="tag highlight-tag">ESP32 &amp; ESP-Mesh</span>
                      <span className="tag highlight-tag">Long-Range LoRa</span>
                      <span className="tag">Raspberry Pi</span>
                      <span className="tag">Python</span>
                      <span className="tag">Local LLM</span>
                    </div>
                    <div className="project-links">
                      <a href="#gallery" className="proj-action-btn primary">
                        View in Gallery ↗
                      </a>
                    </div>
                  </div>
                </article>

                {/* Project 3: REWIND */}
                <article className="project-card subgrid-card">
                  <div className="card-content-top">
                    <div className="project-header-top">
                      <div>
                        <span className="project-subhead">SYSTEMS &amp; TOOLING</span>
                        <h3 className="subgrid-card-title">REWIND — Time-Travel Debugger</h3>
                      </div>
                      <span className="project-badge">SYSTEMS TOOL</span>
                    </div>
                    <p className="project-lead">
                      High-speed deterministic debugging engine that records memory execution state snapshots, allowing developers to visually scrub backward through code execution history to isolate root causes.
                    </p>

                    <div className="project-glance" aria-label="How REWIND works">
                      <div className="project-glance-head">
                        <span className="project-glance-eyebrow">HOW IT WORKS</span>
                        <span className="project-glance-meta">debug backwards</span>
                      </div>
                      <ol className="project-glance-steps">
                        <li>
                          <span className="project-glance-num">01</span>
                          <strong>Record</strong>
                          <small>capture state history</small>
                        </li>
                        <li>
                          <span className="project-glance-num">02</span>
                          <strong>Rewind</strong>
                          <small>scrub back in time</small>
                        </li>
                        <li>
                          <span className="project-glance-num">03</span>
                          <strong>Fix</strong>
                          <small>patch live, no restart</small>
                        </li>
                      </ol>
                    </div>

                    <ul className="project-bullets">
                      <li>
                        <strong>Sub-Millisecond State Diffing:</strong> Recursive differential state analyzer detecting added, modified, and removed variables across nested structures in &lt; 0.001s.
                      </li>
                      <li>
                        <strong>Hot-Code In-Memory Sandbox:</strong> Browser-driven execution sandbox to patch and test multi-line runtime fixes in 0.5ms without restarting the program.
                      </li>
                      <li>
                        <strong>Polyglot CLI &amp; Process Tracing:</strong> Zero-config tracing for Python, Rust, C++, Go, and Docker workloads with live panic capture.
                      </li>
                    </ul>
                  </div>
                  <div className="card-content-bottom">
                    <div className="project-tags">
                      <span className="tag highlight-tag">Python</span>
                      <span className="tag highlight-tag">Systems Programming</span>
                      <span className="tag">Concurrency</span>
                      <span className="tag">Sockets</span>
                      <span className="tag">CLI</span>
                    </div>
                    <div className="project-links">
                      <a
                        href="https://github.com/hrinkar01/rewind"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proj-action-btn primary"
                      >
                        View Source ↗
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Open Source Contributions Section */}
          <section id="opensource" className="section">
            <h2 className="section-title">03. Open Source Contributions</h2>
            <div className="oss-card">
              <div className="oss-header">
                <div className="oss-org-badge">
                  <span className="oss-org-logo">🛡️</span>
                  <span className="oss-org-name">OWASP — Bug Logging Tool (BLT)</span>
                </div>
                <span className="oss-status-pill">● Active Contributor</span>
              </div>

              <p className="oss-lead-desc">
                Actively contributing to the OWASP Bug Logging Tool (BLT) ecosystem — a global cybersecurity platform enabling ethical hackers, pentesters, and organizations to report, verify, and track security vulnerabilities.
              </p>

              <PullRequestsList />

              <div className="oss-footer-actions">
                <div className="oss-links-row">
                  <a href="https://git.owaspblt.org/BLT" target="_blank" rel="noopener noreferrer">
                    OWASP/BLT &rarr;
                  </a>
                  <a href="https://github.com/OWASP/BLT/commits?author=hrinkar01" target="_blank" rel="noopener noreferrer">
                    My Commits &rarr;
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <GallerySection />

          {/* Contact Section & Integrated Footer */}
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
