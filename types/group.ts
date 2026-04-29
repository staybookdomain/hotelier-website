export type Hotel = {
  slug: string;
  name: string;
  location: string;
  heroImage: string;
  amenities: string[];
  bookingEngineUrl: string;
};

export type HotelGroup = {
  subdomain: string;
  groupName: string;
  groupTagline: string;
  groupLogo: string;
  groupDescription: string;
  checkInTime: string;
  checkOutTime: string;
  
  primaryColor: string;
  accentColor: string;

  phone: string;
  email: string;
  address: string;
  isSingleProperty: boolean;
  galleryImages: string[];
  hotels: Hotel[];
};