import { projects } from "../data.js";

const FEATURED = 5;

function Frame({ p }) {
  const host = p.url ? p.url.replace("https://", "") : "in development";

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="frame">
      <div className="frame__bar"><i /><i /><i /><span>{host}</span></div>

      {p.video ? (
        <div className="frame__screen" style={{ position: "relative" }}>
          <video
            src={p.video}
            poster={p.poster}
            autoPlay={!reduceMotion}
            controls={reduceMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${p.title} walkthrough`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              background: "#000",
            }}
          />
        </div>
      ) : (
        <div className="frame__screen">
          <img src={`/projects/${p.id}.png`} alt={`${p.title} screenshot`} loading="lazy"
            onError={(e) => (e.currentTarget.style.display = "none")} />
          <span className="frame__name">{p.title}</span>
        </div>
      )}
    </div>
  );
}

export default function Work() {
  const featured = projects.slice(0, FEATURED);

  return (
    <section id="work" className="section">
      <p className="eyebrow"><span className="sq" /> Selected work</p>
      <h2 className="display">Ideas are a start.<br /><em>This is the work.</em></h2>

      <div className="projects">
        {featured.map((p, n) => (
          <article key={p.id} className={"project" + (n % 2 ? " project--flip" : "")}>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><Frame p={p} /></a>
            ) : <Frame p={p} />}
            <div className="project__text">
              <p className="kicker">{p.kind} · {p.year}</p>
              <h3>{p.title}<small>{p.sub}</small></h3>
              <p className="muted">{p.desc}</p>
              <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              {p.url
                ? <a className="link" href={p.url} target="_blank" rel="noreferrer">{p.cta || "Visit live site"} <span aria-hidden>↗</span></a>
                : <span className="muted small">Link coming soon</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}