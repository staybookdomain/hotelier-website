import Link from "next/link";

type HeroSectionProps = {
  heroImage: string;
  title: string;
  tagline: string;
  primaryColor: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function HeroSection({ heroImage, title, tagline, primaryColor, ctaLabel, ctaHref }: HeroSectionProps) {
  return (
    <section className="relative flex h-[74vh] items-center justify-center text-center">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.65)), url(${heroImage})` }} />
      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="font-playfair text-5xl font-bold text-white md:text-7xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-xl text-white/80 md:text-2xl">{tagline}</p>
        <Link href={ctaHref} className="mt-8 inline-flex rounded-full px-10 py-4 text-lg text-white transition duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2" style={{ backgroundColor: primaryColor }}>
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
