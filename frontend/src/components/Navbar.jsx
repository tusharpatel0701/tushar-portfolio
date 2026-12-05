import { useEffect, useState } from "react";
import { nav, profile } from "../data.js";

export default function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="nav__logo">{profile.firstName} {profile.lastName}</a>
      <nav className="nav__links" aria-label="Primary">
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""}>
            {n.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn btn--ghost nav__cta">Let’s talk <span aria-hidden>↗</span></a>
    </header>
  );
}
