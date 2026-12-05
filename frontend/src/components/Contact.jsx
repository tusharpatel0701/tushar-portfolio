import { useState } from "react";
import { profile } from "../data.js";

const API = import.meta.env.VITE_API_URL || "";

export default function Contact() {
  const [state, setState] = useState("idle"); 

  async function onSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;          
  const data = Object.fromEntries(new FormData(form));
  setState("sending");
  try {
    const res = await fetch(`${API}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error();
    form.reset();
    setState("done");
  } catch {
    setState("error");
  }
}

  return (
    <section id="contact" className="section contact">
      <p className="eyebrow"><span className="dot" /> Open to internships, SDE and Data Analyst roles</p>
      <h2 className="display">Something great<br />starts with <em>a hello.</em></h2>

      <div className="contact__grid">
        <form onSubmit={onSubmit} className="form">
          <label>Name<input name="name" required maxLength={80} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
          <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} /></label>
          {/* honeypot: hidden field, bots bharte hain */}
          <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
          <button className="btn btn--solid" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send message"} <span aria-hidden>↗</span>
          </button>
          <p className="form__status" role="status">
            {state === "done" && "Thanks, your message is sent. I’ll reply soon."}
            {state === "error" && "Couldn’t send. Please email me directly instead."}
          </p>
        </form>

        <div className="contact__side">
          <p className="muted">Prefer email? Write to</p>
          <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
    </section>
  );
}