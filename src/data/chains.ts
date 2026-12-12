/**
 * Chain restaurants and their Chennai branches, generated from OpenStreetMap (ODbL, (c) OpenStreetMap contributors).
 * Pulled Dec 2026 for the Greater Chennai box plus the ECR to Kovalam. OSM coverage is partial: a chain can have
 * more branches in real life than appear here. Pins are OSM locations; no ratings or reviews are invented.
 * Regenerate with the script described in CLAUDE.md, never hand-edit the branch list.
 */
import type { Place } from "./places";

export type Chain = { id: string; name: string; kind: string; veg: boolean; aliases: string[] };

export const CHAINS: Chain[] = [
 {
  "id": "adyar-ananda-bhavan",
  "name": "Adyar Ananda Bhavan (A2B)",
  "kind": "South Indian veg and sweets",
  "veg": true,
  "aliases": [
   "a2b",
   "adyar ananda bhavan",
   "aab",
   "adyar anand bhavan"
  ]
 },
 {
  "id": "saravana-bhavan",
  "name": "Saravana Bhavan",
  "kind": "South Indian veg",
  "veg": true,
  "aliases": [
   "saravana bhavan",
   "saravana bhawan"
  ]
 },
 {
  "id": "sangeetha",
  "name": "Sangeetha Veg Restaurant",
  "kind": "South Indian veg",
  "veg": true,
  "aliases": [
   "sangeetha",
   "sangeethas",
   "hotel sangeetha"
  ]
 },
 {
  "id": "vasantha-bhavan",
  "name": "Vasantha Bhavan",
  "kind": "South Indian veg",
  "veg": true,
  "aliases": [
   "vasantha bhavan",
   "namma veedu vasantha bhavan"
  ]
 },
 {
  "id": "geetham",
  "name": "Geetham Veg",
  "kind": "South Indian veg",
  "veg": true,
  "aliases": [
   "geetham",
   "geetham veg"
  ]
 },
 {
  "id": "cascade",
  "name": "Cascade",
  "kind": "Multi-cuisine",
  "veg": false,
  "aliases": [
   "cascade"
  ]
 },
 {
  "id": "akshayam",
  "name": "Sree Akshayam",
  "kind": "South Indian veg",
  "veg": true,
  "aliases": [
   "akshayam",
   "sree akshayam"
  ]
 },
 {
  "id": "hot-chips",
  "name": "Hot Chips",
  "kind": "Snacks and sweets",
  "veg": true,
  "aliases": [
   "hot chips"
  ]
 },
 {
  "id": "murugan-idli",
  "name": "Murugan Idli Shop",
  "kind": "Tiffin",
  "veg": true,
  "aliases": [
   "murugan idli",
   "murugan idli shop"
  ]
 },
 {
  "id": "buhari",
  "name": "Buhari Hotel",
  "kind": "Biryani and Chinese",
  "veg": false,
  "aliases": [
   "buhari",
   "hotel buhari"
  ]
 },
 {
  "id": "zaitoon",
  "name": "Zaitoon",
  "kind": "Arabian and biryani",
  "veg": false,
  "aliases": [
   "zaitoon"
  ]
 },
 {
  "id": "dindigul-thalappakatti",
  "name": "Dindigul Thalappakatti",
  "kind": "Biryani",
  "veg": false,
  "aliases": [
   "thalappakatti",
   "dindigul thalappakatti",
   "thalapakatti"
  ]
 },
 {
  "id": "anjappar",
  "name": "Anjappar Chettinad",
  "kind": "Chettinad",
  "veg": false,
  "aliases": [
   "anjappar",
   "anjappar chettinad"
  ]
 },
 {
  "id": "ponnusamy",
  "name": "Ponnusamy Hotel",
  "kind": "Non-veg mess",
  "veg": false,
  "aliases": [
   "ponnusamy",
   "ponnusamy hotel"
  ]
 },
 {
  "id": "ratna-cafe",
  "name": "Ratna Cafe",
  "kind": "Tiffin",
  "veg": true,
  "aliases": [
   "ratna",
   "ratna cafe"
  ]
 },
 {
  "id": "sri-krishna-sweets",
  "name": "Sri Krishna Sweets",
  "kind": "Sweets",
  "veg": true,
  "aliases": [
   "sri krishna sweets",
   "krishna sweets",
   "skm"
  ]
 },
 {
  "id": "grand-sweets",
  "name": "Grand Sweets and Snacks",
  "kind": "Sweets",
  "veg": true,
  "aliases": [
   "grand sweets"
  ]
 },
 {
  "id": "ganga-sweets",
  "name": "Ganga Sweets",
  "kind": "Sweets",
  "veg": true,
  "aliases": [
   "ganga sweets"
  ]
 },
 {
  "id": "bombay-halwa",
  "name": "Bombay Halwa House",
  "kind": "Sweets",
  "veg": true,
  "aliases": [
   "bombay halwa",
   "bombay halwa house"
  ]
 },
 {
  "id": "haldirams",
  "name": "Haldiram's",
  "kind": "North Indian snacks and sweets",
  "veg": true,
  "aliases": [
   "haldiram",
   "haldirams"
  ]
 },
 {
  "id": "amma-unavagam",
  "name": "Amma Unavagam",
  "kind": "Subsidised canteen",
  "veg": true,
  "aliases": [
   "amma unavagam",
   "amma canteen"
  ]
 },
 {
  "id": "madras-coffee-house",
  "name": "Madras Coffee House",
  "kind": "Filter coffee",
  "veg": true,
  "aliases": [
   "madras coffee house"
  ]
 },
 {
  "id": "chai-kings",
  "name": "Chai Kings",
  "kind": "Tea and snacks",
  "veg": true,
  "aliases": [
   "chai kings"
  ]
 },
 {
  "id": "mainland-china",
  "name": "Mainland China",
  "kind": "Chinese",
  "veg": false,
  "aliases": [
   "mainland china"
  ]
 },
 {
  "id": "wangs-kitchen",
  "name": "Wang's Kitchen",
  "kind": "Chinese",
  "veg": false,
  "aliases": [
   "wangs kitchen",
   "wang's kitchen"
  ]
 },
 {
  "id": "barbeque-nation",
  "name": "Barbeque Nation",
  "kind": "Grill buffet",
  "veg": false,
  "aliases": [
   "barbeque nation",
   "bbq nation"
  ]
 },
 {
  "id": "wow-momo",
  "name": "Wow! Momo",
  "kind": "Momos",
  "veg": false,
  "aliases": [
   "wow momo",
   "momo"
  ]
 },
 {
  "id": "dominos",
  "name": "Domino's Pizza",
  "kind": "Pizza",
  "veg": false,
  "aliases": [
   "dominos",
   "domino's",
   "dominoes",
   "pizza"
  ]
 },
 {
  "id": "pizza-hut",
  "name": "Pizza Hut",
  "kind": "Pizza",
  "veg": false,
  "aliases": [
   "pizza hut",
   "pizza"
  ]
 },
 {
  "id": "kfc",
  "name": "KFC",
  "kind": "Fried chicken",
  "veg": false,
  "aliases": [
   "kfc",
   "fried chicken"
  ]
 },
 {
  "id": "mcdonalds",
  "name": "McDonald's",
  "kind": "Burgers",
  "veg": false,
  "aliases": [
   "mcdonalds",
   "mcdonald's",
   "mcd",
   "burger"
  ]
 },
 {
  "id": "burger-king",
  "name": "Burger King",
  "kind": "Burgers",
  "veg": false,
  "aliases": [
   "burger king",
   "bk",
   "burger"
  ]
 },
 {
  "id": "subway",
  "name": "Subway",
  "kind": "Sandwiches",
  "veg": false,
  "aliases": [
   "subway",
   "sandwich"
  ]
 },
 {
  "id": "starbucks",
  "name": "Starbucks",
  "kind": "Cafe",
  "veg": false,
  "aliases": [
   "starbucks"
  ]
 },
 {
  "id": "ccd",
  "name": "Cafe Coffee Day",
  "kind": "Cafe",
  "veg": false,
  "aliases": [
   "cafe coffee day",
   "ccd"
  ]
 },
 {
  "id": "baskin-robbins",
  "name": "Baskin Robbins",
  "kind": "Ice cream",
  "veg": false,
  "aliases": [
   "baskin robbins",
   "baskin",
   "ice cream"
  ]
 },
 {
  "id": "ibaco",
  "name": "Ibaco",
  "kind": "Ice cream",
  "veg": false,
  "aliases": [
   "ibaco",
   "ice cream"
  ]
 },
 {
  "id": "copper-kitchen",
  "name": "Copper Kitchen",
  "kind": "Multi-cuisine",
  "veg": false,
  "aliases": [
   "copper kitchen"
  ]
 },
 {
  "id": "royal-sandwich",
  "name": "Royal Sandwich",
  "kind": "Sandwiches",
  "veg": true,
  "aliases": [
   "royal sandwich"
  ]
 },
 {
  "id": "california-burrito",
  "name": "California Burrito",
  "kind": "Burritos and Tex-Mex",
  "veg": false,
  "aliases": [
   "cali burrito",
   "california burrito",
   "burrito",
   "burritos"
  ]
 },
 {
  "id": "loiee",
  "name": "Loiee",
  "kind": "Cafe and desserts",
  "veg": false,
  "aliases": [
   "loiee"
  ]
 }
];

type B = [chain: string, lng: number, lat: number, area: string, hours?: string | null];
const RAW: B[] = [
 ["adyar-ananda-bhavan",80.19041,12.98056,"Chennai",null],
 ["adyar-ananda-bhavan",80.26775,13.034,"Mylapore",null],
 ["adyar-ananda-bhavan",80.25824,12.99681,"Thiruvanmiyur",null],
 ["adyar-ananda-bhavan",80.20611,13.04835,"Vadapalani",null],
 ["adyar-ananda-bhavan",80.14351,12.9575,"Pallavaram",null],
 ["adyar-ananda-bhavan",80.25743,13.00534,"Adyar",null],
 ["adyar-ananda-bhavan",80.22504,13.0151,"Guindy",null],
 ["adyar-ananda-bhavan",80.28476,13.11821,"Thiruvottriyur High Road","07:00-22:00"],
 ["adyar-ananda-bhavan",80.28492,13.08864,"George Town",null],
 ["adyar-ananda-bhavan",80.11755,12.92878,"Muthuranga Mudali Street",null],
 ["adyar-ananda-bhavan",80.20362,13.08495,"Anna Nagar",null],
 ["adyar-ananda-bhavan",80.25252,12.93613,"ECR",null],
 ["adyar-ananda-bhavan",80.23049,13.03637,"T. Nagar",null],
 ["adyar-ananda-bhavan",80.26093,13.07708,"Egmore",null],
 ["adyar-ananda-bhavan",80.2418,13.10833,"Srivallur High Rd",null],
 ["adyar-ananda-bhavan",80.28856,13.11375,"P.A.N Rajarathinam Road",null],
 ["adyar-ananda-bhavan",80.27668,13.05855,"Triplicane",null],
 ["adyar-ananda-bhavan",80.27494,13.08238,"Park Town",null],
 ["adyar-ananda-bhavan",80.18766,12.96205,"Medavakkam Main Road",null],
 ["adyar-ananda-bhavan",80.18509,13.08826,"Ambattur Estate Rd",null],
 ["adyar-ananda-bhavan",80.18172,13.08082,"Koyambedu",null],
 ["adyar-ananda-bhavan",80.24553,13.10807,"Perambur High Road",null],
 ["adyar-ananda-bhavan",80.25415,13.08583,"Egmore",null],
 ["adyar-ananda-bhavan",80.04787,12.83322,"Grand Southern Trunk Road",null],
 ["adyar-ananda-bhavan",80.22492,13.0843,"Anna Nagar",null],
 ["adyar-ananda-bhavan",80.29168,13.10817,"George Town",null],
 ["adyar-ananda-bhavan",80.10295,13.12016,"Chennai Tiruvallur High Road",null],
 ["adyar-ananda-bhavan",80.20342,13.0714,"Koyambedu",null],
 ["adyar-ananda-bhavan",80.19923,13.17058,"Chennai",null],
 ["adyar-ananda-bhavan",80.20419,13.06842,"Koyambedu",null],
 ["adyar-ananda-bhavan",80.19221,13.01495,"St. Thomas Mount",null],
 ["adyar-ananda-bhavan",80.22643,12.87366,"Chennai",null],
 ["adyar-ananda-bhavan",80.22506,13.07753,"Anna Nagar",null],
 ["adyar-ananda-bhavan",80.1604,13.23132,"Chennai",null],
 ["adyar-ananda-bhavan",80.23762,13.04094,"T. Nagar",null],
 ["adyar-ananda-bhavan",80.26791,13.03447,"Mylapore",null],
 ["adyar-ananda-bhavan",80.11963,12.92427,"Chennai",null],
 ["adyar-ananda-bhavan",80.22034,12.97316,"Velachery",null],
 ["adyar-ananda-bhavan",80.13931,13.01078,"Chennai",null],
 ["saravana-bhavan",80.2645,13.04433,"Mylapore",null],
 ["saravana-bhavan",80.21258,13.03524,"Ashok Nagar",null],
 ["saravana-bhavan",80.21262,13.03482,"Ashok Nagar",null],
 ["saravana-bhavan",80.24597,12.98559,"Tharamani",null],
 ["saravana-bhavan",80.1982,13.08742,"Anna Nagar",null],
 ["saravana-bhavan",80.26229,13.07686,"Egmore",null],
 ["saravana-bhavan",80.2126,13.03613,"Ashok Nagar",null],
 ["saravana-bhavan",80.21379,13.05104,"Vadapalani",null],
 ["saravana-bhavan",80.25622,13.05439,"Gopalapuram",null],
 ["saravana-bhavan",80.20615,13.02241,"Ashok Nagar",null],
 ["saravana-bhavan",80.19019,12.99635,"St. Thomas Mount",null],
 ["sangeetha",80.26765,13.03237,"Mylapore",null],
 ["sangeetha",80.20307,13.07187,"Koyambedu",null],
 ["sangeetha",80.28757,13.08893,"George Town",null],
 ["sangeetha",80.22465,13.07019,"Nelson Manickam Road","07:00-22:00"],
 ["sangeetha",80.24931,13.03547,"Alwarpet",null],
 ["sangeetha",80.07628,12.87034,"Vandalur",null],
 ["sangeetha",80.0896,12.89726,"Chennai",null],
 ["sangeetha",80.21116,13.02957,"Ashok Nagar",null],
 ["sangeetha",80.22611,12.85219,"Rajiv Gandhi Street, Navalur, OMR",null],
 ["sangeetha",80.19364,12.94847,"Chennai",null],
 ["sangeetha",80.17622,13.02587,"Chennai",null],
 ["vasantha-bhavan",80.2685,13.03225,"Mylapore",null],
 ["vasantha-bhavan",80.20762,13.04924,"Vadapalani",null],
 ["vasantha-bhavan",80.2561,13.0005,"Adyar",null],
 ["vasantha-bhavan",80.13909,12.94943,"Chennai",null],
 ["vasantha-bhavan",80.24572,13.0622,"Nungambakkam",null],
 ["vasantha-bhavan",80.21173,13.05723,"Vadapalani",null],
 ["vasantha-bhavan",80.11751,12.92744,"Chennai",null],
 ["geetham",80.24039,12.8246,"ECR (Muttukadu)","06:30-22:30"],
 ["geetham",80.21826,12.98841,"Velachery","06:00-00:00"],
 ["geetham",80.20521,13.07027,"Koyambedu",null],
 ["geetham",80.17888,12.91851,"Chennai",null],
 ["cascade",80.26811,12.99615,"Besant Nagar",null],
 ["akshayam",80.21951,12.97335,"Velachery",null],
 ["akshayam",80.15119,13.11948,"Chennai",null],
 ["hot-chips",80.20629,13.06708,"Koyambedu",null],
 ["hot-chips",80.13365,12.9428,"Chennai",null],
 ["hot-chips",80.25604,12.98804,"Thiruvanmiyur",null],
 ["hot-chips",80.22769,12.97961,"Velachery",null],
 ["hot-chips",80.04887,12.83323,"Chennai",null],
 ["hot-chips",80.15119,13.11948,"Chennai",null],
 ["hot-chips",80.21218,13.03674,"Ashok Nagar","07:30-22:30"],
 ["hot-chips",80.19142,12.97273,"Chennai",null],
 ["hot-chips",80.28678,13.08875,"George Town",null],
 ["hot-chips",80.23118,13.04085,"T. Nagar",null],
 ["hot-chips",80.28778,13.09973,"Sowcarpet",null],
 ["hot-chips",80.28043,13.09829,"Sowcarpet",null],
 ["hot-chips",80.27992,13.10095,"Sowcarpet",null],
 ["hot-chips",80.19695,12.92084,"Chennai",null],
 ["hot-chips",80.27003,13.03209,"Mylapore",null],
 ["hot-chips",80.14569,12.94549,"Chennai",null],
 ["hot-chips",80.21282,12.98961,"Velachery",null],
 ["hot-chips",80.19381,12.98569,"Alandur",null],
 ["murugan-idli",80.17425,13.09507,"Chennai",null],
 ["murugan-idli",80.28786,13.08911,"George Town",null],
 ["murugan-idli",80.23016,13.03782,"T. Nagar",null],
 ["murugan-idli",80.18821,12.98252,"Chennai",null],
 ["murugan-idli",80.23286,13.04538,"T. Nagar",null],
 ["buhari",80.19344,13.01416,"St. Thomas Mount",null],
 ["buhari",80.26153,13.07772,"Egmore",null],
 ["buhari",80.16988,13.0818,"Bharathi Salai, 4th Block, Mogappair West, Ambattur Industrial Estate","11:30-23:00"],
 ["buhari",80.25352,12.94257,"ECR",null],
 ["buhari",80.24476,13.04735,"T. Nagar",null],
 ["buhari",80.2265,12.97942,"Velachery",null],
 ["buhari",80.22436,13.07962,"Anna Nagar",null],
 ["buhari",80.14368,12.95843,"Pallavaram",null],
 ["zaitoon",80.22551,13.08351,"Anna Nagar",null],
 ["zaitoon",80.2195,12.97314,"Velachery",null],
 ["zaitoon",80.24364,13.06323,"Nungambakkam",null],
 ["zaitoon",80.1427,12.91061,"Agaram Main Road",null],
 ["dindigul-thalappakatti",80.20959,13.08231,"Anna Nagar","11:00-23:00"],
 ["dindigul-thalappakatti",80.21933,12.97743,"Velachery","10:00-13:00"],
 ["dindigul-thalappakatti",80.1427,12.95469,"Pallavaram",null],
 ["dindigul-thalappakatti",80.25034,13.05394,"Cathedral Road",null],
 ["dindigul-thalappakatti",80.21619,13.03124,"Ashok Nagar","11:00-23:00"],
 ["dindigul-thalappakatti",80.23835,13.03369,"T. Nagar","09:00-21:00"],
 ["dindigul-thalappakatti",80.27243,13.00274,"Besant Nagar",null],
 ["dindigul-thalappakatti",80.20698,13.00752,"Alandur",null],
 ["anjappar",80.25084,13.00657,"Adyar",null],
 ["anjappar",80.14209,12.95369,"Pallavaram","08:00-22:50"],
 ["anjappar",80.24851,13.05573,"Thousand Lights",null],
 ["anjappar",80.21835,12.98886,"Velachery",null],
 ["anjappar",80.18427,12.92008,"Chennai",null],
 ["anjappar",80.19755,13.08074,"Koyambedu",null],
 ["anjappar",80.11042,12.92494,"Chennai",null],
 ["ponnusamy",80.22271,13.01316,"Guindy",null],
 ["ponnusamy",80.2455,13.06097,"Nungambakkam",null],
 ["ratna-cafe",80.26898,13.03232,"Mylapore","07:30-22:00"],
 ["ratna-cafe",80.2594,13.00795,"Adyar",null],
 ["ratna-cafe",80.25732,13.00628,"Adyar",null],
 ["sri-krishna-sweets",80.2099,13.04937,"Vadapalani",null],
 ["sri-krishna-sweets",80.21295,13.03456,"Ashok Nagar",null],
 ["sri-krishna-sweets",80.21923,13.0844,"Anna Nagar",null],
 ["sri-krishna-sweets",80.25498,13.03941,"Alwarpet",null],
 ["sri-krishna-sweets",80.23013,13.04324,"T. Nagar",null],
 ["grand-sweets",80.25364,13.00756,"Adyar",null],
 ["ganga-sweets",80.22165,12.97598,"Velachery",null],
 ["ganga-sweets",80.20168,13.12821,"Chennai",null],
 ["ganga-sweets",80.17037,13.02818,"Chennai","08:00-21:00"],
 ["bombay-halwa",80.26743,13.03838,"Mylapore",null],
 ["bombay-halwa",80.27176,13.06887,"Chintadripet",null],
 ["bombay-halwa",80.24499,13.0852,"Chetpet",null],
 ["haldirams",80.26699,13.04537,"Mylapore",null],
 ["haldirams",80.22086,12.97194,"Velachery",null],
 ["amma-unavagam",80.19897,13.08526,"Koyambedu",null],
 ["amma-unavagam",80.23323,12.93412,"OMR",null],
 ["amma-unavagam",80.31551,13.1881,"Chennai",null],
 ["amma-unavagam",80.31674,13.18512,"Chennai",null],
 ["amma-unavagam",80.20915,13.10303,"Anna Nagar",null],
 ["amma-unavagam",80.18374,12.9796,"Chennai",null],
 ["amma-unavagam",80.03262,12.79178,"Chennai","08:00-22:00"],
 ["amma-unavagam",80.02596,12.80303,"Chennai",null],
 ["amma-unavagam",80.13474,12.92236,"Chennai",null],
 ["madras-coffee-house",80.23686,13.04694,"T. Nagar",null],
 ["madras-coffee-house",80.24719,13.05575,"Nungambakkam",null],
 ["madras-coffee-house",80.27029,12.99619,"Besant Nagar",null],
 ["madras-coffee-house",80.27487,13.08277,"Park Town","05:00-22:00"],
 ["madras-coffee-house",80.24317,13.0399,"T. Nagar",null],
 ["madras-coffee-house",80.20238,13.08512,"Anna Nagar",null],
 ["madras-coffee-house",80.21893,12.98904,"Velachery",null],
 ["madras-coffee-house",80.13509,12.9441,"Chennai",null],
 ["chai-kings",80.27029,12.99622,"Besant Nagar",null],
 ["chai-kings",80.25749,13.05779,"Royapettah",null],
 ["chai-kings",80.20139,13.08568,"Anna Nagar",null],
 ["mainland-china",80.24217,13.06592,"Nungambakkam",null],
 ["mainland-china",80.24616,13.03158,"RA Puram",null],
 ["mainland-china",80.21704,12.99116,"Velachery",null],
 ["wangs-kitchen",80.24815,13.06103,"Nungambakkam",null],
 ["wangs-kitchen",80.1918,12.97304,"Chennai",null],
 ["wangs-kitchen",80.22231,12.97676,"Velachery",null],
 ["barbeque-nation",80.23807,12.94379,"Chennai",null],
 ["barbeque-nation",80.2199,12.97204,"Velachery",null],
 ["barbeque-nation",80.13097,12.94013,"Chennai",null],
 ["wow-momo",80.16398,12.98068,"Chennai",null],
 ["wow-momo",80.21712,12.99113,"Velachery",null],
 ["wow-momo",80.16556,12.98369,"Chennai",null],
 ["wow-momo",80.16275,12.98078,"Chennai",null],
 ["wow-momo",80.21985,12.97208,"Velachery",null],
 ["wow-momo",80.15029,13.12361,"Chennai",null],
 ["wow-momo",80.24071,12.84835,"Chennai",null],
 ["wow-momo",80.19698,13.08076,"Koyambedu",null],
 ["dominos",80.24966,13.03549,"Alwarpet",null],
 ["dominos",80.16407,13.03165,"Chennai",null],
 ["dominos",80.21349,13.03443,"Ashok Nagar",null],
 ["dominos",80.26412,13.0267,"Mylapore",null],
 ["dominos",80.2296,12.98125,"Velachery",null],
 ["dominos",80.21936,12.9729,"Velachery",null],
 ["dominos",80.23173,12.92788,"Chennai",null],
 ["dominos",80.18833,12.98344,"4th Main Road",null],
 ["dominos",80.25,13.07996,"Egmore",null],
 ["dominos",80.21839,13.09061,"Anna Nagar",null],
 ["dominos",80.14487,12.92228,"Chennai",null],
 ["dominos",80.14192,12.97154,"Pallavaram",null],
 ["dominos",80.04771,12.83301,"Chennai",null],
 ["dominos",80.14341,12.9121,"Chennai",null],
 ["dominos",80.2738,13.06623,"Triplicane",null],
 ["dominos",80.22975,12.82983,"ECR (Muttukadu)",null],
 ["dominos",80.24667,13.05317,"Nungambakkam",null],
 ["dominos",80.19888,12.98026,"Chennai",null],
 ["dominos",80.26179,13.06164,"Anna Salai",null],
 ["dominos",80.217,12.99145,"Velachery",null],
 ["dominos",80.15229,13.06324,"Chennai",null],
 ["dominos",80.22332,12.79638,"Chennai",null],
 ["dominos",80.19822,13.04096,"Ashok Nagar","11:00-23:00"],
 ["dominos",80.2239,13.07059,"Chennai",null],
 ["dominos",80.16897,13.02954,"Chennai",null],
 ["dominos",80.23064,12.99243,"Guindy / Adyar",null],
 ["dominos",80.04562,12.82337,"Chennai",null],
 ["dominos",80.1065,12.9261,"Chennai",null],
 ["dominos",80.02147,12.79618,"HIG-55, Vallal MGR Salai",null],
 ["dominos",80.15262,12.84379,"Chennai",null],
 ["dominos",80.15121,13.12453,"Chennai",null],
 ["pizza-hut",80.25182,13.00559,"Adyar",null],
 ["pizza-hut",80.24328,13.06543,"Nungambakkam",null],
 ["pizza-hut",80.24594,12.98564,"Tharamani",null],
 ["pizza-hut",80.19638,13.04758,"Vadapalani",null],
 ["pizza-hut",80.1445,12.95807,"Pallavaram",null],
 ["pizza-hut",80.25741,13.00651,"Adyar",null],
 ["pizza-hut",80.19686,13.08084,"Koyambedu",null],
 ["kfc",80.22162,13.07386,"Anna Nagar",null],
 ["kfc",80.21921,12.97262,"Velachery",null],
 ["kfc",80.18424,13.02051,"Chennai",null],
 ["kfc",80.22798,13.11703,"Chennai",null],
 ["kfc",80.27557,13.02628,"Santhome",null],
 ["kfc",80.14327,12.92272,"Chennai",null],
 ["kfc",80.13426,12.94331,"Chennai",null],
 ["kfc",80.20264,13.07219,"Koyambedu",null],
 ["kfc",80.2474,13.05344,"Nungambakkam",null],
 ["kfc",80.27075,13.00051,"Besant Nagar",null],
 ["kfc",80.21152,13.03166,"Ashok Nagar","12:00-02:30"],
 ["kfc",80.217,12.9915,"Velachery",null],
 ["kfc",80.27038,13.0836,"Park Town",null],
 ["kfc",80.27495,13.08231,"Park Town","09:00-21:00"],
 ["kfc",80.07589,12.86951,"Vandalur",null],
 ["kfc",80.2985,13.1482,"Chennai",null],
 ["kfc",80.16285,12.98085,"Chennai",null],
 ["kfc",80.16767,12.9845,"Chennai",null],
 ["kfc",80.24152,13.04001,"T. Nagar",null],
 ["kfc",80.19701,13.08084,"Koyambedu",null],
 ["kfc",80.25746,12.96796,"Thiruvanmiyur",null],
 ["kfc",80.07034,13.0451,"Chennai",null],
 ["kfc",80.14907,13.12108,"Chennai - Tiruttani - Renigunta Road",null],
 ["mcdonalds",80.22143,13.07387,"Anna Nagar",null],
 ["mcdonalds",80.27413,13.04295,"Marina Beach",null],
 ["mcdonalds",80.21986,12.97239,"Velachery","10:00-22:00"],
 ["mcdonalds",80.21722,13.08492,"Anna Nagar",null],
 ["mcdonalds",80.24023,13.08328,"Chetpet",null],
 ["mcdonalds",80.25423,13.00684,"Adyar",null],
 ["mcdonalds",80.02546,12.80229,"Chennai",null],
 ["mcdonalds",80.25016,13.05433,"Cathedral Road",null],
 ["mcdonalds",80.26194,13.06171,"Anna Salai",null],
 ["mcdonalds",80.2364,13.041,"T. Nagar",null],
 ["mcdonalds",80.21982,12.972,"Velachery",null],
 ["mcdonalds",80.19774,13.08072,"Koyambedu",null],
 ["mcdonalds",80.18173,13.0424,"Chennai",null],
 ["mcdonalds",80.2111,13.03172,"Ashok Nagar","09:00-21:00"],
 ["mcdonalds",80.07311,13.04547,"Chennai",null],
 ["mcdonalds",80.15247,13.12523,"Chennai",null],
 ["burger-king",80.21701,12.99155,"Velachery",null],
 ["burger-king",80.22644,12.87377,"Chennai",null],
 ["burger-king",80.25324,12.94307,"ECR",null],
 ["burger-king",80.1974,13.0805,"Koyambedu",null],
 ["burger-king",80.04765,12.83299,"Chennai",null],
 ["subway",80.24872,13.06141,"Nungambakkam",null],
 ["subway",80.23268,13.02664,"Kotturpuram",null],
 ["subway",80.25158,12.92694,"ECR (Injambakkam)",null],
 ["subway",80.17385,13.02188,"Chennai",null],
 ["subway",80.24546,13.02971,"RA Puram",null],
 ["subway",80.26212,13.07419,"Egmore",null],
 ["subway",80.22875,12.83341,"ECR (Muttukadu)",null],
 ["subway",80.09291,12.90067,"Chennai",null],
 ["subway",80.1625,12.98067,"Chennai",null],
 ["subway",80.14384,12.95688,"Pallavaram",null],
 ["starbucks",80.21244,13.08509,"Anna Nagar","09:00-23:00"],
 ["starbucks",80.24857,13.02928,"RA Puram",null],
 ["starbucks",80.21701,12.9917,"Velachery",null],
 ["starbucks",80.24052,12.94976,"Chennai",null],
 ["starbucks",80.16889,13.02957,"Chennai","08:00-18:00"],
 ["ccd",80.25185,12.99987,"Adyar",null],
 ["ccd",80.26965,13.00082,"Besant Nagar",null],
 ["ccd",80.15208,12.92288,"Chennai",null],
 ["ccd",80.24002,13.08352,"Chetpet",null],
 ["ccd",80.20192,13.08689,"Anna Nagar",null],
 ["ccd",80.24574,13.04855,"T. Nagar",null],
 ["ccd",80.16156,12.92269,"Chennai",null],
 ["ccd",80.16932,13.08252,"Mogappair Main Road, Mogappair West, Ambattur Industrial Estate","11:00-22:00"],
 ["ccd",80.25722,13.04958,"Cathedral Road",null],
 ["ccd",80.24968,13.0554,"Thousand Lights",null],
 ["ccd",80.1677,12.98456,"Chennai",null],
 ["ccd",80.19742,13.0808,"Koyambedu",null],
 ["ccd",80.23651,13.04708,"T. Nagar",null],
 ["ccd",80.23424,12.99131,"Guindy / Adyar",null],
 ["ccd",80.23676,13.03755,"T. Nagar",null],
 ["ccd",80.23627,13.0373,"T. Nagar",null],
 ["baskin-robbins",80.2454,13.0297,"RA Puram",null],
 ["baskin-robbins",80.18889,12.96634,"Chennai",null],
 ["baskin-robbins",80.16258,12.98072,"Chennai",null],
 ["baskin-robbins",80.12591,12.93511,"Chennai",null],
 ["baskin-robbins",80.21757,12.9827,"Velachery",null],
 ["baskin-robbins",80.1958,13.08161,"Koyambedu",null],
 ["baskin-robbins",80.23613,13.04685,"T. Nagar",null],
 ["baskin-robbins",80.15275,13.12505,"Vanagaram - Ambathur - Puzhal Road",null],
 ["ibaco",80.23044,12.92514,"Rajiv Gandhi Salai",null],
 ["ibaco",80.14259,12.97138,"Pallavaram",null],
 ["ibaco",80.19821,12.96429,"Chennai",null],
 ["ibaco",80.19226,12.975,"Medavakkam Main Road",null],
 ["ibaco",80.2643,13.03768,"Mylapore",null],
 ["ibaco",80.25246,13.03876,"Alwarpet",null],
 ["ibaco",80.24012,13.04984,"Nungambakkam",null],
 ["ibaco",80.22235,12.97678,"Velachery",null],
 ["copper-kitchen",80.21868,12.98992,"Velachery",null],
 ["copper-kitchen",80.16174,12.9225,"Chennai",null],
 ["copper-kitchen",80.14442,12.95941,"Pallavaram","09:00-23:30"],
 ["royal-sandwich",80.25336,13.0338,"Alwarpet","09:30-21:30"],
 ["royal-sandwich",80.25031,13.02909,"RA Puram",null],
 ["royal-sandwich",80.24101,13.01715,"Kotturpuram",null],
 ["california-burrito",80.13898,12.94934,"Chromepet",null],
 ["loiee",80.19973,12.9936,"Alandur",null],
 ["loiee",80.14871,12.96823,"Pallavaram",null],
 ["loiee",80.14963,12.92251,"Chennai",null],
 ["loiee",80.14227,12.95417,"Pallavaram",null],
 ["loiee",80.14277,12.91041,"Chennai",null],
 ["loiee",80.10268,12.92591,"Chennai",null],
 ["loiee",80.13857,12.93837,"Chennai",null],
];

const byId = new Map(CHAINS.map((c) => [c.id, c]));
const counter: Record<string, number> = {};

export const chainPlaces: Place[] = RAW.map(([chain, lng, lat, area, hours]) => {
  const c = byId.get(chain)!;
  counter[chain] = (counter[chain] ?? 0) + 1;
  return {
    id: `${chain}-${counter[chain]}`,
    name: { en: c.name },
    category: "chain",
    sub: c.kind,
    area,
    coords: [lng, lat],
    hours: hours ?? undefined,
    hoursText: hours ? hours.replace(/^(\d\d:\d\d)-(\d\d:\d\d)$/, "$1 to $2") : "Hours not listed, check before you go",
    tags: ["chain", chain],
    aliases: c.aliases,
    veg: c.veg ? true : undefined,
    notes: `${c.name} branch (location from OpenStreetMap, may be approximate).`,
  };
});
