import { notFound } from "next/navigation";
import { getOffers } from "@/lib/catalogue";
import { documentAvailability } from "@/lib/documents";
import Dashboard from "@/components/Dashboard/Dashboard";
import { isLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const offers = await getOffers();
  const availability = Object.fromEntries(
    await Promise.all(
      offers.map(
        async (offer) =>
          [offer.id, await documentAvailability(offer.id, locale)] as const,
      ),
    ),
  );
  return (
    <Dashboard
      locale={locale}
      initialOffers={offers}
      initialAvailability={availability}
      actionsEnabled={
        Boolean(process.env.DASHBOARD_TOKEN) &&
        (process.env.VERCEL !== "1" || Boolean(process.env.WORKER_URL))
      }
    />
  );
}
