import { getOffers } from "@/lib/catalogue";
import { documentAvailability } from "@/lib/documents";
import Dashboard from "@/components/Dashboard/Dashboard";
export const dynamic = "force-dynamic";
export default async function Page() {
  const offers = await getOffers();
  const availability = Object.fromEntries(
    await Promise.all(
      offers.map(
        async (offer) =>
          [offer.id, await documentAvailability(offer.id)] as const,
      ),
    ),
  );
  return (
    <Dashboard
      initialOffers={offers}
      initialAvailability={availability}
      actionsEnabled={
        Boolean(process.env.DASHBOARD_TOKEN) &&
        (process.env.VERCEL !== "1" || Boolean(process.env.WORKER_URL))
      }
    />
  );
}
