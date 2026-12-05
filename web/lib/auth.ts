import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
export function equal(a: string, b: string) {
  const left = Buffer.from(a),
    right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
export function authorized(request: NextRequest) {
  const secret = process.env.DASHBOARD_TOKEN;
  return Boolean(
    secret &&
    equal(request.cookies.get("dashboard_access")?.value || "", secret),
  );
}

export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}
