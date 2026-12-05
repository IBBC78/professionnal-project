import { NextResponse } from "next/server";
import { getOffers } from "@/lib/catalogue";
import { documentAvailability } from "@/lib/documents";
export const dynamic = "force-dynamic";
export async function GET() {
  const offers = await getOffers();
  const availability = Object.fromEntries(
    await Promise.all(
      offers.map(
        async (offer) =>
          [offer.id, await documentAvailability(offer.id)] as const,
      ),
    ),
  );
  return NextResponse.json(
    { offers, availability },
    { headers: { "Cache-Control": "no-store" } },
  );
}
