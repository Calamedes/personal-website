// page.jsx — shared page composition used by all three directions.
// The wrapping <div className={`dir dir-${variant}`}> hands theme tokens to
// the structural primitives in directions.css. Content is identical across
// directions; only the scoped CSS changes the look.

const { useMemo } = React;

function Nav({ variant, mode, onModeChange }) {
  const S = window.SITE;
  const isDark = mode === "codex" || variant === "codex" || variant === "terminal";
  const next = isDark ? "fieldnotes" : "codex";
  return (
    <header className="nav">
      <div className="brand">
        <div className="monogram">SH</div>
        <div className="brand-name">
          Scott Harper <span className="handle">/ Calamedes</span>
        </div>
      </div>
      <nav>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#log">The Log</a></li>
          <li><a href="#craft">Frameworks</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      {onModeChange && (
        <button
          type="button"
          className="theme-toggle"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => onModeChange(next)}
        >
          <span className="tt-track">
            <span className={`tt-thumb ${isDark ? "is-dark" : "is-light"}`}>
              {isDark ? <MoonGlyph /> : <SunGlyph />}
            </span>
            <span className="tt-icon left" aria-hidden="true"><SunGlyph /></span>
            <span className="tt-icon right" aria-hidden="true"><MoonGlyph /></span>
          </span>
        </button>
      )}
    </header>);

}

function SunGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <line x1="8" y1="1.5" x2="8" y2="3" />
        <line x1="8" y1="13" x2="8" y2="14.5" />
        <line x1="1.5" y1="8" x2="3" y2="8" />
        <line x1="13" y1="8" x2="14.5" y2="8" />
        <line x1="3.4" y1="3.4" x2="4.4" y2="4.4" />
        <line x1="11.6" y1="11.6" x2="12.6" y2="12.6" />
        <line x1="3.4" y1="12.6" x2="4.4" y2="11.6" />
        <line x1="11.6" y1="4.4" x2="12.6" y2="3.4" />
      </g>
    </svg>);

}

function MoonGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>);

}

function Hero({ variant, hero = "editorial" }) {
  const S = window.SITE;
  const greeting = variant === "terminal" ? "whoami" : "Hey, I’m";
  return (
    <section className={`hero hero-${hero}`} id="about">
      <div className="container">
        <div className="eyebrow">
          <span className="dot"></span>
          <span>Available · GRC · Cybersecurity</span>
          <span style={{ marginLeft: "auto", color: "var(--ink-4)" }}>
            ☉ {new Date().getFullYear()}
          </span>
        </div>

        {hero === "manifesto" ?
        <React.Fragment>
            <h1 className="manifesto">
              Security is a problem<br />
              <em>gaming solved first.</em>
            </h1>
            <div className="tagline">
              Scott Harper<span className="sep">·</span>
              GRC Professional<span className="sep">·</span>
              <span style={{ color: "var(--accent)" }}>Calamedes</span>
            </div>
            <div className="intro intro-tight">
              <p>
                I work in cybersecurity GRC by day and write about the place where security, AI,
                and games overlap by night. The threat models behind MMORPGs and enterprise security
                are asking the same question — just in different languages.
              </p>
            </div>
          </React.Fragment> :

        <React.Fragment>
            <div className="greeting">{greeting}</div>
            <h1>
              Scott <em>Harper</em>
            </h1>
            <div className="tagline">
              GRC Professional<span className="sep">·</span>
              Writer<span className="sep">·</span>
              <span style={{ color: "var(--accent)" }}>Calamedes</span>
            </div>
            <div className="intro">
              {S.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </React.Fragment>
        }

        <div className="cta-row">
          <a className="btn accent" href="#log">
            Read the writing <span className="arrow">→</span>
          </a>
          <a className="btn ghost" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
    </section>);

}

function ParallelLog({ variant }) {
  const S = window.SITE;
  return (
    <section className="sect" id="log">
      <div className="container">
        <div className="sect-head">
          <div className="marker">
            <span className="num">§ II</span>
            <span>The Parallel Log</span>
          </div>
          <div>
            <h2>
              <em>Same person</em>, <em>different timelines</em>.
            </h2>
            <div className="head-aside" style={{ marginTop: 14 }}>
              Writing on the left. Work on the right.
            </div>
          </div>
        </div>

        <div className="log">
          {/* LEFT — Writing */}
          <div className="log-col" id="writing">
            <h3>
              <span>Writing · Calamedes on Medium</span>
              <span className="count">{S.writing.length} entries</span>
            </h3>
            {S.writing.map((w, i) =>
            <article className="log-entry" key={w.url}>
                <div className="meta">
                  <span>{w.date}</span>
                  {w.featured && <span className="pill series">Latest</span>}
                  {w.series && <span className="pill series">{w.series}</span>}
                </div>
                <a className="title" href={w.url} target="_blank" rel="noopener noreferrer">
                  {w.title}<span className="arrow">↗</span>
                </a>
                <p className="dek">{w.dek}</p>
                {w.tags && w.tags.length > 0 &&
              <div className="tags">
                    {w.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
              }
              </article>
            )}
          </div>

          {/* RIGHT — Experience */}
          <div className="log-col" id="experience">
            <h3>
              <span>Experience · Professional record</span>
              <span className="count">{S.experience.length} roles</span>
            </h3>
            {S.experience.map((x, i) =>
            <article className="log-entry" key={x.role + x.org}>
                <div className="meta">
                  <span>{x.start} — {x.end}</span>
                  {x.current && <span className="pill current">Current</span>}
                  <span style={{ color: "var(--ink-4)" }}>·</span>
                  <span>{x.org}</span>
                </div>
                <div className="title">{x.role}</div>
                <p className="dek">{x.summary}</p>
                {x.bullets && x.bullets.length > 0 &&
              <ul className="bullets">
                    {x.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
              }
                {x.tags && x.tags.length > 0 &&
              <div className="tags">
                    {x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
              }
              </article>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function Craft({ variant }) {
  const S = window.SITE;
  return (
    <section className="sect" id="craft">
      <div className="container">
        <div className="sect-head">
          <div className="marker">
            <span className="num">§ III</span>
            <span>The Toolkit</span>
          </div>
          <div>
            <h2>Frameworks I’ve <em>built</em>, <em>audited</em>, and <em>argued with</em>.</h2>
            <div className="head-aside" style={{ marginTop: 14 }}>
              Skills below; framework experience to the right of them.
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(28px, 4vw, 64px)" }}>
          <div>
            <h3 style={{
              fontFamily: "var(--font-mono)", fontSize: 11,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "var(--ink-3)", margin: "0 0 16px"
            }}>Core competencies</h3>
            <ul className="skills" style={{ padding: 0, margin: 0 }}>
              {S.skills.map((s, i) =>
              <li key={s.label}>
                  <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s.label}</span>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h3 style={{
              fontFamily: "var(--font-mono)", fontSize: 11,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "var(--ink-3)", margin: "0 0 16px"
            }}>Frameworks shipped</h3>
            <div className="frameworks">
              {S.frameworks.map((f) => <span className="fw" key={f}>{f}</span>)}
            </div>
            <div style={{
              marginTop: 28, fontFamily: "var(--font-serif)",
              fontSize: 17, lineHeight: 1.5, fontStyle: "italic",
              color: "var(--ink-2)", maxWidth: "36ch"
            }}>
              “{S.thesis.body}”
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: 10.5,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "var(--ink-3)", marginTop: 12, fontStyle: "normal"
              }}>— {S.thesis.kicker}</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function Projects({ variant }) {
  const S = window.SITE;
  return (
    <section className="sect" id="projects">
      <div className="container">
        <div className="sect-head">
          <div className="marker">
            <span className="num">§ IV</span>
            <span>Projects</span>
          </div>
          <div>
            <h2>Things I’m <em>building</em> outside the day job.</h2>
          </div>
        </div>
        {S.projects.map((p) =>
        <div className="project" key={p.name}>
            <div>
              <div className="p-meta">
                <span className="badge">{p.status}</span>
                <span>BRANN · Working name</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
            </div>
            <div style={{
            fontFamily: "var(--font-mono)", fontSize: 11,
            color: "var(--ink-3)", textAlign: "right"
          }}>
              <div>Stage 01 / Concept</div>
              <div style={{ marginTop: 6, color: "var(--ink-4)" }}>More soon.</div>
            </div>
          </div>
        )}
      </div>
    </section>);

}

function Footer({ variant, motif = "off" }) {
  const S = window.SITE;
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="ft-grid">
          <div>
            <h4>§ V — Get in touch</h4>
            <p className="ft-statement">
              Open to opportunities, collaborations, and the <em>occasional banter</em> about gaming, governance, and everything in between.
            </p>
          </div>
          <div>
            <h4>Direct</h4>
            <ul className="contact-list">
              <li><a href={S.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn — Scott Harper</a></li>
              <li><a href={S.socials.medium} target="_blank" rel="noopener noreferrer">Medium — @mscottharper</a></li>
              <li><a href={S.socials.github} target="_blank" rel="noopener noreferrer">GitHub — Calamedes</a></li>
            </ul>
          </div>
          <div>
            <h4>Page</h4>
            <ul className="nav-list">
              <li><a href="#about">About</a></li>
              <li><a href="#log">The Log</a></li>
              <li><a href="#craft">Frameworks</a></li>
              <li><a href="#projects">Projects</a></li>
            </ul>
          </div>
        </div>
        <div className="colophon">
          <div>© {new Date().getFullYear()} Scott Harper · Calamedes</div>
          <div>
            {motif === "overt" ? "// end of transmission" :
            variant === "codex" ? "Set in Newsreader & JetBrains Mono" :
            variant === "terminal" ? "// end of transmission" :
            "Field notes, vol. I"}
          </div>
        </div>
      </div>
    </footer>);

}

function Page({ variant, motif = "off", hero = "editorial", onModeChange }) {
  return (
    <div
      className={`dir dir-${variant} motif-${motif} hero-stance-${hero}`}
      data-direction={variant}
      data-motif={motif}>
      
      <Nav variant={variant} mode={variant} onModeChange={onModeChange} />
      <Hero variant={variant} hero={hero} />
      {motif === "overt" && <CalamedesBand variant={variant} />}
      <ParallelLog variant={variant} />
      <Craft variant={variant} />
      <Projects variant={variant} />
      <Footer variant={variant} motif={motif} />
      {motif === "overt" && <div className="scanlines" aria-hidden="true"></div>}
    </div>);

}

function CalamedesBand({ variant }) {
  // The "overt" motif: a small Calamedes side-B identity card between the
  // hero and the parallel log. Mono type, ascii frame, a pixel-style avatar.
  return (
    <section className="sect calamedes-band" aria-label="Calamedes side B">
      <div className="container">
        <div className="cala-frame">
          <div className="cala-corner tl">┌</div>
          <div className="cala-corner tr">┐</div>
          <div className="cala-corner bl">└</div>
          <div className="cala-corner br">┘</div>

          <div className="cala-grid">
            <div className="cala-avatar" aria-hidden="true">
              <PixelAvatar />
            </div>
            <div className="cala-body">
              <div className="cala-eyebrow">SIDE B — //calamedes</div>
              <h3 className="cala-title">
                The gamer-counterpart to the GRC professional. <em>Same critical eye. More deadpan.</em>
              </h3>
              <p className="cala-dek">
                Games have always had to design for adversarial users — players who probe,
                exploit, and push systems in ways no rule set fully anticipated. That’s also a
                pretty decent definition of a threat model. I write about the overlap.
              </p>
              <div className="cala-stats">
                <div><span className="k">RUN</span><span className="v">10 essays</span></div>
                <div><span className="k">CLASS</span><span className="v">Druid · Restoration</span></div>
                <div><span className="k">SPECIALTY</span><span className="v">Risk · Compliance · AI</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function PixelAvatar() {
  // 12×12 pixel monogram "SH" rendered as SVG rects, accent-colored.
  const grid = [
  "............",
  "............",
  "..XXX..XX.X.",
  ".X......X.X.",
  ".X......X.X.",
  "..XX....XXX.",
  "....X...X.X.",
  ".....X..X.X.",
  ".....X..X.X.",
  ".XXX...X.XX.",
  "............",
  "............"];

  const cells = [];
  grid.forEach((row, y) => {
    row.split("").forEach((c, x) => {
      if (c === "X") cells.push(<rect key={`${x},${y}`} x={x * 8} y={y * 8} width="8" height="8" fill="currentColor" />);
    });
  });
  return (
    <svg viewBox="0 0 96 96" width="96" height="96" style={{ color: "var(--accent)" }}>
      <rect x="0" y="0" width="96" height="96" fill="transparent" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      {cells}
    </svg>);

}

Object.assign(window, { CalamedesBand, PixelAvatar });

Object.assign(window, { Page, Nav, Hero, ParallelLog, Craft, Projects, Footer });