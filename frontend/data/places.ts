import type { Place } from "@/types/place";
import { chiangMaiPlaces } from "./thailand/places/chiang-mai";
import { maeHongSonPlaces } from "./thailand/places/mae-hong-son";
import { nanPlaces } from "./thailand/places/nan";
import { chiangRaiPlaces } from "./thailand/places/chiang-rai";
import { lamphunPlaces } from "./thailand/places/lamphun";
import { lampangPlaces } from "./thailand/places/lampang";
import { phraePlaces } from "./thailand/places/phrae";
import { phayaoPlaces } from "./thailand/places/phayao";
import { uttaraditPlaces } from "./thailand/places/uttaradit";
import { takPlaces } from "./thailand/places/tak";
import { sukhothaiPlaces } from "./thailand/places/sukhothai";
import { phitsanulokPlaces } from "./thailand/places/phitsanulok";
import { phichitPlaces } from "./thailand/places/phichit";
import { kamphaengPhetPlaces } from "./thailand/places/kamphaeng-phet";
import { nakhonSawanPlaces } from "./thailand/places/nakhon-sawan";
import { uthaiThaniPlaces } from "./thailand/places/uthai-thani";
import { loeiPlaces } from "./thailand/places/loei";
import { nakhonRatchasimaPlaces } from "./thailand/places/nakhon-ratchasima";
import { amnatCharoenPlaces } from "./thailand/places/amnat-charoen";
import { buengKanPlaces } from "./thailand/places/bueng-kan";
import { buriRamPlaces } from "./thailand/places/buri-ram";
import { chaiyaphumPlaces } from "./thailand/places/chaiyaphum";
import { kalasinPlaces } from "./thailand/places/kalasin";
import { khonKaenPlaces } from "./thailand/places/khon-kaen";
import { mahaSarakhamPlaces } from "./thailand/places/maha-sarakham";
import { mukdahanPlaces } from "./thailand/places/mukdahan";
import { nakhonPhanomPlaces } from "./thailand/places/nakhon-phanom";
import { nongBuaLamPhuPlaces } from "./thailand/places/nong-bua-lam-phu";
import { nongKhaiPlaces } from "./thailand/places/nong-khai";
import { roiEtPlaces } from "./thailand/places/roi-et";
import { sakonNakhonPlaces } from "./thailand/places/sakon-nakhon";
import { siSaKetPlaces } from "./thailand/places/si-sa-ket";
import { surinPlaces } from "./thailand/places/surin";
import { ubonRatchathaniPlaces } from "./thailand/places/ubon-ratchathani";
import { udonThaniPlaces } from "./thailand/places/udon-thani";
import { yasothonPlaces } from "./thailand/places/yasothon";
import { phetchabunPlaces } from "./thailand/places/phetchabun";
import { nakhonNayokPlaces } from "./thailand/places/nakhon-nayok";
import { bangkokPlaces } from "./thailand/places/bangkok";
import { angThongPlaces } from "./thailand/places/ang-thong";
import { chaiNatPlaces } from "./thailand/places/chai-nat";
import { lopBuriPlaces } from "./thailand/places/lop-buri";
import { nakhonPathomPlaces } from "./thailand/places/nakhon-pathom";
import { nonthaburiPlaces } from "./thailand/places/nonthaburi";
import { pathumThaniPlaces } from "./thailand/places/pathum-thani";
import { phraNakhonSiAyutthayaPlaces } from "./thailand/places/phra-nakhon-si-ayutthaya";
import { samutPrakanPlaces } from "./thailand/places/samut-prakan";
import { samutSakhonPlaces } from "./thailand/places/samut-sakhon";
import { samutSongkhramPlaces } from "./thailand/places/samut-songkhram";
import { saraburiPlaces } from "./thailand/places/saraburi";
import { singBuriPlaces } from "./thailand/places/sing-buri";
import { suphanBuriPlaces } from "./thailand/places/suphan-buri";
import { chanthaburiPlaces } from "./thailand/places/chanthaburi";
import { prachinBuriPlaces } from "./thailand/places/prachin-buri";
import { chonburiPlaces } from "./thailand/places/chonburi";
import { chachoengsaoPlaces } from "./thailand/places/chachoengsao";
import { rayongPlaces } from "./thailand/places/rayong";
import { saKaeoPlaces } from "./thailand/places/sa-kaeo";
import { tratPlaces } from "./thailand/places/trat";
import { kanchanaburiPlaces } from "./thailand/places/kanchanaburi";
import { prachuapKhiriKhanPlaces } from "./thailand/places/prachuap-khiri-khan";
import { phetchaburiPlaces } from "./thailand/places/phetchaburi";
import { ratchaburiPlaces } from "./thailand/places/ratchaburi";
import { chumphonPlaces } from "./thailand/places/chumphon";
import { ranongPlaces } from "./thailand/places/ranong";
import { phangNgaPlaces } from "./thailand/places/phang-nga";
import { phuketPlaces } from "./thailand/places/phuket";
import { krabiPlaces } from "./thailand/places/krabi";
import { nakhonSiThammaratPlaces } from "./thailand/places/nakhon-si-thammarat";
import { narathiwatPlaces } from "./thailand/places/narathiwat";
import { pattaniPlaces } from "./thailand/places/pattani";
import { phatthalungPlaces } from "./thailand/places/phatthalung";
import { satunPlaces } from "./thailand/places/satun";
import { songkhlaPlaces } from "./thailand/places/songkhla";
import { suratThaniPlaces } from "./thailand/places/surat-thani";
import { trangPlaces } from "./thailand/places/trang";
import { yalaPlaces } from "./thailand/places/yala";

const placeOrder = [
  "noen-nangphaya-viewpoint",
  "khung-wiman-beach",
  "chanthaburi-riverside-community",
  "tha-phae-gate",
  "doi-suthep",
  "mon-jam",
  "huai-nam-dang",
  "samoeng-fuel-stop",
  "white-temple",
  "doi-chang-cafe",
  "doi-tung",
  "pha-hee-village",
  "phu-chi-fa",
  "bang-saen",
  "khao-kheow",
  "chumphon-cabana-viewpoint",
  "khao-matang-viewpoint",
  "erawan-waterfall",
  "srinakarin-dam",
  "pilok-village",
  "sangkhla-buri-bridge",
  "phu-ruea",
  "chiang-khan-walking-street",
  "skywalk-chiang-khan",
  "pai-canyon",
  "pai-walking-street",
  "ban-rak-thai",
  "pang-ung",
  "khun-dan-dam",
  "nang-rong-waterfall",
  "khao-yai-viewpoint",
  "lam-takhong",
  "wat-phumin",
  "nan-riverside-cafe",
  "road-1256",
  "bo-kluea",
  "sapan-village",
  "samet-nangshe-viewpoint",
  "khao-lak-beach",
  "wat-pha-sorn-kaew",
  "khao-kho-viewpoint",
  "phu-thap-boek",
  "tank-camp-khao-kho",
  "sarasin-bridge",
  "phuket-old-town",
  "prachin-buri-bamboo-garden",
  "ao-manao",
  "khao-chong-krachok",
  "ranong-hot-spring",
  "koh-phayam-pier",
  "wat-phra-that-hariphunchai",
  "wat-phra-that-lampang-luang",
  "phae-mueang-phi-forest-park",
  "kwan-phayao",
  "phu-soi-dao-national-park",
  "thi-lo-su-waterfall",
  "sukhothai-historical-park",
  "wat-phra-si-rattana-mahathat-phitsanulok",
  "bueng-si-fai",
  "kamphaeng-phet-historical-park",
  "bueng-boraphet",
  "huai-kha-khaeng-wildlife-sanctuary",
  "phra-mongkhon-ming-mueang",
  "hin-sam-wan",
  "phanom-rung-historical-park",
  "pa-hin-ngam-national-park",
  "sirindhorn-museum",
  "phu-wiang-national-park",
  "phra-that-na-dun",
  "phu-pha-thoep-national-park",
  "wat-phra-that-phanom",
  "phu-kao-phu-phan-kham-national-park",
  "sala-keoku",
  "phra-maha-chedi-chai-mongkhon",
  "phu-phan-national-park",
  "khao-phra-wihan-national-park",
  "prasat-sikhoraphum",
  "pha-taem-national-park",
  "ban-chiang-archaeological-site",
  "phra-that-kong-khao-noi",
  "the-grand-palace",
  "wat-muang",
  "chao-phraya-dam",
  "phra-prang-sam-yot",
  "phra-pathom-chedi",
  "ko-kret",
  "national-science-museum",
  "ayutthaya-historical-park",
  "bang-pu-recreation-center",
  "don-hoi-lot",
  "amphawa-floating-market",
  "wat-phra-phutthabat",
  "wat-phikun-thong",
  "bueng-chawak",
  "wat-sothon-wararam-worawihan",
  "khao-laem-ya-mu-ko-samet-national-park",
  "prasat-sdok-kok-thom",
  "mu-ko-chang-national-park",
  "phra-nakhon-khiri-historical-park",
  "khao-ngu-stone-park",
  "hat-noppharat-thara-mu-ko-phi-phi-national-park",
  "wat-phra-mahathat-woramahawihan",
  "ao-manao-khao-tanyong-national-park",
  "krue-se-mosque",
  "thale-noi",
  "tarutao-national-park",
  "samila-beach",
  "khao-sok-national-park",
  "hat-chao-mai-national-park",
  "bang-lang-national-park"
];

export const places: Place[] = [
  ...chiangMaiPlaces,
  ...maeHongSonPlaces,
  ...nanPlaces,
  ...chiangRaiPlaces,
  ...lamphunPlaces,
  ...lampangPlaces,
  ...phraePlaces,
  ...phayaoPlaces,
  ...uttaraditPlaces,
  ...takPlaces,
  ...sukhothaiPlaces,
  ...phitsanulokPlaces,
  ...phichitPlaces,
  ...kamphaengPhetPlaces,
  ...nakhonSawanPlaces,
  ...uthaiThaniPlaces,
  ...loeiPlaces,
  ...nakhonRatchasimaPlaces,
  ...amnatCharoenPlaces,
  ...buengKanPlaces,
  ...buriRamPlaces,
  ...chaiyaphumPlaces,
  ...kalasinPlaces,
  ...khonKaenPlaces,
  ...mahaSarakhamPlaces,
  ...mukdahanPlaces,
  ...nakhonPhanomPlaces,
  ...nongBuaLamPhuPlaces,
  ...nongKhaiPlaces,
  ...roiEtPlaces,
  ...sakonNakhonPlaces,
  ...siSaKetPlaces,
  ...surinPlaces,
  ...ubonRatchathaniPlaces,
  ...udonThaniPlaces,
  ...yasothonPlaces,
  ...phetchabunPlaces,
  ...nakhonNayokPlaces,
  ...bangkokPlaces,
  ...angThongPlaces,
  ...chaiNatPlaces,
  ...lopBuriPlaces,
  ...nakhonPathomPlaces,
  ...nonthaburiPlaces,
  ...pathumThaniPlaces,
  ...phraNakhonSiAyutthayaPlaces,
  ...samutPrakanPlaces,
  ...samutSakhonPlaces,
  ...samutSongkhramPlaces,
  ...saraburiPlaces,
  ...singBuriPlaces,
  ...suphanBuriPlaces,
  ...chanthaburiPlaces,
  ...prachinBuriPlaces,
  ...chonburiPlaces,
  ...chachoengsaoPlaces,
  ...rayongPlaces,
  ...saKaeoPlaces,
  ...tratPlaces,
  ...kanchanaburiPlaces,
  ...prachuapKhiriKhanPlaces,
  ...phetchaburiPlaces,
  ...ratchaburiPlaces,
  ...chumphonPlaces,
  ...ranongPlaces,
  ...phangNgaPlaces,
  ...phuketPlaces,
  ...krabiPlaces,
  ...nakhonSiThammaratPlaces,
  ...narathiwatPlaces,
  ...pattaniPlaces,
  ...phatthalungPlaces,
  ...satunPlaces,
  ...songkhlaPlaces,
  ...suratThaniPlaces,
  ...trangPlaces,
  ...yalaPlaces,
].sort((a, b) => placeOrder.indexOf(a.slug) - placeOrder.indexOf(b.slug));
