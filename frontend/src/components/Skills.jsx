import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow"><span className="sq" /> Skills</p>
      <h2 className="display">What I build with.<br /><em>Backend first.</em></h2>

      <ul className="skills">
        {skills.map((s) => (
          <li key={s.group}>
            <h3>{s.group}</h3>
            <ul className="chips chips--lg">
              {s.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}