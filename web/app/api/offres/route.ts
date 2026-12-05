import { NextRequest, NextResponse } from "next/server";
import { getOffers } from "@/lib/catalogue";
import { documentAvailability } from "@/lib/documents";
import { isLocale } from "@/lib/locale";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale") || "fr";
  if (!isLocale(locale))
    return NextResponse.json({ error: "Langue invalide." }, { status: 400 });
  const offers = await getOffers();
  const availability = Object.fromEntries(
    await Promise.all(
      offers.map(
        async (offer) =>
          [offer.id, await documentAvailability(offer.id, locale)] as const,
      ),
    ),
  );
  return NextResponse.json(
    { offers, availability },
    { headers: { "Cache-Control": "no-store" } },
  );
}
