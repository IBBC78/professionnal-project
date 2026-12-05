import { NextRequest, NextResponse } from "next/server";
import { getJob } from "@/lib/jobs";
import { authorized } from "@/lib/auth";
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!authorized(request))
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  const { id } = await params;
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/jobs/${encodeURIComponent(id)}`,
      {
        headers: { authorization: `Bearer ${process.env.WORKER_TOKEN || ""}` },
        cache: "no-store",
      },
    );
    return NextResponse.json(await response.json(), {
      status: response.status,
    });
  }
  const job = await getJob(id);
  return job
    ? NextResponse.json(job)
    : NextResponse.json({ error: "Tâche introuvable." }, { status: 404 });
}
