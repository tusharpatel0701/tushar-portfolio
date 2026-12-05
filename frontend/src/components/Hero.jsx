import { profile } from "../data.js";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__meta hero__meta--left">
        <span className="dot" /> Java Developer · Data Science Student
      </div>
      <div className="hero__meta hero__meta--right">Based in India</div>

      {}
      <div className="hero__photo" aria-hidden>
        <img src="/photo.jpg" alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
      </div>

      <div className="hero__body">
        <h1 className="hero__name">
          {profile.firstName} <em>{profile.lastName}</em>
        </h1>
        <p className="hero__tag">
          {profile.tagline[0]}<br />{profile.tagline[1]}
        </p>
        <div className="hero__cta">
          <a href="#work" className="btn btn--solid">Explore my work <span aria-hidden>↓</span></a>
          <a href="#contact" className="link">Start a conversation <span aria-hidden>↗</span></a>
        </div>
      </div>

      <div className="hero__foot">
        <span>Scroll to discover ↓</span>
        <span>Winner · AI Global Summit 2026</span>
        <span>SIH 2025 Grand Finalist</span>
      </div>
    </section>
  );
}
