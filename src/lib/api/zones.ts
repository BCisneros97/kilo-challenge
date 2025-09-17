import client from "@/lib/api/client";
import { Zone } from "@/models/Zone";

export async function getZones(): Promise<Zone[]> {
  const { data } = await client.get("/zones");
  return data.data.map((item: any) => Object.values(item).at(0));
}
