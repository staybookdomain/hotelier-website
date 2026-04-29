"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type NavLink = { label: string; href: string };

type HeaderProps = {
  logo: string;
  name: string;
  primaryColor: string;
  navLinks: NavLink[];
  isSingleProperty?: boolean;
};

export default function Header({
  logo,
  name,
  primaryColor,
  navLinks,
  isSingleProperty,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/95 shadow-md" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={logo}
            alt={`${name} logo`}
            width={48}
            height={48}
            className="object-contain"
          />
          <span
            className={`font-playfair text-lg font-semibold ${scrolled ? "text-gray-900" : "text-white"}`}
          >
            {name}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition hover:opacity-80 ${scrolled ? "text-gray-800" : "text-white"}`}
            >
              {link.label}
            </Link>
          ))}
          {/* {showBookNow && ( */}
          <Link
            href={"#properties"}
            className="rounded-full px-5 py-2 text-sm text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{ backgroundColor: primaryColor }}
          >
            Book Now
          </Link>
          {/* )} */}
        </nav>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className={`relative h-8 w-8 md:hidden ${scrolled ? "text-gray-900" : "text-white"}`}
        >
          <span
            className={`absolute left-1 top-2 h-0.5 w-6 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`absolute left-1 top-4 h-0.5 w-6 bg-current transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-1 top-6 h-0.5 w-6 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>
      <div
        className={`overflow-hidden bg-white transition-all duration-300 md:hidden ${open ? "max-h-64 border-t" : "max-h-0"}`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {link.label}
            </Link>
          ))}
          {/* {showBookNow && ( */}
          <Link
            href={"#properties"}
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full px-4 py-2 text-center text-sm text-white"
            style={{ backgroundColor: primaryColor }}
          >
            Book Now
          </Link>
          {/* )} */}
        </nav>
      </div>
    </header>
  );
}
