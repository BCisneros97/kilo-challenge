import client from "@/lib/api/client";
import { Award } from "@/models/Award";
import { Pagination } from "@/models/Pagination";

export async function getAwards(params: {
  zone?: number;
  page?: number;
  date?: string;
  limit: number;
}): Promise<{ data: Award[]; pagination: Pagination }> {
  const { data } = await client.get("/awards", { params });
  data.data = data.data.map((item: any) => Object.values(item).at(0));
  return data;
}
