import type { Route } from "@/types/route";
import { northRoutes } from "./thailand/routes/north";
import { northeastRoutes } from "./thailand/routes/northeast";
import { centralRoutes } from "./thailand/routes/central";
import { eastRoutes } from "./thailand/routes/east";
import { westRoutes } from "./thailand/routes/west";
import { southRoutes } from "./thailand/routes/south";

const routeOrder = [
  "chiang-mai-pai-mae-hong-son",
  "khao-kho-phu-thap-boek",
  "nan-bo-kluea-sapan",
  "chiang-rai-doi-chang-pha-hee",
  "loei-phu-ruea-chiang-khan",
  "kanchanaburi-sangkhla-buri",
  "chanthaburi-khung-wiman-noen-nangphaya",
  "nakhon-nayok-khao-yai-prachin-buri",
  "chumphon-ranong",
  "phang-nga-khao-lak-phuket"
];

export const routes: Route[] = [
  ...northRoutes,
  ...northeastRoutes,
  ...centralRoutes,
  ...eastRoutes,
  ...westRoutes,
  ...southRoutes,
].sort((a, b) => routeOrder.indexOf(a.slug) - routeOrder.indexOf(b.slug));
