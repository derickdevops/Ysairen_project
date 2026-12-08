"use client";

import { useRef, useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { validateContact, type ContactErrors } from "@/lib/contact";

export function ContactForm() {
  const start = useRef<number>(0);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const payload = { ...values, startedAt: start.current };
    const result = validateContact(payload);
    setErrors(result.errors);
    if (!result.data) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(result.errors)[0]}"]`)
        ?.focus();
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) {
        setErrors(body.errors ?? {});
        throw new Error(body.error || "Unable to send your message.");
      }
      setStatus("success");
      setMessage(body.message);
      form.reset();
      start.current = Date.now();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Please check your connection and try again.",
      );
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onFocus={() => {
        if (!start.current) start.current = Date.now();
      }}
      noValidate
    >
      <div className="form-row">
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your full name"
          />
          {errors.name && (
            <span id="name-error" className="field-error">
              {errors.name}
            </span>
          )}
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@company.com"
          />
          {errors.email && (
            <span id="email-error" className="field-error">
              {errors.email}
            </span>
          )}
        </label>
      </div>
      <label>
        Subject
        <input
          name="subject"
          required
          minLength={3}
          maxLength={150}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          placeholder="What would you like to discuss?"
        />
        {errors.subject && (
          <span id="subject-error" className="field-error">
            {errors.subject}
          </span>
        )}
      </label>
      <label>
        Message
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={5000}
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell me a little about what you have in mind..."
        />
        {errors.message && (
          <span id="message-error" className="field-error">
            {errors.message}
          </span>
        )}
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-bottom">
        <span>Thoughtful conversations start here.</span>
        <button
          className="button"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <LoaderCircle className="spin" size={16} />
          ) : status === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <Send size={16} />
          )}
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
      </div>
      <p className={`form-status ${status}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
