export interface Generator {
  id: string;
  name: string;
  brand: string;
  kva_rating: number;
  phase: "Single" | "Three";
  fuel_type: "Diesel" | "Gas";
  daily_rate: number;
  weekly_rate: number;
  monthly_rate: number;
  status: "available" | "on-rent" | "maintenance";
  image_url: string;
}

export const FLEET_DATA: Generator[] = [
  {
    id: "gen-1",
    name: "Acoustic Silent P-10",
    brand: "Cummins",
    kva_rating: 10,
    phase: "Single",
    fuel_type: "Diesel",
    daily_rate: 4500,
    weekly_rate: 28000,
    monthly_rate: 90000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-2",
    name: "Stealth Command 25",
    brand: "Kirloskar",
    kva_rating: 25,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 7500,
    weekly_rate: 42000,
    monthly_rate: 140000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1590433431633-ef048d077a7f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-3",
    name: "Apex Infrastructure 62",
    brand: "Mahindra Powerol",
    kva_rating: 62.5,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 11000,
    weekly_rate: 65000,
    monthly_rate: 220000,
    status: "on-rent",
    image_url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd378a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-4",
    name: "Industrial Core 125",
    brand: "Ashok Leyland",
    kva_rating: 125,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 18000,
    weekly_rate: 110000,
    monthly_rate: 380000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1574639134894-096024217583?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-5",
    name: "Elite Enterprise 250",
    brand: "Cummins",
    kva_rating: 250,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 32000,
    weekly_rate: 195000,
    monthly_rate: 650000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-6",
    name: "Titan Grid 500",
    brand: "Kirloskar",
    kva_rating: 500,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 55000,
    weekly_rate: 340000,
    monthly_rate: 1100000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-7",
    name: "Omni-Reliant 750",
    brand: "Cummins",
    kva_rating: 750,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 80000,
    weekly_rate: 480000,
    monthly_rate: 1600000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gen-8",
    name: "Super-Nova 1250",
    brand: "Caterpillar",
    kva_rating: 1250,
    phase: "Three",
    fuel_type: "Diesel",
    daily_rate: 115000,
    weekly_rate: 680000,
    monthly_rate: 2200000,
    status: "available",
    image_url: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800",
  }
];
