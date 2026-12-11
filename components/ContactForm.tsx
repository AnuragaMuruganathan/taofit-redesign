"use client";

import { useRef, useState } from "react";
import { wa } from "@/lib/content";
import { WhatsApp } from "./Icons";

const TOPICS = ["Retreat in Bali", "Personal training", "Online coaching", "Something else"];

/** Sends the enquiry to Lucas through WhatsApp, the channel the original site used. */
export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const msg = String(f.get("message") || "").trim();
    if (!name || !msg) {
      setError(!name ? "Please add your name so Lucas knows who is writing." : "Please write a short message, for example the dates you have in mind.");
      (!name ? nameRef : msgRef).current?.focus();
      return;
    }
    setError("");
    const text = `Hello Lucas, I'm ${name}.\nTopic: ${topic}\n\n${msg}`;
    window.open(wa(text), "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={submit} noValidate data-r>
      <fieldset className="form__topics">
        <legend className="sr-only">What would you like to do?</legend>
        {TOPICS.map((t) => (
          <label key={t} className={t === topic ? "is-on" : undefined}>
            <input type="radio" name="topic" value={t} checked={t === topic} onChange={() => setTopic(t)} />
            {t}
          </label>
        ))}
      </fieldset>
      <label className="field">
        <span>Your name</span>
        <input ref={nameRef} name="name" autoComplete="name" required aria-invalid={error.includes("name") || undefined} />
      </label>
      <label className="field field--grow">
        <span>Message</span>
        <textarea ref={msgRef} name="message" rows={3} autoComplete="off" required aria-invalid={error.includes("message") || undefined} />
      </label>
      <div className="form__foot">
        <button className="btn btn--pink" type="submit">
          <WhatsApp /> Send on WhatsApp
        </button>
        <p className="form__err" role="alert">
          {error}
        </p>
      </div>
    </form>
  );
}
