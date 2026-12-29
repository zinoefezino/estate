import { IMAGES } from "./site";

export type SampleProperty = {
  id: string; title: string; description: string; price: number; location: string;
  beds: number; baths: number; sqft: number; propertyType: string; listingType: string;
  status: string; featured: boolean; createdAt: Date;
  images: { id: string; url: string; isPrimary: boolean; sortOrder: number }[];
  agent: { name: string; email: string };
};

const img = (urls: string[]) => urls.map((url, i) => ({ id: `img-${url.slice(-12)}-${i}`, url, isPrimary: i === 0, sortOrder: i }));
const agent = { name: "Haven Realty", email: "hello@havenrealty.example" };

export const SAMPLE_PROPERTIES: SampleProperty[] = [
  { id: "sample-gra-duplex", title: "5 Bedroom Duplex with BQ", description: "Concept listing. A spacious duplex in GRA Warri with a fitted kitchen, family lounge, boys quarters, steady water and a paved compound. Book an inspection to see the rooms, title documents and neighbourhood for yourself.", price: 180000000, location: "GRA, Warri", beds: 5, baths: 6, sqft: 6500, propertyType: "duplex", listingType: "sale", status: "available", featured: true, createdAt: new Date("2026-12-20"), images: img([IMAGES.duplex, IMAGES.interior, IMAGES.living]), agent },
  { id: "sample-effurun-flat", title: "3 Bedroom Flat", description: "Concept listing. A bright three bedroom flat in Effurun, close to schools and the main road. All rooms ensuite, fitted wardrobes and prepaid meter.", price: 2500000, location: "Effurun, Warri", beds: 3, baths: 4, sqft: 1800, propertyType: "flat", listingType: "rent", status: "available", featured: true, createdAt: new Date("2026-12-19"), images: img([IMAGES.flat, IMAGES.lounge, IMAGES.dining]), agent },
  { id: "sample-asaba-bungalow", title: "4 Bedroom Bungalow", description: "Concept listing. A calm four bedroom bungalow in Asaba with a large sitting room, dining space and room to park four cars inside the compound.", price: 95000000, location: "Summit Road, Asaba", beds: 4, baths: 5, sqft: 5200, propertyType: "bungalow", listingType: "sale", status: "available", featured: true, createdAt: new Date("2026-12-18"), images: img([IMAGES.bungalow, IMAGES.living, IMAGES.interior]), agent },
  { id: "sample-warri-apartment", title: "2 Bedroom Apartment", description: "Concept listing. A neat two bedroom apartment near Airport Road, Warri. Good for a young family or professional, with security at the gate.", price: 1500000, location: "Airport Road, Warri", beds: 2, baths: 3, sqft: 1200, propertyType: "apartment", listingType: "rent", status: "available", featured: true, createdAt: new Date("2026-12-17"), images: img([IMAGES.apartment, IMAGES.dining, IMAGES.lounge]), agent },
  { id: "sample-asaba-duplex", title: "4 Bedroom Semi Detached Duplex", description: "Concept listing. A modern semi detached duplex in a quiet Asaba estate, with a private lounge upstairs and a small garden behind.", price: 120000000, location: "Okpanam Road, Asaba", beds: 4, baths: 5, sqft: 4800, propertyType: "duplex", listingType: "sale", status: "available", featured: true, createdAt: new Date("2026-12-16"), images: img([IMAGES.luxury, IMAGES.interior, IMAGES.pool]), agent },
  { id: "sample-effurun-land", title: "Dry Land, 100 by 100", description: "Concept listing. Dry, table land in a developing part of Effurun, suitable for a family home or rental flats. Ask for the survey and deed during inspection.", price: 35000000, location: "Jakpa Road, Effurun", beds: 0, baths: 0, sqft: 10000, propertyType: "land", listingType: "sale", status: "available", featured: true, createdAt: new Date("2026-12-15"), images: img([IMAGES.landHome, IMAGES.pool]), agent },
];
