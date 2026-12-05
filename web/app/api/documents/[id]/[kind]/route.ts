import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { getOffer } from "@/lib/catalogue";
import { documentPath } from "@/lib/documents";
import { authorized } from "@/lib/auth";
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; kind: string }> },
) {
  const { id, kind } = await params;
  if (!authorized(request))
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  if (!["cv", "lettre"].includes(kind) || !(await getOffer(id)))
    return NextResponse.json(
      { error: "Document introuvable." },
      { status: 404 },
    );
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/documents/${id}/${kind}`,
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
        "content-disposition": `${request.nextUrl.searchParams.has("download") ? "attachment" : "inline"}; filename="${kind}-${id}.pdf"`,
      },
    });
  }
  try {
    const file = await readFile(documentPath(id, kind as "cv" | "lettre"));
    return new NextResponse(file, {
      headers: {
        "content-type": "application/pdf",
        "content-disposition": `${request.nextUrl.searchParams.has("download") ? "attachment" : "inline"}; filename="${kind}-${id}.pdf"`,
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
