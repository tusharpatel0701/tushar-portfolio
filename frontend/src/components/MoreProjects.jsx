import { useState } from "react";
import { projects, profile } from "../data.js";

export default function MoreProjects() {
  const more = projects.slice(4);
  const [open, setOpen] = useState(-1);

  if (more.length === 0) return null;

  return (
    <section id="projects" className="section">
      <p className="eyebrow"><span className="sq" /> More projects</p>
      <div className="acc">
        {more.map((p, n) => (
          <div key={p.id} className={"acc__item" + (open === n ? " is-open" : "")}>
            <button className="acc__head" aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
              <span>
                <small className="kicker">{p.kind} · {p.year}</small>
                <span className="acc__title">{p.title}</span>
              </span>
              <span className="acc__icon" aria-hidden>{open === n ? "−" : "+"}</span>
            </button>
            <div className="acc__body">
              <div>
                <p className="muted">{p.desc}</p>
                <ul className="chips">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.url && <a className="link" href={p.url} target="_blank" rel="noreferrer">Visit <span aria-hidden>↗</span></a>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <a className="link" style={{ display: "inline-block", marginTop: 40 }}
         href={profile.links.github} target="_blank" rel="noreferrer">
        See all projects on GitHub <span aria-hidden>↗</span>
      </a>
    </section>
  );
}