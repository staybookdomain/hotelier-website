import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

type FooterProps = {
  groupName: string;
  groupTagline: string;
  logo: string;
  primaryColor: string;
  phone: string;
  email: string;
  address: string;
  navLinks: { label: string; href: string }[];
  isSingleProperty: boolean;
};

export default function Footer({
  groupName,
  groupTagline,
  logo,
  primaryColor,
  phone,
  email,
  address,
  navLinks,
  isSingleProperty,
}: FooterProps) {
  const year = new Date().getFullYear();
  console.log("?", isSingleProperty);

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* ── Column 1: Hotel identity ── */}
          <div className="space-y-4">
            <Image
              src={logo}
              alt={groupName}
              width={120}
              height={48}
              className="h-12 w-auto object-contain"
            />
            <h3 className="font-playfair text-2xl font-semibold text-white">
              {groupName}
            </h3>
            <p className="text-sm font-sans leading-relaxed text-stone-400 max-w-xs">
              {groupTagline}
            </p>
            {/* <div className="flex items-center gap-3 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="rounded-full border border-stone-600 p-2 text-stone-400 transition hover:text-white" aria-label="social icon">
                  <Icon size={16} />
                </button>
              ))}
            </div> */}
          </div>

          {/* ── Column 2: Navigation ── */}
          <div>
            <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-stone-500 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-sans text-stone-300 transition hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Contact ── */}
          <div>
            <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-stone-500 mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              {isSingleProperty && (
                <li className="flex items-start gap-3">
                  <MapPin
                    size={15}
                    className="shrink-0 mt-0.5"
                    style={{ color: primaryColor }}
                  />
                  <span className="text-sm font-sans text-stone-300 leading-relaxed">
                    {address}
                  </span>
                </li>
              )}
              <li className="flex items-center gap-3">
                <Phone
                  size={15}
                  className="shrink-0"
                  style={{ color: primaryColor }}
                />
                <a
                  href={`tel:${phone}`}
                  className="text-sm font-sans text-stone-300 hover:text-white transition-colors duration-200"
                >
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={15}
                  className="shrink-0"
                  style={{ color: primaryColor }}
                />
                <a
                  href={`mailto:${email}`}
                  className="text-sm font-sans text-stone-300 hover:text-white transition-colors duration-200"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-stone-600">
            © {year} {groupName}. All rights reserved.
          </p>
          <a
            href="https://staybook.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-sans text-stone-600 hover:text-stone-400 transition-colors duration-200"
          >
            Powered by{" "}
            <span className="underline underline-offset-2">StayBook</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
