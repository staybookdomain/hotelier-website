"use client";

import { FadeUp } from "./FadeUp";
import { HotelGroup } from "@/types/group";
import { useMemo } from "react";

type Props = {
  group: HotelGroup;
};

// Amenity icon map — extend as needed
const amenityIcons: Record<string, string> = {
  pool: `<path d="M2 12h20M2 12c0 5.52 4.48 10 10 10s10-4.48 10-10M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10M12 2v20"/>`,
  "spa & wellness": `<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>`,
  "fine dining": `<path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"/>`,
  "free wifi": `<path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01"/>`,
  "airport transfer": `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>`,
  concierge: `<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>`,
  "rooftop terrace": `<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
  "valet parking": `<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>`,
  "banquet hall": `<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>`,
  "heritage tours": `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  "ayurvedic spa": `<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>`,
  "yoga pavilion": `<circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 00-1.905 1.38L3 14h18l-1.595-4.62A2 2 0 0017.5 8h-11zM3 14l1 7h16l1-7"/>`,
  "infinity pool": `<path d="M2 12h20M2 12c0 5.52 4.48 10 10 10s10-4.48 10-10M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10"/>`,
  default: `<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>`,
};

export default function AboutSection({ group }: Props) {
  const primary = group.checkInTime;
  const checkout = group.checkOutTime;
  const address = group.address;
  const phone = group.phone;
  const email = group.email;
  const description = group.groupDescription;

  const amenities: string[] = useMemo(() => {
    return [...new Set(group.hotels.flatMap((hotel) => hotel.amenities))];
  }, [group.hotels]);

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        <FadeUp>
          <p className="text-sm uppercase tracking-widest text-brand">
            About Us
          </p>
          <h2 className="mt-3 font-playfair text-4xl">Our Story</h2>
          <p className="text-gray-600 leading-relaxed text-[15px] mb-6">
            {description}
          </p>
        </FadeUp>
        <FadeUp>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">
              Stay timings
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Check-in",
                  time: primary,
                  note: "Early check-in on request",
                },
                {
                  label: "Check-out",
                  time: checkout,
                  note: "Late check-out available",
                },
              ].map(({ label, time, note }) => (
                <div key={label} className="bg-gray-50 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ backgroundColor: group.primaryColor }}
                    />
                    <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                      {label}
                    </span>
                  </div>
                  <p className="text-2xl font-medium text-gray-900">
                    {time || "—"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {[
              {
                label: "Address",
                value: address,
                svg: `<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>`,
              },
              {
                label: "Phone",
                value: phone,
                svg: `<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>`,
              },
              {
                label: "Email",
                value: email,
                svg: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`,
              },
            ]
              .filter((r) => r.value)
              .map(({ label, value, svg }) => (
                <div key={label} className="flex items-start gap-3 py-4">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: `${group.primaryColor}15` }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke={group.primaryColor}
                      strokeWidth="1.8"
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                      {label}
                    </p>
                    <p className="text-sm text-gray-800 mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
