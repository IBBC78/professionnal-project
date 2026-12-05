import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { getOffer } from "@/lib/catalogue";
import { documentPath } from "@/lib/documents";
import { authorized } from "@/lib/auth";
import { isLocale } from "@/lib/locale";
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; kind: string }> },
) {
  const { id, kind } = await params;
  const locale = request.nextUrl.searchParams.get("locale") || "fr";
  if (!isLocale(locale))
    return NextResponse.json({ error: "Langue invalide." }, { status: 400 });
  if (!authorized(request))
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  if (!["cv", "lettre"].includes(kind) || !(await getOffer(id)))
    return NextResponse.json(
      { error: "Document introuvable." },
      { status: 404 },
    );
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/documents/${id}/${kind}?locale=${locale}`,
      {
        headers: { authorization: `Bearer ${process.env.WORKER_TOKEN || ""}` },
        cache: "no-store",
      },
    );
    if (!response.ok)
      return NextResponse.json(
        { error: "Document introuvable." },
        { status: response.status },
      );
    return new NextResponse(response.body, {
      headers: {
        "content-type": "application/pdf",
        "content-disposition": `${request.nextUrl.searchParams.has("download") ? "attachment" : "inline"}; filename="${kind}-${id}-${locale}.pdf"`,
      },
    });
  }
  try {
    const file = await readFile(
      documentPath(id, kind as "cv" | "lettre", locale),
    );
    return new NextResponse(file, {
      headers: {
        "content-type": "application/pdf",
        "content-disposition": `${request.nextUrl.searchParams.has("download") ? "attachment" : "inline"}; filename="${kind}-${id}-${locale}.pdf"`,
        "cache-control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Document introuvable." },
      { status: 404 },
    );
  }
}
