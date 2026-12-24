import type { SocialLink, Store } from "../types";
import type { Season } from "../store";

export const CONTACT = {
  phone: "(+373) 69 050 522",
  phoneHref: "tel:+37369050522",
  email: "ortopediamoldova@gmail.com",
};

export const STORES: Store[] = [
  {
    name: "Elat",
    floor: 4,
    unit: 40,
    address: "[Adresa centrului comercial]",
    hours: "9:00–21:00",
    mapUrl: "#",
    openHour: 9,
    closeHour: 21,
  },
  {
    name: "Baby Hall",
    floor: 2,
    unit: 213,
    address: "[Adresa centrului comercial]",
    hours: "9:00–21:00",
    mapUrl: "#",
    openHour: 9,
    closeHour: 21,
  },
];

export const SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/ortopediamoldova" },
  { label: "OK", href: "http://ok.ru/profile/566055639785" },
  { label: "VK", href: "https://vk.com/id259566450" },
];

export const SEASONS: Array<Season> = ["winter", "autumn-spring", "summer"];
