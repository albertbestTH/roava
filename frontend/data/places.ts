import type { Place } from "@/types/place";
import { chiangMaiPlaces } from "./thailand/places/chiang-mai";
import { maeHongSonPlaces } from "./thailand/places/mae-hong-son";
import { nanPlaces } from "./thailand/places/nan";
import { phetchabunPlaces } from "./thailand/places/phetchabun";
import { chiangRaiPlaces } from "./thailand/places/chiang-rai";
import { loeiPlaces } from "./thailand/places/loei";
import { kanchanaburiPlaces } from "./thailand/places/kanchanaburi";
import { chanthaburiPlaces } from "./thailand/places/chanthaburi";
import { nakhonNayokPlaces } from "./thailand/places/nakhon-nayok";
import { nakhonRatchasimaPlaces } from "./thailand/places/nakhon-ratchasima";
import { prachinBuriPlaces } from "./thailand/places/prachin-buri";
import { chumphonPlaces } from "./thailand/places/chumphon";
import { ranongPlaces } from "./thailand/places/ranong";
import { phangNgaPlaces } from "./thailand/places/phang-nga";
import { phuketPlaces } from "./thailand/places/phuket";
import { prachuapKhiriKhanPlaces } from "./thailand/places/prachuap-khiri-khan";
import { chonburiPlaces } from "./thailand/places/chonburi";

const placeOrder = [
  "tha-phae-gate",
  "doi-suthep",
  "mon-jam",
  "huai-nam-dang",
  "samoeng-fuel-stop",
  "pai-canyon",
  "pai-walking-street",
  "ban-rak-thai",
  "pang-ung",
  "wat-phumin",
  "nan-riverside-cafe",
  "road-1256",
  "bo-kluea",
  "sapan-village",
  "wat-pha-sorn-kaew",
  "khao-kho-viewpoint",
  "phu-thap-boek",
  "tank-camp-khao-kho",
  "white-temple",
  "doi-chang-cafe",
  "doi-tung",
  "pha-hee-village",
  "phu-chi-fa",
  "phu-ruea",
  "chiang-khan-walking-street",
  "skywalk-chiang-khan",
  "erawan-waterfall",
  "srinakarin-dam",
  "pilok-village",
  "sangkhla-buri-bridge",
  "noen-nangphaya-viewpoint",
  "khung-wiman-beach",
  "chanthaburi-riverside-community",
  "khun-dan-dam",
  "nang-rong-waterfall",
  "khao-yai-viewpoint",
  "lam-takhong",
  "prachin-buri-bamboo-garden",
  "chumphon-cabana-viewpoint",
  "khao-matang-viewpoint",
  "ranong-hot-spring",
  "koh-phayam-pier",
  "samet-nangshe-viewpoint",
  "khao-lak-beach",
  "sarasin-bridge",
  "phuket-old-town",
  "ao-manao",
  "khao-chong-krachok",
  "bang-saen",
  "khao-kheow"
];

export const places: Place[] = [
  ...chiangMaiPlaces,
  ...maeHongSonPlaces,
  ...nanPlaces,
  ...phetchabunPlaces,
  ...chiangRaiPlaces,
  ...loeiPlaces,
  ...kanchanaburiPlaces,
  ...chanthaburiPlaces,
  ...nakhonNayokPlaces,
  ...nakhonRatchasimaPlaces,
  ...prachinBuriPlaces,
  ...chumphonPlaces,
  ...ranongPlaces,
  ...phangNgaPlaces,
  ...phuketPlaces,
  ...prachuapKhiriKhanPlaces,
  ...chonburiPlaces,
].sort((a, b) => placeOrder.indexOf(a.slug) - placeOrder.indexOf(b.slug));
