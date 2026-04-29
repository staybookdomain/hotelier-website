"use client";

import { useState } from "react";

export default function BookingIframe({ src, hotelName }: { src: string; hotelName: string }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative h-full">
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-700" />
        </div>
      )}
      <iframe
        src={src}
        title={`${hotelName} Booking`}
        allow="payment *"
        onLoad={() => setIsLoaded(true)}
        className={`h-full w-full border-0 transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
