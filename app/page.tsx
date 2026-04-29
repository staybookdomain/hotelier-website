import type { Metadata } from "next";
import Link from "next/link";
import { getHotelConfig } from "@/lib/getHotelConfig";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import GalleryPreview from "@/components/GalleryPreview";
import MultiPropertyListing from "@/components/MultiPropertyListing";
import Footer from "@/components/Footer";
import DevToolbar from "@/components/DevToolbar";

export async function generateMetadata(): Promise<Metadata> {
  const group = await getHotelConfig();
  if (!group)
    return {
      title: "Property not found",
      description: "No property matched this subdomain.",
    };
  const title = group.isSingleProperty ? group.hotels[0].name : group.groupName;
  return {
    title,
    description: group.groupTagline,
    openGraph: {
      title,
      description: group.groupTagline,
      images: [group.hotels[0].heroImage],
    }
  };
}

export default async function HomePage() {
  const group = await getHotelConfig();
  if (!group) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="font-playfair text-4xl">Property not found</h1>
          <p className="mt-3 text-gray-600">
            This subdomain is not configured.
          </p>
          <Link
            href="https://staybook.in"
            className="mt-6 inline-block text-brand hover:underline"
          >
            Go to staybook.in
          </Link>
          <DevToolbar />
        </div>
      </main>
    );
  }

  const primaryHotel = group.hotels[0];
  const primaryBookHref = `/book/${primaryHotel.slug}`;
  return (
    <main>
      <Header
        logo={group.groupLogo}
        name={group.groupName}
        primaryColor={group.primaryColor}
        navLinks={[
          { label: "Home", href: "/" },
          { label: "Our Properties", href: "#properties" },
          { label: "Gallery", href: "#gallery" },
          { label: "Contact", href: "#contact" },
        ]}
        isSingleProperty={group.isSingleProperty}
      />
      <HeroSection
        heroImage={primaryHotel.heroImage}
        title={group.isSingleProperty ? primaryHotel.name : group.groupName}
        tagline={group.groupTagline}
        primaryColor={group.primaryColor}
        ctaLabel={
          group.isSingleProperty ? "Book Now" : "Explore Our Properties"
        }
        ctaHref={group.isSingleProperty ? primaryBookHref : "#properties"}
      />
      <AboutSection group={group} />
      <AmenitiesSection
        amenities={primaryHotel.amenities}
        primaryColor={group.primaryColor}
      />
      <GalleryPreview
        images={group.galleryImages}
        title={primaryHotel.name}
        primaryColor={group.primaryColor}
      />
      <MultiPropertyListing
        hotels={group.hotels}
        primaryColor={group.primaryColor}
      />
      <Footer
        groupName={group.groupName}
        groupTagline={group.groupTagline}
        logo={group.groupLogo}
        primaryColor={group.primaryColor}
        phone={group.phone}
        email={group.email}
        address={group.address}
        navLinks={[
          { label: "Home", href: "/" },
          {
            label: group.isSingleProperty ? "Gallery" : "Our Properties",
            href: group.isSingleProperty ? "#gallery" : "#properties",
          },
          { label: "Contact", href: "#contact" },
        ]}
        isSingleProperty={group.isSingleProperty}
      />
      <DevToolbar />
    </main>
  );
}
