"use client";

import { hotelConfigs } from "@/lib/hotels";

export default function DevToolbar() {
  const show = process.env.NODE_ENV === "development";
  const options = hotelConfigs.map((hotel) => ({ label: hotel.groupName, slug: hotel.subdomain }));

  if (!show) return null;

  const switchTo = (slug: string) => {
    const url = new URL(window.location.href);
    url.hostname = `${slug}.localhost`;
    window.location.href = url.toString();
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999] rounded-xl bg-gray-900 p-3 text-xs text-white shadow-xl">
      <p className="mb-2 font-semibold">Dev Mode</p>
      <div className="flex flex-col gap-2">
        {options.map((item) => (
          <button key={item.slug} onClick={() => switchTo(item.slug)} className="rounded bg-gray-700 px-2 py-1 text-left transition hover:bg-gray-600">
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
