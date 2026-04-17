"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Clock,
  SendHorizontal,
  UserRound,
} from "lucide-react";
import secondSliderImage from "../../public/images/Home/second_slider.jpg";
import PageHeader from "../components/PageHeader";
import { contactContent } from "./contactData";

type FormState = { name: string; email: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const iconMap = { mail: Mail, phone: Phone, mapPin: MapPin, clock: Clock };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export default function ContactForm() {
  const toastTimerRef = useRef<number | null>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => () => { if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current); }, []);

  const triggerToast = () => {
    setShowToast(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setShowToast(false), 4200);
  };

  const validate = (): FormErrors => {
    const v: FormErrors = {};
    if (!form.name.trim()) v.name = contactContent.fields.name.emptyError;
    else if (form.name.trim().length < 2) v.name = contactContent.fields.name.shortError;
    if (!form.email.trim()) v.email = contactContent.fields.email.emptyError;
    else if (!EMAIL_REGEX.test(form.email.trim())) v.email = contactContent.fields.email.invalidError;
    if (!form.message.trim()) v.message = contactContent.fields.message.emptyError;
    else if (form.message.trim().length < 15) v.message = contactContent.fields.message.shortError;
    return v;
  };

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: undefined }));
    setStatus("idle");
    setServerMessage("");
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setShowToast(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) {
      setStatus("error");
      setServerMessage(contactContent.status.invalidForm);
      triggerToast();
      return;
    }
    setStatus("submitting");
    try {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("success");
      setServerMessage(contactContent.status.successMessage);
      setForm({ name: "", email: "", message: "" });
      triggerToast();
    } catch {
      setStatus("error");
      setServerMessage(contactContent.status.failureMessage);
      triggerToast();
    }
  };

  const fieldClass = (field: keyof FormState) =>
    `block w-full rounded-[1.25rem] border bg-slate-50/80 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-400 ring-2 ring-red-100 focus:border-red-500"
        : "border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
    } focus:bg-white focus:shadow-[0_12px_32px_rgba(79,70,229,0.10)]`;

  return (
    <main className="overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.10),transparent_30%),linear-gradient(180deg,#f5f8ff_0%,#fbfdff_50%,#eef4ff_100%)]">
      <PageHeader
        title={contactContent.title}
        description={contactContent.description}
        image={secondSliderImage}
      />

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className={`fixed right-4 top-20 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border px-5 py-4 text-sm shadow-2xl backdrop-blur-xl sm:right-6 ${
              status === "success"
                ? "border-emerald-400 bg-emerald-500/95 text-white"
                : "border-rose-400 bg-rose-500/95 text-white"
            }`}
            role="status"
            aria-live="polite"
          >
            <p className="font-semibold">
              {status === "success" ? contactContent.status.successTitle : contactContent.status.errorTitle}
            </p>
            <p className="mt-1 leading-6">{serverMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/80 shadow-[0_30px_90px_rgba(99,102,241,0.10)] backdrop-blur">
          <div className="grid lg:grid-cols-[1fr_1.4fr]">

            {/* ── Left: Contact Info ── */}
            <div className="relative overflow-hidden bg-[linear-gradient(145deg,#1e1b4b_0%,#312e81_40%,#1e3a5f_100%)] p-8 sm:p-10 lg:p-12">
              {/* Decorative blobs */}
              <div className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />

              <div className="relative">
                <motion.p {...fadeUp(0.05)} className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-300">
                  {contactContent.info.eyebrow}
                </motion.p>
                <motion.h2 {...fadeUp(0.1)} className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {contactContent.info.heading}
                </motion.h2>
                <motion.p {...fadeUp(0.15)} className="mt-4 text-sm leading-7 text-indigo-200">
                  {contactContent.info.subtext}
                </motion.p>

                {/* Info items */}
                <div className="mt-10 space-y-5">
                  {contactContent.info.details.map((item, i) => {
                    const Icon = iconMap[item.icon as keyof typeof iconMap];
                    return (
                      <motion.div
                        key={item.label}
                        {...fadeUp(0.2 + i * 0.07)}
                        className="flex items-start gap-4"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-indigo-200 ring-1 ring-white/10">
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-white">{item.value}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Decorative dots */}
                <div className="mt-14 flex gap-2">
                  {[...Array(3)].map((_, i) => (
                    <span
                      key={i}
                      className="h-2 w-2 rounded-full bg-indigo-400/60"
                      style={{ opacity: 1 - i * 0.25 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="p-8 sm:p-10 lg:p-12">
              <motion.div {...fadeUp(0.05)}>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
                  {contactContent.formEyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  {contactContent.formTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500">{contactContent.formDescription}</p>
              </motion.div>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                {/* Name */}
                <motion.div {...fadeUp(0.1)}>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-800">
                    {contactContent.fields.name.label}
                  </label>
                  <div className="relative mt-2">
                    <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.9} />
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder={contactContent.fields.name.placeholder}
                      className={`${fieldClass("name")} pl-11`}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                  </div>
                  {errors.name && <p id="name-error" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                </motion.div>

                {/* Email */}
                <motion.div {...fadeUp(0.15)}>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                    {contactContent.fields.email.label}
                  </label>
                  <div className="relative mt-2">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" strokeWidth={1.9} />
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder={contactContent.fields.email.placeholder}
                      className={`${fieldClass("email")} pl-11`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                  </div>
                  {errors.email && <p id="email-error" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                </motion.div>

                {/* Message */}
                <motion.div {...fadeUp(0.2)}>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800">
                    {contactContent.fields.message.label}
                  </label>
                  <div className="relative mt-2">
                    <MessageSquareText className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-slate-400" strokeWidth={1.9} />
                    <textarea
                      id="message"
                      rows={6}
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder={contactContent.fields.message.placeholder}
                      className={`${fieldClass("message")} min-h-[160px] resize-y pl-11`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                  </div>
                  {errors.message && <p id="message-error" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
                </motion.div>

                {/* Submit */}
                <motion.div {...fadeUp(0.25)}>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[1.25rem] bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-200/50 hover:shadow-lg disabled:opacity-60 sm:w-auto"
                  >
                    <SendHorizontal className="h-4 w-4" strokeWidth={2} />
                    {status === "submitting" ? contactContent.status.submitting : contactContent.status.submit}
                  </button>
                </motion.div>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
