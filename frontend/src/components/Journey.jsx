import { wins, timeline } from "../data.js";

export default function Journey() {
  return (
    <>
      <section id="achievements" className="section">
        <p className="eyebrow"><span className="sq" /> Recognition</p>
        <h2 className="display">Built under pressure.<br /><em>Won, and kept building.</em></h2>
        <ul className="wins">
          {wins.map((w) => (
            <li key={w.where}>
              <span className="wins__title">{w.title}</span>
              <span>
                <strong>{w.where}</strong>
                <span className="muted small" style={{ display: "block" }}>{w.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="journey" className="section">
        <p className="eyebrow"><span className="sq" /> Journey</p>
        <div className="how__grid">
          <h2 className="display">Started with code.<br /><em>Kept asking why.</em></h2>
          <ol className="tl">
            {timeline.map((t) => (
              <li key={t.when}>
                <span className="kicker">{t.when}</span>
                <h3>{t.title}</h3>
                <p className="muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}