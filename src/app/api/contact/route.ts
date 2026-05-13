import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string(),
  message: z.string().min(20),
});

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body = (await req.json()) as unknown;
    const data = schema.parse(body);

    const recipient = process.env.CONTACT_EMAIL;
    if (!recipient) {
      throw new Error("CONTACT_EMAIL n'est pas défini côté serveur.");
    }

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
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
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
