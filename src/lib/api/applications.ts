import client from "@/lib/api/client";
import { Application } from "@/models/Application";
import { Pagination } from "@/models/Pagination";

export async function getApplications(params: {
  zone?: number;
  date?: string;
}): Promise<{ data: Application[]; pagination: Pagination }> {
  const { data } = await client.get("/applications", { params });
  data.data = data.data.map((item: any) => Object.values(item).at(0));
  return data;
}
