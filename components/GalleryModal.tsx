"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type Props = {
  images: string[];
  onClose: () => void;
};

export default function GalleryModal({ images, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-7xl bg-white rounded-t-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <span className="font-playfair text-xl text-stone-800">
            All Photos
            <span className="ml-2 text-sm font-sans font-normal text-stone-400">
              ({images.length})
            </span>
          </span>
          <button
            onClick={onClose}
            aria-label="Close gallery"
            className="p-2 rounded-full text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-all duration-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Grid */}
        <div className="p-4 md:p-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 overflow-y-auto max-h-[80vh]">
          {images.map((src, index) => (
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
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
