import { useEffect, useState } from "react";
import { profile, stats, work, expertise, wins  } from "./Portfolio";

export default function App() {
  const [theme, setTheme] = useState(
    () => (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
  );
  const [filter, setFilter] = useState("All");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const types = ["All", ...new Set(work.map((w) => w.type))];
  const shown = work.filter((w) => filter === "All" || w.type === filter);

  return (
    <>
      <header className="nav">
        <span className="pill"><i className="dot" /> Open to new opportunities</span>
        <nav>
          <a href="#work">Work <sup>[{work.length.toString().padStart(2, "0")}]</sup></a>
          <a href="#expertise">Expertise <sup>[{expertise.length.toString().padStart(2, "0")}]</sup></a>
          <a href="#wins">Impact</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="toggle" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "☾" : "☀"}
        </button>
      </header>

      <main>
        <section className="hero">
          <h1 aria-label={`${profile.first} ${profile.last}`}>
            <span className="outline">{profile.first}</span> <span>{profile.last}</span>
          </h1>
          <div className="hero-row">
            <div>
              <h2>{profile.role}</h2>
              <p className="lead">
                {profile.intro.map((p, i) =>
                  Array.isArray(p) ? <b key={i}>{p.join(", ")}</b> : p
                )}.
              </p>
              <a className="btn ghost" href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
            </div>
            <ul className="elsewhere">
              <li className="muted">// elsewhere</li>
              {profile.links.map((l) => (
                <li key={l.name}><a href={l.url} target="_blank" rel="noreferrer">{l.name}<span>↗</span></a></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="stats">
          {stats.map((s) => (
            <div key={s.text}>
              <div><strong>{s.big}</strong> <span>{s.unit}</span></div>
              <p>{s.text}</p>
            </div>
          ))}
        </section>

        <section id="work" className="block">
          <div className="ghost-title" aria-hidden>PORTFOLIO</div>
          <h2 className="title">selected work</h2>
          <div className="tabs">
            {types.map((t) => (
              <button key={t} className={t === filter ? "on" : ""} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>
          <div className="work">
            {shown.map((w) => (
              <article key={w.title}>
                <div className="meta"><span>{w.type}</span><span>{w.period}</span></div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <div className="tags">{w.tags.map((t) => <em key={t}>{t}</em>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" className="block">
          <h2 className="title">expertise</h2>
          <div className="grid4">
            {expertise.map((g) => (
              <div key={g.group}>
                <h4>{g.group}</h4>
                <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="wins" className="block">
          <h2 className="title">impact</h2>
          <ul className="wins">{wins.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>

        <section id="contact" className="block contact">
          <h2 className="title">let’s talk</h2>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="muted">{profile.phone} · Hyderabad, India</p>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {profile.first} {profile.last}</footer>
    </>
  );
}
