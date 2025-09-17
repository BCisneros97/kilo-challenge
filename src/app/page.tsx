import AwardList from "@/components/awards/AwardList";
import ZoneList from "@/components/zones/ZoneList";
import { getZones } from "@/lib/api/zones";

export default async function Home() {
  const zones = await getZones();

  return (
    <section className="container">
      <h1 className="text-center">Available Zones</h1>

      <ZoneList zones={zones} />

      <h2 className="text-center">Awards</h2>
      <AwardList />
    </section>
  );
}
