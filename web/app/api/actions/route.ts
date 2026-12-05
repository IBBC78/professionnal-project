import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getOffer } from "@/lib/catalogue";
import { startJob } from "@/lib/jobs";
import { authorized, sameOrigin } from "@/lib/auth";
import { zLocale } from "@/lib/locale";
const schema = z.object({
  action: z.enum(["rechercher", "cv", "lettre", "pdf"]),
  mode: z.enum(["template", "codex"]).default("template"),
  locale: zLocale.default("fr"),
  offerId: z
    .string()
    .regex(/^[a-f0-9]{12}$/)
    .optional(),
});
export async function POST(request: NextRequest) {
  const token = process.env.DASHBOARD_TOKEN;
  if (!token)
    return NextResponse.json(
      { error: "Actions désactivées : configurez DASHBOARD_TOKEN." },
      { status: 503 },
    );
  if (!authorized(request))
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Origine invalide." }, { status: 403 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json({ error: "Action invalide." }, { status: 400 });
  const { action, offerId, mode, locale } = parsed.data;
  if (action !== "rechercher" && (!offerId || !(await getOffer(offerId))))
    return NextResponse.json({ error: "Offre introuvable." }, { status: 404 });
  if (action === "rechercher" && offerId)
    return NextResponse.json(
      { error: "La recherche est globale." },
      { status: 400 },
    );
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/jobs`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${process.env.WORKER_TOKEN || ""}`,
        },
        body: JSON.stringify(parsed.data),
        cache: "no-store",
      },
    );
    return NextResponse.json(await response.json(), {
      status: response.status,
    });
  }
  if (process.env.VERCEL === "1")
    return NextResponse.json(
      { error: "Configurez WORKER_URL pour lancer les commandes sur Vercel." },
      { status: 503 },
    );
  return NextResponse.json(await startJob(action, offerId, mode, locale), {
    status: 202,
  });
}
