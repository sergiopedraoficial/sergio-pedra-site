"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { contactFormSchema } from "@/lib/validations/contact-form";
import { socialLinks } from "@/lib/content/social";
import { contactContent } from "@/lib/content/contact";
import type { ContactFormData } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SocialIcons } from "@/components/ui/SocialIcons";

const baseInputClassName =
  "w-full rounded-xl border-2 bg-background px-4 py-3 text-foreground transition-colors placeholder:text-muted focus:border-accent focus:outline-none";

type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

function fieldClassName(hasError: boolean) {
  return `${baseInputClassName} ${hasError ? "border-error" : "border-border"}`;
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSubmitted) return;
    const el = successRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(el, { opacity: 0, scale: 0.8, duration: 0.5, ease: "back.out(1.7)" });
    });

    return () => ctx.revert();
  }, [isSubmitted]);

  function clearFieldError(field: keyof ContactFormData) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("hp_field")) {
      return;
    }

    const raw = {
      ...Object.fromEntries(formData.entries()),
      consent: formData.get("consent") === "on",
    };
    const result = contactFormSchema.safeParse(raw);

    if (!result.success) {
      const errors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactFormData;
        if (!errors[field]) errors[field] = issue.message;
      }
      setFieldErrors(errors);
      toast.error(result.error.issues[0].message);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
        }),
      });

      const data = await response.json();

      if (!data.success) throw new Error("Falha no envio");

      setIsSubmitted(true);
    } catch {
      toast.error("Não foi possível enviar. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contato" className="bg-card">
      <div className="mx-auto max-w-3xl px-6 py-14 md:py-20">
        <SectionHeading
          title="Contato"
          subtitle="Tem interesse na mentoria ou quer falar com Sérgio Pedra? Envie uma mensagem."
        />

        {isSubmitted ? (
          <div ref={successRef} className="mt-10 flex flex-col items-center gap-3 py-6 text-center">
            <CheckCircle2 className="h-14 w-14 text-accent" aria-hidden="true" />
            <p className="font-sans text-xl font-semibold text-foreground">{contactContent.successHeading}</p>
            <p className="text-base text-muted">{contactContent.successMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-4">
            <input
              type="text"
              name="hp_field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            />
            <input
              name="name"
              placeholder="Nome"
              className={fieldClassName(Boolean(fieldErrors.name))}
              aria-invalid={Boolean(fieldErrors.name)}
              onChange={() => clearFieldError("name")}
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              className={fieldClassName(Boolean(fieldErrors.email))}
              aria-invalid={Boolean(fieldErrors.email)}
              onChange={() => clearFieldError("email")}
            />
            <textarea
              name="message"
              placeholder="Mensagem"
              rows={5}
              className={fieldClassName(Boolean(fieldErrors.message))}
              aria-invalid={Boolean(fieldErrors.message)}
              onChange={() => clearFieldError("message")}
            />
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
              <input
                type="checkbox"
                name="consent"
                className={`h-4 w-4 flex-shrink-0 cursor-pointer rounded border-2 align-middle accent-accent ${fieldErrors.consent ? "border-error ring-2 ring-error ring-offset-1 ring-offset-background" : "border-border"}`}
                aria-invalid={Boolean(fieldErrors.consent)}
                onChange={() => clearFieldError("consent")}
              />
              <span className={fieldErrors.consent ? "text-error" : ""}>
                Concordo com o tratamento dos meus dados conforme a{" "}
                <a
                  href="/politica-de-privacidade"
                  className={`underline ${fieldErrors.consent ? "text-error" : "text-accent"}`}
                >
                  Política de Privacidade
                </a>
                .
              </span>
            </label>

            <Button type="submit" disabled={isSubmitting} className="w-56">
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </Button>
          </form>
        )}

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-10">
          <p className="text-sm text-muted">{contactContent.socialCta}</p>
          <SocialIcons links={socialLinks} />
        </div>
      </div>
    </section>
  );
}
