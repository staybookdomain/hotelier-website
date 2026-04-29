import { Hotel } from "@/types/group";
import HotelCard from "./HotelCard";

export default function MultiPropertyListing({
  hotels,
  primaryColor,
}: {
  hotels: Hotel[];
  primaryColor: string;
}) {
  return (
    <section id="properties" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-playfair text-4xl">Our Properties</h2>
        <p className="mb-16 mt-4 text-center text-gray-500">
          Each property a world of its own
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.slug}
              hotel={hotel}
              primaryColor={primaryColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
