"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Check, Copy, Loader2 } from "lucide-react";
import { EMAIL, FACEBOOK_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, WEB3FORMS_KEY } from "@/lib/data";
import { useLang } from "@/lib/lang";

const socials = [
  { label: { en: "Resume", bn: "জীবনবৃত্তান্ত" }, href: RESUME_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Facebook", href: FACEBOOK_URL },
];

/** Kept out of the schema so a visible error changes language with the page. */
const errorText = {
  name: { en: "Your name needs at least 2 letters", bn: "নাম কমপক্ষে ২ অক্ষরের হতে হবে" },
  email: { en: "Enter a valid email address", bn: "সঠিক ইমেইল দিন" },
  message: { en: "Your message needs at least 10 characters", bn: "মেসেজ কমপক্ষে ১০ অক্ষরের হতে হবে" },
};

const formSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  message: z.string().trim().min(10).max(2000),
  website: z.string().optional(), // honeypot
});

type FormValues = z.infer<typeof formSchema>;

/** Opens the visitor's own mail app with what they already wrote. */
function openMailApp({ name, message }: FormValues) {
  const subject = encodeURIComponent(`Portfolio: ${name}`);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
}

export function Contact() {
  const { t } = useLang();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t({ en: "Could not copy", bn: "কপি করা যায়নি" }), { description: EMAIL });
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (values.website) return; // honeypot: a bot filled the hidden field
    if (!WEB3FORMS_KEY) {
      openMailApp(values);
      toast.info(t({ en: "Opening your mail app", bn: "আপনার mail app খুলছে" }), {
        description: t({ en: `If it does not open, write to ${EMAIL}`, bn: `না খুললে সরাসরি লিখুন: ${EMAIL}` }),
        duration: 10000,
      });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio: ${values.name}`,
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error("Request failed");
      toast.success(t({ en: "Message sent!", bn: "মেসেজ পাঠানো হয়েছে!" }), {
        description: t({ en: "Thank you. I'll reply soon.", bn: "ধন্যবাদ, শীঘ্রই রিপ্লাই দেব ইনশাআল্লাহ।" }),
      });
      reset();
    } catch {
      toast.error(t({ en: "Message not sent", bn: "মেসেজ পাঠানো যায়নি" }), {
        description: t({
          en: "Your text is still here. You can send it from your own mail app.",
          bn: "আপনার লেখাটা হারায়নি। নিজের mail app থেকে পাঠাতে পারেন।",
        }),
        duration: 12000,
        action: {
          label: t({ en: "Send by email", bn: "Email করুন" }),
          onClick: () => openMailApp(values),
        },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="on-dark bg-paddy py-20 text-white md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="section-title">{t({ en: "Let's talk", bn: "চলুন কথা বলি" })}</h2>
          <p className="mt-5 max-w-[32rem] text-lg text-white/85">
            {t({
              en: "A new project, a creative idea or an opportunity: whatever you'd like to talk about, just say hello.",
              bn: "নতুন project, creative idea বা কোনো opportunity, যেকোনো কিছু নিয়ে কথা বলতে চাইলে সালাম দিয়ে দিন।",
            })}
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block break-all text-[clamp(1.3rem,2.6vw,1.9rem)] font-semibold text-sprout underline decoration-1 underline-offset-8 hover:decoration-[3px]"
          >
            {EMAIL}
          </a>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="btn border border-white/40 hover:bg-white hover:text-[#0c2b20]"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span aria-live="polite">{copied ? t({ en: "Copied", bn: "কপি হয়েছে" }) : t({ en: "Copy email", bn: "Email কপি করুন" })}</span>
            </button>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/40 hover:bg-white hover:text-[#0c2b20]"
            >
              {t({ en: "Write in Gmail", bn: "Gmail-এ লিখুন" })}
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-7">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {t(s.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register("website")}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-medium">
                {t({ en: "Your name", bn: "আপনার নাম" })}
              </label>
              <input
                id="name"
                maxLength={80}
                autoComplete="name"
                className="field"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                {...register("name")}
              />
              {errors.name && (
                <p id="name-error" className="mt-1.5 text-base text-sprout">
                  {t(errorText.name)}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-medium">
                {t({ en: "Email", bn: "ইমেইল" })}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="field"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-base text-sprout">
                  {t(errorText.email)}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block font-medium">
                {t({ en: "Message", bn: "মেসেজ" })}
              </label>
              <textarea
                id="message"
                maxLength={2000}
                rows={5}
                placeholder={t({ en: "What would you like to talk about?", bn: "কী নিয়ে কথা বলতে চান?" })}
                className="field resize-y"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                {...register("message")}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-base text-sprout">
                  {t(errorText.message)}
                </p>
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn mt-6 bg-sprout text-[#0c2b20] hover:bg-white disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {submitting ? t({ en: "Sending…", bn: "পাঠানো হচ্ছে…" }) : t({ en: "Send message", bn: "মেসেজ পাঠান" })}
          </button>
        </form>
      </div>
    </section>
  );
}
