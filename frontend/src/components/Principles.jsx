import { useState } from "react";
import { principles } from "../data.js";

export default function Principles() {
  const [open, setOpen] = useState(0);
  return (
    <section id="how" className="section">
      <p className="eyebrow"><span className="sq" /> How I work</p>
      <div className="how__grid">
        <div>
          <h2 className="display">How I work.<br /><em>From idea to impact.</em></h2>
          <p className="muted" style={{ marginTop: 28 }}>Pick an area to see how I approach it.</p>
        </div>
        <div className="acc">
          {principles.map((p, n) => (
            <div key={p.label} className={"acc__item" + (open === n ? " is-open" : "")}>
              <button className="acc__head" aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
                <span>
                  <small className="kicker">{p.label}</small>
                  <span className="acc__title">{p.title}</span>
                </span>
                <span className="acc__icon" aria-hidden>{open === n ? "−" : "+"}</span>
              </button>
              <div className="acc__body">
                <div>
                  <p className="muted">{p.text}</p>
                  <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}