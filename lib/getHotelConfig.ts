import { headers } from "next/headers";
import { hotelConfigs } from "@/lib/hotels";
import { HotelGroup } from "@/types/group";

export async function getHotelConfig(): Promise<HotelGroup | null> {
  const requestHeaders = await headers();
  const subdomain = requestHeaders.get("x-subdomain")?.toLowerCase() ?? "";
  if (!subdomain) {
    return null;
  }

  return hotelConfigs.find((config) => config.subdomain === subdomain) ?? null;
}
