import { useState } from "react";
import { about } from "../data.js";

export default function About() {
  const [i, setI] = useState(0);
  return (
    <section id="about" className="section about">
      <p className="eyebrow"><span className="sq" /> About</p>
      <div className="about__grid">
        <div>
          <h2 className="display">
            {about.headline[0]}<br /><em>{about.headline[1]}</em>
          </h2>
          <div className="tabs" role="tablist">
            {about.tabs.map((t, n) => (
              <button key={t.key} role="tab" aria-selected={i === n}
                className={"tab" + (i === n ? " is-on" : "")} onClick={() => setI(n)}>
                {t.key}
              </button>
            ))}
          </div>
          <p className="tabtext" key={i}>{about.tabs[i].text}</p>
        </div>
        <div className="about__right">
          <p className="lead">{about.lead}</p>
          <p className="muted">{about.body}</p>
          <dl className="stats">
            {about.stats.map((s) => (
              <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}