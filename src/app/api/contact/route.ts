import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  company: z.string().max(100).optional(),
  subject: z.string().min(1).max(100),
  message: z.string().min(20).max(5000),
  // Honeypot : rempli uniquement par les bots, le champ est invisible pour les humains.
  website: z.string().max(200).optional(),
});

// Rate limiting en mémoire, par IP. Sur Vercel chaque instance a sa propre Map :
// c'est une protection best-effort contre les rafales, pas une garantie absolue.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT;
}

export async function POST(req: Request): Promise<NextResponse> {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans quelques minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 },
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Formulaire invalide. Vérifiez les champs requis." },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Bot détecté : on répond comme si tout allait bien, sans envoyer d'email.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL;
    if (!apiKey || !recipient) {
      throw new Error(
        "RESEND_API_KEY ou CONTACT_EMAIL n'est pas défini côté serveur.",
      );
    }

    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "vcomputer26 <contact@vcomputer26.com>",
      to: [recipient],
      replyTo: data.email,
      subject: `[Contact site] ${data.subject} — ${data.name}`,
      html: `
        <h2>Nouveau message depuis le site</h2>
        <p><b>Nom :</b> ${escapeHtml(data.name)}</p>
        <p><b>Email :</b> ${escapeHtml(data.email)}</p>
        <p><b>Téléphone :</b> ${escapeHtml(data.phone ?? "—")}</p>
        <p><b>Société :</b> ${escapeHtml(data.company ?? "—")}</p>
        <p><b>Sujet :</b> ${escapeHtml(data.subject)}</p>
        <hr/>
        <p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[/api/contact]", e);
    return NextResponse.json(
      { ok: false, error: "L'envoi a échoué. Réessayez plus tard ou écrivez-nous directement." },
      { status: 500 },
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
