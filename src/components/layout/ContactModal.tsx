"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";
import { business } from "@/lib/business";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full bg-transparent border-b border-brown/20 py-2 font-body text-base text-brown focus:border-slate-blue outline-none transition-colors";
const label = "block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2";

export default function ContactModal({ open, onClose }: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && status === "sent") setStatus("idle");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!data.email && !data.phone) {
      setStatus("error");
      setError("Please add an email or a phone number so Ian can get back to you.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error === "send_failed" || json.error === "not_configured" ? "" : json.error || "");
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError((err as Error).message || "");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id}-title`}
        >
          <div className="absolute inset-0 bg-brown/80 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-cream w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-sm shadow-2xl"
          >
            <div className="bg-brown px-8 py-6 flex items-center justify-between">
              <div>
                <h3 id={`${id}-title`} className="font-heading text-white text-2xl">Start a Project</h3>
                <p className="font-body text-white/60 text-sm mt-1">
                  Or call Ian directly at{" "}
                  <a href={business.phoneHref} className="underline hover:text-white">
                    {business.phoneDisplay}
                  </a>
                </p>
              </div>
              <button onClick={onClose} aria-label="Close" className="text-white/60 hover:text-white transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {status === "sent" ? (
              <div className="p-8 space-y-4" role="status">
                <h4 className="font-heading text-brown text-2xl">Thank you, your message is on its way.</h4>
                <p className="font-body text-brown/70">
                  Ian will get back to you shortly. If it&apos;s urgent, call {business.phoneDisplay}.
                </p>
                <Button variant="outline-dark" onClick={onClose}>
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="p-8 space-y-5" noValidate={false}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor={`${id}-first`} className={label}>First name *</label>
                    <input id={`${id}-first`} name="firstName" required autoComplete="given-name" className={field} />
                  </div>
                  <div>
                    <label htmlFor={`${id}-last`} className={label}>Last name</label>
                    <input id={`${id}-last`} name="lastName" autoComplete="family-name" className={field} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor={`${id}-email`} className={label}>Email</label>
                    <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} />
                  </div>
                  <div>
                    <label htmlFor={`${id}-phone`} className={label}>Phone</label>
                    <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
                  </div>
                </div>
                <div>
                  <label htmlFor={`${id}-type`} className={label}>Type of project</label>
                  <select id={`${id}-type`} name="projectType" defaultValue="" className={field}>
                    <option value="">Choose one (optional)</option>
                    {services.map((s) => (
                      <option key={s.tag} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`${id}-msg`} className={label}>Tell us about your project *</label>
                  <textarea
                    id={`${id}-msg`}
                    name="message"
                    required
                    rows={4}
                    placeholder="The house, its age, what needs doing, and roughly when"
                    className={`${field} resize-none`}
                  />
                </div>
                {/* Honeypot for bots: hidden from people and screen readers */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                {status === "error" && (
                  <p role="alert" className="font-body text-sm text-red-800 bg-red-50 border border-red-200 p-3">
                    {error || (
                      <>
                        Sorry, the message couldn&apos;t be sent. Please call{" "}
                        <a href={business.phoneHref} className="underline">{business.phoneDisplay}</a> or email{" "}
                        <a href={`mailto:${business.email}`} className="underline">{business.email}</a>.
                      </>
                    )}
                  </p>
                )}

                <div className="pt-2">
                  <Button type="submit" variant="primary" className="w-full text-center disabled:opacity-60" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send Message"}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
