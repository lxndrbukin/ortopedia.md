export interface Category {
  slug: string;
  name: string;
}

export interface Product {
  id: string;
  code: string;
  brand: string;
  name: string;
  sizes: string;
  season: string;
  price: number | null;
}

export interface Guide {
  slug: string;
  tag: string;
  title: string;
}

export interface Store {
  name: string;
  floor: number;
  unit: number;
  address: string;
  hours: string;
  mapUrl: string;
  openHour: number;
  closeHour: number;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface AdminLink {
  href: string;
  icon: string;
  label: "brands" | "categories" | "products" | "guides";
}
