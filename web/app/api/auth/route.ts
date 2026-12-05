import { NextRequest, NextResponse } from "next/server";
import { equal, authorized, sameOrigin } from "@/lib/auth";
export async function GET(request: NextRequest) {
  return NextResponse.json({ authorized: authorized(request) });
}
export async function POST(request: NextRequest) {
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Origine invalide." }, { status: 403 });
  const secret = process.env.DASHBOARD_TOKEN;
  const body = await request.json().catch(() => ({}));
  if (!secret || !equal(String(body.token || ""), secret))
    return NextResponse.json(
      { error: "Clé d’accès invalide." },
      { status: 401 },
    );
  const response = NextResponse.json({ authorized: true });
  response.cookies.set("dashboard_access", secret, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
