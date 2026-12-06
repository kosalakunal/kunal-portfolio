import { useEffect, useState } from "react";
import { profile, stats, experience, work, expertise, wins, education } from "./Portfolio";

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* storage unavailable, fall through */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#impact", label: "Impact" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // mailto: does nothing on devices with no mail app, so also copy the address.
  const onMailClick = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard blocked; mailto still tries to open */
    }
  };

  const links = profile.links.filter((l) => l.url);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <span className="pill"><i className="dot" aria-hidden="true" /><span className="long">Open to new opportunities</span><span className="short">Open to work</span></span>

        <nav aria-label="Primary" className={menuOpen ? "open" : ""} id="primary-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "☾" : "☀"}
          </button>
          <button
            className="icon-btn menu-btn"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <h1 aria-label={`${profile.first} ${profile.last}`}>
            <span className="outline" aria-hidden="true">{profile.first}</span>{" "}
            <span aria-hidden="true">{profile.last}</span>
          </h1>
          <div className="hero-row">
            <div>
              <h2>{profile.role}</h2>
              <p className="lead">
                {profile.intro.map((p, i) =>
                  Array.isArray(p) ? <b key={i}>{p.join(", ")}</b> : <span key={i}>{p}</span>
                )}.
              </p>
              <div className="cta">
                <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Download resume</a>
                <a className="btn ghost" href="#contact">Get in touch</a>
              </div>
            </div>
            <ul className="elsewhere">
              <li className="muted">Find me on</li>
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.url} target="_blank" rel="noreferrer">{l.name}<span aria-hidden="true">↗</span></a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} onClick={onMailClick}>Email<span aria-hidden="true">↗</span></a>
              </li>
            </ul>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          {stats.map((s) => (
            <div key={s.text}>
              <div><strong>{s.big}</strong> <span>{s.unit}</span></div>
              <p>{s.text}</p>
            </div>
          ))}
        </section>

        <section id="work" className="block">
          <h2 className="title">Selected work</h2>
          <p className="muted section-note">
            {experience.title} at {experience.company}, {experience.period}. {experience.place}.
          </p>
          <div className="work">
            {work.map((w) => (
              <article key={w.title}>
                <div className="meta"><span>{w.role}</span><span>{w.period}</span></div>
                <h3>{w.title}</h3>
                <p className="desc">{w.desc}</p>
                <ul className="points">
                  {w.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <ul className="tags" aria-label="Technologies">
                  {w.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" className="block">
          <h2 className="title">Expertise</h2>
          <div className="grid4">
            {expertise.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="impact" className="block">
          <h2 className="title">Impact</h2>
          <ul className="wins">{wins.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>

        <section id="education" className="block">
          <h2 className="title">Education</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.title}>
                <div>
                  <h3>{e.title}</h3>
                  <p className="muted">{e.school}</p>
                </div>
                <span className="muted">{e.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="block contact">
          <h2 className="title">Let’s talk</h2>
          <p className="lead">I’m open to frontend and Power Platform roles. The fastest way to reach me is email.</p>
          <a className="mail" href={`mailto:${profile.email}`} onClick={onMailClick}>{profile.email}</a>
          <div className="cta">
            <button className="btn" onClick={copyEmail}>Copy email</button>
            <a className="btn ghost" href={profile.resume} target="_blank" rel="noreferrer">Download resume</a>
          </div>
          <p className="muted loc">{profile.location}</p>
        </section>
      </main>

      <div className={`toast${copied ? " show" : ""}`} role="status" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </div>

      <footer>© {new Date().getFullYear()} {profile.first} {profile.last}</footer>
    </>
  );
}
