import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Hotel } from "@/types/group";

export default function HotelCard({
  hotel,
  primaryColor,
}: {
  hotel: Hotel;
  primaryColor: string;
}) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="overflow-hidden">
        <Image
          src={hotel.heroImage}
          alt={hotel.name}
          width={600}
          height={240}
          className="w-full object-cover h-60 transition duration-500 hover:scale-105"
        />
      </div>
      <div className="p-5">
        <span className="inline-flex items-center gap-1 rounded-full text-sm text-gray-600">
          {hotel.location}
        </span>
        <h3 className="mt-3 font-playfair text-xl font-semibold h-16">
          {hotel.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">
          {hotel.amenities
            .slice(0, 5)
            .map((amenity) => amenity)
            .join(", ")}
        </p>
        <Link
          href={`/book/${hotel.slug}`}
          className="mt-4 block rounded-lg py-3 text-center text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2"
          style={{ backgroundColor: primaryColor }}
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
