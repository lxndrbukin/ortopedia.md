import type { SocialLink, Store, AdminLink } from "../types";
import type { Season } from "../store";

export const CONTACT = {
  phone: "(+373) 69 050 522",
  phoneHref: "tel:+37369050522",
  email: "contact@ortopedia.md",
};

export const STORES: Store[] = [
  {
    name: "Elat",
    floor: 4,
    unit: 40,
    address: "bd. Decebal 99, Chișinău",
    hours: "9:00–21:00",
    mapUrl: "https://www.google.com/maps?q=Elat+Chisinau",
    openHour: 9,
    closeHour: 21,
  },
  {
    name: "Baby Hall",
    floor: 2,
    unit: 213,
    address: "bd. Negruzzi 2/4, Chișinău",
    hours: "9:00–21:00",
    mapUrl: "https://www.google.com/maps?q=Baby+Hall+Chisinau",
    openHour: 9,
    closeHour: 21,
  },
];

export const SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/ortopediamoldova" },
  { label: "Telegram", href: "https://t.me/ortopediamd" },
];

export const SEASONS: Array<Season> = ["winter", "autumn-spring", "summer"];

export const ADMIN_LINKS: Array<AdminLink> = [
  {
    label: "products",
    icon: "fa-solid fa-box-open",
    href: "/admin/products",
  },
  {
    label: "categories",
    icon: "fa-solid fa-layer-group",
    href: "/admin/categories",
  },
  {
    label: "brands",
    icon: "fa-solid fa-tag",
    href: "/admin/brands",
  },
  {
    label: "guides",
    icon: "fa-solid fa-newspaper",
    href: "/admin/guides",
  },
];
