"use client";

import { useState } from "react";
import Image from "next/image";
import GalleryModal from "./GalleryModal";

const PREVIEW_COUNT = 6;

export default function GalleryPreview({
  images,
  title,
  primaryColor,
}: {
  images: string[];
  title: string;
  primaryColor: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const preview = images.slice(0, PREVIEW_COUNT);

  return (
    <>
      <section id="gallery" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="text-center font-playfair text-4xl">A Glimpse Inside</h2>
          <p className="mt-3 text-center text-gray-500">{title}</p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {preview.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="group relative aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsOpen(true)}
              className="font-medium hover:underline transition-opacity hover:opacity-80"
              style={{ color: primaryColor }}
            >
              View All {images.length} Photos →
            </button>
          </div>
        </div>
      </section>

      {isOpen && (
        <GalleryModal images={images} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}