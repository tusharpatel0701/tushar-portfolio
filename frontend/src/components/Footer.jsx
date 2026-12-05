import { profile } from "../data.js";

export default function Footer() {
  const links = [
    ["GitHub", profile.links.github],
    ["LinkedIn", profile.links.linkedin],
    ["LeetCode", profile.links.leetcode],
    ["CodeChef", profile.links.codechef],
  ];
  return (
    <footer className="footer">
      <span className="footer__logo">{profile.firstName} {profile.lastName}.</span>
      <nav aria-label="Social">
        {links.map(([n, h]) => (
          <a key={n} href={h} target="_blank" rel="noreferrer">{n} ↗</a>
        ))}
      </nav>
      <a href="#top" className="footer__top" aria-label="Back to top">↑</a>
      <p className="footer__copy">© 2026 Tushar Patel · Greater Noida, India</p>
    </footer>
  );
}