"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Cavalier, Fiche, FicheCorps, FicheTete } from "@/components/fiche";
import { cn } from "@/lib/utils";

// Les besoins proposés dans la liste : d'abord les formats d'accompagnement,
// puis les sujets précis. L'API accepte tout libellé de 1 à 100 caractères.
const besoinsFormats = [
  "Diagnostic IA & métier",
  "Ingénieur déployé dans mon équipe",
  "Pilotage de projet",
  "Formation de mon équipe",
] as const;

const besoinsSujets = [
  "Vendre en ligne (site, boutique, marketplaces)",
  "Trouver des clients (publicité, CRM)",
  "Piloter mon activité (ERP, logiciel métier)",
  "Agents et outils IA",
  "Autre",
] as const;

const subjects = [...besoinsFormats, ...besoinsSujets] as const;

const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom (2 caractères minimum)."),
  email: z
    .string()
    .min(1, "Indiquez votre adresse email.")
    .email("Cette adresse email n’est pas valide. Exemple : nom@societe.fr"),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.enum(subjects, {
    errorMap: () => ({ message: "Choisissez un besoin dans la liste." }),
  }),
  message: z
    .string()
    .min(20, "Décrivez votre situation en 20 caractères minimum.")
    .max(5000, "Le texte dépasse 5000 caractères. Raccourcissez-le."),
  website: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

/**
 * Le formulaire de contact est une fiche jaune vierge : celle du visiteur.
 * Les intitulés sont imprimés, les réponses s'écrivent au stylo bleu.
 */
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
      subject: "Diagnostic IA & métier",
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
      toast.success("Demande envoyée", {
        description: "On revient vers vous sous 48\u00A0h ouvrées.",
      });
      reset();
    } catch (err) {
      toast.error("La demande n’est pas partie", {
        description:
          err instanceof Error
            ? `${err.message} Vous pouvez aussi écrire à contact@vcomputer26.com.`
            : "Réessayez dans un instant, ou écrivez à contact@vcomputer26.com.",
      });
    }
  };

  return (
    <Fiche papier="jaune" large>
      <FicheTete>
        <Cavalier />
        <h3 className="t-tete">Votre dossier</h3>
      </FicheTete>
      <FicheCorps>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2"
        >
          {/* Honeypot anti-spam : invisible pour les humains, rempli par les bots. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          >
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
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-erreur" : undefined}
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
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-erreur" : undefined}
              {...register("email")}
            />
          </Field>

          <Field
            label="Téléphone"
            htmlFor="phone"
            error={errors.phone?.message}
          >
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              {...register("phone")}
            />
          </Field>

          <Field
            label="Société"
            htmlFor="company"
            error={errors.company?.message}
          >
            <Input
              id="company"
              autoComplete="organization"
              {...register("company")}
            />
          </Field>

          <Field
            label="Votre besoin"
            htmlFor="subject"
            required
            error={errors.subject?.message}
            className="sm:col-span-2"
          >
            <select
              id="subject"
              className="champ"
              aria-required="true"
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "subject-erreur" : undefined}
              {...register("subject")}
            >
              <optgroup label="Un format d’accompagnement">
                {besoinsFormats.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Un sujet précis">
                {besoinsSujets.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </optgroup>
            </select>
          </Field>

          <Field
            label="Votre situation"
            htmlFor="message"
            required
            error={errors.message?.message}
            className="sm:col-span-2"
          >
            <Textarea
              id="message"
              rows={5}
              placeholder="Votre activité, ce qui vous fait perdre du temps, vos délais…"
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-erreur" : undefined}
              {...register("message")}
            />
          </Field>

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[34ch] text-sm leading-snug text-encre/80">
              Vos données ne servent qu&rsquo;à répondre à votre demande.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="sm:min-w-[13.5rem]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Envoi en cours…
                </>
              ) : (
                <>
                  Envoyer ma demande
                  <ArrowRight aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </form>
      </FicheCorps>
    </Fiche>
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
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {!required && (
          <span className="ml-1.5 font-semibold normal-case tracking-normal text-encre/70">
            (facultatif)
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p
          id={`${htmlFor}-erreur`}
          role="alert"
          className="text-sm font-semibold leading-snug text-erreur"
        >
          {error}
        </p>
      )}
    </div>
  );
}
