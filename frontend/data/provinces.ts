import type { Province } from "@/types/province";
import { northProvinces } from "./thailand/provinces/north";
import { northeastProvinces } from "./thailand/provinces/northeast";
import { centralProvinces } from "./thailand/provinces/central";
import { eastProvinces } from "./thailand/provinces/east";
import { westProvinces } from "./thailand/provinces/west";
import { southProvinces } from "./thailand/provinces/south";

const provinceOrder = [
  "chiang-mai",
  "mae-hong-son",
  "nan",
  "phetchabun",
  "chiang-rai",
  "loei",
  "kanchanaburi",
  "chanthaburi",
  "nakhon-nayok",
  "nakhon-ratchasima",
  "prachin-buri",
  "chumphon",
  "ranong",
  "phang-nga",
  "phuket",
  "prachuap-khiri-khan",
  "chonburi"
];

export const provinces: Province[] = [
  ...northProvinces,
  ...northeastProvinces,
  ...centralProvinces,
  ...eastProvinces,
  ...westProvinces,
  ...southProvinces,
].sort((a, b) => provinceOrder.indexOf(a.slug) - provinceOrder.indexOf(b.slug));
