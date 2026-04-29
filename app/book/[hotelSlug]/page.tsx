import type { Metadata } from "next";
import { redirect } from "next/navigation";
import BookingIframe from "@/components/BookingIframe";
import { getHotelConfig } from "@/lib/getHotelConfig";

type Props = {
  params: Promise<{ hotelSlug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hotelSlug } = await params;
  const group = await getHotelConfig();

  const hotel = group?.hotels.find((item) => item.slug === hotelSlug);
  if (!hotel)
    return {
      title: "Book Now",
      description: "Reserve your stay with StayBook.",
    };
  return {
    title: `Book Now | ${hotel.name}`,
    description: `Reserve your stay at ${hotel.name} in ${hotel.location}`,
  };
}

export default async function BookingPage({ params }: Props) {
  const { hotelSlug } = await params;
  const group = await getHotelConfig();

  const hotel = group?.hotels.find((item) => item.slug === hotelSlug);
  if (!group || !hotel) redirect("/");

  return (
    <main className="h-screen">
      <BookingIframe src={hotel.bookingEngineUrl} hotelName={hotel.name} />
    </main>
  );
}
