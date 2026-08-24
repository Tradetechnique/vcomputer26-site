"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const subjects = [
  "Site web",
  "Google Ads / Social Ads",
  "Odoo / ERP",
  "PrestaShop / WordPress",
  "Amazon Vendor",
  "Marketplaces",
  "CRM sur mesure",
  "GoHighLevel",
  "IA & Automatisation",
  "Autre",
] as const;

const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom (2 caractères minimum)."),
  email: z.string().email("Adresse email invalide."),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.enum(subjects, {
    errorMap: () => ({ message: "Sélectionnez un sujet." }),
  }),
  message: z
    .string()
    .min(20, "Décrivez votre besoin en au moins 20 caractères.")
    .max(5000, "Votre message est trop long (5000 caractères maximum)."),
  website: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "Site web",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Une erreur est survenue.");
      }
      toast.success("Message envoyé !", {
        description: "On revient vers vous sous 48 h ouvrées.",
      });
      reset();
    } catch (err) {
      toast.error("Impossible d'envoyer le message", {
        description:
          err instanceof Error ? err.message : "Veuillez réessayer plus tard.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      {/* Honeypot anti-spam : invisible pour les humains, rempli par les bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir ce champ</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <Field
        label="Nom complet"
        htmlFor="name"
        required
        error={errors.name?.message}
      >
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          {...register("name")}
        />
      </Field>

      <Field
        label="Email"
        htmlFor="email"
        required
        error={errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
      </Field>

      <Field label="Téléphone" htmlFor="phone" error={errors.phone?.message}>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          {...register("phone")}
        />
      </Field>

      <Field label="Société" htmlFor="company" error={errors.company?.message}>
        <Input
          id="company"
          autoComplete="organization"
          {...register("company")}
        />
      </Field>

      <Field
        label="Sujet"
        htmlFor="subject"
        required
        error={errors.subject?.message}
        className="sm:col-span-2"
      >
        <select
          id="subject"
          aria-invalid={!!errors.subject}
          {...register("subject")}
          className={cn(
            "flex h-11 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          )}
        >
          {subjects.map((s) => (
            <option key={s} value={s} className="bg-background text-foreground">
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Votre message"
        htmlFor="message"
        required
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        <Textarea
          id="message"
          rows={6}
          placeholder="Décrivez votre projet, vos enjeux, vos délais…"
          aria-invalid={!!errors.message}
          {...register("message")}
        />
      </Field>

      <div className="sm:col-span-2 flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="text-xs text-muted-foreground">
          Vos données ne sont utilisées que pour répondre à votre demande.
        </p>
        <Button
          type="submit"
          variant="gradient"
          size="lg"
          disabled={isSubmitting}
          className="sm:min-w-[180px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Envoi…
            </>
          ) : (
            <>
              Envoyer le message
              <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

function Field({
  label,
  htmlFor,
  required,
  error,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="ml-1 text-sky-400">*</span>}
      </Label>
      {children}
      {error && (
        <p
          role="alert"
          className="text-xs text-red-400 leading-snug"
        >
          {error}
        </p>
      )}
    </div>
  );
}
