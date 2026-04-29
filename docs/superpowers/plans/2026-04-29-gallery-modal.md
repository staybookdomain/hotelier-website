# Gallery Modal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show only the first 6 gallery images in the preview section, with a "View All X Photos" button that opens a full-screen modal displaying all images.

**Architecture:** Convert `GalleryPreview` to a client component that owns modal open/close state. Extract the modal into a dedicated `GalleryModal` component. No context or new providers needed — state flows via props.

**Tech Stack:** Next.js 15 (App Router), React, Tailwind CSS, lucide-react, next/image

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `components/GalleryPreview.tsx` | Modify | Add `"use client"`, slice to 6 images, render "View All" button + `<GalleryModal>` |
| `components/GalleryModal.tsx` | Create | Full-screen modal with all images, close on backdrop click / Escape |

---

### Task 1: Create `GalleryModal.tsx`

**Files:**
- Create: `components/GalleryModal.tsx`

- [ ] **Step 1: Create the file**

```tsx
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm p-4 md:p-8 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 sticky top-0 bg-white rounded-t-2xl z-10">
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
        <div className="p-4 md:p-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="group relative overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt={`Gallery ${index + 1}`}
                width={600}
                height={600}
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 2: Update `GalleryPreview.tsx`

**Files:**
- Modify: `components/GalleryPreview.tsx`

- [ ] **Step 1: Replace the entire file**

```tsx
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
                className="group relative overflow-hidden rounded-xl"
              >
                <Image
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  width={600}
                  height={600}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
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
```

---

## Verification

After both tasks are complete:

- [ ] Dev server runs without errors (`pnpm dev`)
- [ ] Gallery section on the page shows exactly 6 images
- [ ] "View All X Photos →" button is visible in the brand primary color
- [ ] Clicking the button opens the modal with all images in a 3-col grid
- [ ] Pressing Escape closes the modal
- [ ] Clicking the backdrop (outside the white card) closes the modal
- [ ] Clicking the X button closes the modal
- [ ] Body scroll is locked while modal is open and restored on close
- [ ] Works on mobile (1-col), tablet (2-col), desktop (3-col)