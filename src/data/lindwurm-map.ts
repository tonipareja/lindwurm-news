/**
 * Data for the interactive map of Lindwurm (/map/).
 *
 * Coordinates are pixels on the map image (public/images/map/lindwurm-map.webp, 1920 x 1080).
 * The map has no names or borders, so region shapes are approximate.
 *
 * To add a lore event, add an entry to `events` with the region it happened in and,
 * if it happened in a named city, the place id. `post` links a Lindwurm Herald article
 * by its slug; `source` links the official text the event comes from.
 */

export const MAP_IMAGE = {
  src: "/images/map/lindwurm-map.webp",
  width: 1920,
  height: 1080,
};

export type MapRegion = {
  id: string;
  name: string;
  /** Short description shown when the region is selected. */
  summary: string;
  /** Where the region's name is written on the map. */
  label: [number, number];
  /** One or more polygons, each a list of [x, y] points. */
  shapes: [number, number][][];
  /** Official page about this nation, if any. */
  source?: string;
};

export type MapPlace = {
  id: string;
  name: string;
  x: number;
  y: number;
  region: string;
};

export type MapEvent = {
  id: string;
  title: string;
  text: string;
  region: string;
  place?: string;
  /** Free text such as "Over a thousand years ago" or "After the Rebuilding of Hawthorn Point". */
  when?: string;
  /** Slug of a Lindwurm Herald post about this event. */
  post?: string;
  /** Official source of the event. */
  source?: string;
};

const NATION = "https://warcrow.com/en/games/warcrow/nation";
const UNIVERSE = "https://warcrow.com/en/universe";
const NEWS = "https://warcrow.com/en/news";

export const regions: MapRegion[] = [
  {
    id: "northern-tribes",
    name: "Northern Tribes",
    summary:
      "The Boreal Lands and the coast of Grjotgard, held for centuries by the orcs and varank of the Northern Tribes. From the cold north they raid humans, dwarves and elves alike.",
    source: `${NATION}/northern-tribes`,
    label: [820, 90],
    shapes: [
      [[380, 0], [1920, 0], [1920, 100], [1700, 150], [1600, 170], [1350, 200], [1280, 260], [1150, 330], [1000, 400], [850, 440], [770, 470], [720, 440], [660, 400], [560, 280], [420, 250]],
    ],
  },
  {
    id: "mounthaven",
    name: "Mounthaven",
    summary:
      "The smallest nation of Lindwurm. Its dwarves live in villages, towns and cities along the mountain ranges, reaching deep into the caverns, devoted to their ancestors and to the Master Plan for the Last War.",
    source: `${NATION}/mounthaven`,
    label: [330, 430],
    shapes: [
      [[60, 440], [200, 420], [300, 330], [420, 280], [550, 330], [640, 400], [690, 425], [720, 480], [760, 520], [700, 580], [620, 600], [560, 620], [450, 640], [350, 600], [250, 640], [100, 600]],
    ],
  },
  {
    id: "feudom",
    name: "Feudom",
    summary:
      "The human kingdom founded by descendants of the ancient Widhta tribes after the fall of the elven empire of Gae Assail. Its knights and priestesses fight under the Moon Goddesses.",
    source: `${NATION}/feudom`,
    label: [990, 500],
    shapes: [
      [[560, 620], [700, 580], [760, 520], [850, 440], [1000, 400], [1150, 330], [1280, 260], [1300, 320], [1260, 450], [1180, 550], [1050, 600], [900, 620], [860, 700], [950, 700], [1100, 690], [1200, 670], [1300, 640], [1310, 760], [1150, 790], [1000, 780], [880, 720], [850, 800], [760, 900], [650, 880], [600, 760]],
    ],
  },
  {
    id: "hegemony-of-embersig",
    name: "Hegemony of Embersig",
    summary:
      "The largest empire of Lindwurm: young, expanding and held together by the Black Legion, its diplomats and its spies. Aestari elves and Ghent dwarves live within its borders.",
    source: `${NATION}/hegemony-of-embersig`,
    label: [370, 990],
    shapes: [
      [[0, 620], [100, 600], [250, 640], [350, 600], [450, 640], [560, 620], [600, 760], [650, 880], [760, 900], [850, 880], [950, 890], [1000, 1080], [0, 1080]],
    ],
  },
  {
    id: "syenann",
    name: "Sÿenann",
    summary:
      "The Great Forest spreads across the land and borders every nation. Its elves are the only beings able to cross its Light Gates, and they settled there after the civil war that ended Gae Assail.",
    source: `${NATION}/syenann`,
    label: [1765, 390],
    shapes: [
      [[1600, 180], [1700, 150], [1920, 100], [1920, 860], [1650, 850], [1640, 740], [1750, 650], [1830, 560], [1760, 450], [1720, 320], [1640, 250]],
      [[1000, 1080], [1010, 950], [1060, 890], [1150, 880], [1240, 920], [1260, 1000], [1240, 1080]],
      [[200, 660], [290, 640], [370, 680], [380, 800], [350, 900], [250, 900], [200, 820]],
    ],
  },
  {
    id: "assail",
    name: "Assail",
    summary:
      "The greatest island of the central archipelago, largely feudal. Half of it lies under the Fog, the reddish and deadly Mist of Lindwurm. The capital of the ancient Elven Empire once stood here.",
    source: `${NEWS}/geography-of-lindwurm`,
    label: [1440, 690],
    shapes: [
      [[1320, 350], [1400, 340], [1470, 420], [1520, 500], [1560, 450], [1620, 500], [1720, 540], [1700, 620], [1600, 640], [1560, 700], [1450, 770], [1350, 790], [1310, 700], [1310, 560], [1350, 450]],
    ],
  },
  {
    id: "merchants-alliance",
    name: "Merchants' Alliance",
    summary:
      "The southern deserts, where the Merchants' Alliance holds power over the lands bathed by the Golden Sea. The Serpent's Path crosses the Baklhia Desert.",
    source: `${NEWS}/geography-of-lindwurm`,
    label: [1450, 1010],
    shapes: [
      [[1240, 1080], [1260, 1000], [1260, 900], [1400, 880], [1650, 870], [1700, 1080]],
    ],
  },
];

export const places: MapPlace[] = [
  { id: "knoll", name: "Knoll", x: 705, y: 415, region: "northern-tribes" },
  { id: "brunna", name: "Brunna", x: 735, y: 505, region: "mounthaven" },
  { id: "havraincourt", name: "Havraincourt", x: 695, y: 690, region: "feudom" },
  { id: "arkhadja", name: "Arkhadja", x: 420, y: 840, region: "hegemony-of-embersig" },
  { id: "nemed", name: "Nemed", x: 1840, y: 520, region: "syenann" },
  { id: "hawthorn-point", name: "Hawthorn Point", x: 1615, y: 622, region: "assail" },
];

export const events: MapEvent[] = [
  {
    id: "fall-of-gae-assail",
    title: "The fall of Gae Assail",
    text: "The elven empire of Gae Assail, whose capital stood on the island of Assail, collapsed in a civil war between two elven factions. A no man's land on the island still hides treasures of that empire.",
    region: "assail",
    when: "More than a thousand years ago",
    source: `${NEWS}/feudom`,
  },
  {
    id: "fog-on-assail",
    title: "The Fog stirs",
    text: "Contained on Assail for centuries, advancing and retreating, the Fog now pulses more intensely and has begun to appear in places no one expected.",
    region: "assail",
    when: "In recent years",
    source: UNIVERSE,
  },
  {
    id: "founding-of-hawthorn-point",
    title: "The founding of Hawthorn Point",
    text: "At some point the Fog withdrew from the south-eastern side of Assail. Sailors driven ashore by a storm landed there and founded the city of Hawthorn Point.",
    region: "assail",
    place: "hawthorn-point",
    source: `${NEWS}/the-world`,
  },
  {
    id: "war-for-hawthorn-point",
    title: "War for the free port",
    text: "The nations rushed to the coast freed from the Fog, and their rival interests grew into armed conflict. After some years Hawthorn Point became a free port and a neutral settlement, though raids on the freed lands never stopped.",
    region: "assail",
    place: "hawthorn-point",
    source: `${NEWS}/the-world`,
  },
  {
    id: "raid-in-the-mists",
    title: "A raid deep within the Mists",
    text: "A party of dwarven explorers ventured into the Mists that surround Hawthorn Point. Zsoka was its sole survivor.",
    region: "assail",
    place: "hawthorn-point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "rebuilding-of-hawthorn-point",
    title: "The Rebuilding of Hawthorn Point",
    text: "The city was rebuilt in great haste. Zsoka chose to stay there with her best friend, the Sÿenann elf Darach, instead of going back to the dwarven lands.",
    region: "assail",
    place: "hawthorn-point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "rise-of-the-widhta",
    title: "The Widhta unite the land",
    text: "The Widhta, a people once ruled by the elves, unified part of the lands torn apart by the elven civil war. Their union became the basis of the Kingdom of Feudom.",
    region: "feudom",
    when: "After the fall of Gae Assail",
    source: `${NEWS}/feudom`,
  },
  {
    id: "treaty-of-the-cauldron",
    title: "The Treaty of the Cauldron",
    text: "Signed when the Kingdom of Feudom was founded, the treaty kept relations between Feudom and the dwarves of Mounthaven peaceful, until the northern invasion raised tensions again.",
    region: "mounthaven",
    source: `${NEWS}/mounthaven`,
  },
  {
    id: "biwa-returns-to-brunna",
    title: "Biwa Stolberg returns to Brunna",
    text: "A few months after the Reconstruction of Hawthorn Point, the Folder Biwa returned to Brunna to expand his knowledge, ready to go where no other Folder had gone before.",
    region: "mounthaven",
    place: "brunna",
    when: "After the Rebuilding of Hawthorn Point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "northern-invasion",
    title: "The Tribes descend from the north",
    text: "Orcs and varank came down from the Boreal Lands and took the dwarven territories of Chains Island and Grjotgard. Mounthaven was forced to sign a non-aggression pact and a trade agreement with the occupying army.",
    region: "northern-tribes",
    source: `${NEWS}/mounthaven`,
  },
  {
    id: "torques-and-tiara",
    title: "The Agreement of the Torques and the Tiara",
    text: "Princess Olga of Mounthaven sealed a pact with Ahlwardt, the Ice Bear, one of the leaders of the Northern Tribes.",
    region: "northern-tribes",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "fog-drives-south",
    title: "Fleeing the Fog",
    text: "The Fog has spread through the northern lands, and the Tribes are moving south, where they expect it to be less widespread.",
    region: "northern-tribes",
    when: "In recent years",
    source: `${NEWS}/the-fog`,
  },
  {
    id: "sandor-akos-mutiny",
    title: "The Crow deserts the Hegemony",
    text: "Born in Arkhadja, Sándor Ákos served the Hegemony loyally until one brutal winter in the Brukkabhan Swamps, when the mutineers were massacred. He fled by ship from Olissipe and reached Hawthorn Point as a sellsword.",
    region: "hegemony-of-embersig",
    place: "arkhadja",
    post: "2026-12-18-sandor-akos-profile-analysis",
    source: `${NEWS}/sandor-akos-lore`,
  },
  {
    id: "meeting-in-arkhadja",
    title: "A secret meeting in Arkhadja",
    text: "Zsoka and Darach travelled to Arkhadja to meet Nayra Caladren, Dean of the Order of the Aeon. Few know of it: the news was whispered by a bird.",
    region: "hegemony-of-embersig",
    place: "arkhadja",
    when: "A couple of years after the Rebuilding of Hawthorn Point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "gathering-at-nemed",
    title: "The gathering at Nemed",
    text: "Every year the Great Aoidoi gather in the clearing of Nemed, in Maevhan, to recount the fall of the Elven Empire at Gae Assail and the Sacrifice of Liberation.",
    region: "syenann",
    place: "nemed",
    when: "Every year",
    source: `${NEWS}/geography-of-lindwurm`,
  },
  {
    id: "forest-of-ashes",
    title: "The Forest of Ashes",
    text: "In Eadhar, the trees of part of the forest began to die for no known reason, until the blight stopped as suddenly as it began. Its people became known as the Ashen.",
    region: "syenann",
    source: `${NATION}/syenann`,
  },
];

/** Lindwurm Herald posts listed under each region, by slug. */
export const relatedPosts: Record<string, string[]> = {
  mounthaven: ["2026-12-18-beasteed-riders-profile"],
  "northern-tribes": ["2026-12-18-tattooist-nerf-december-hotfix"],
  "hegemony-of-embersig": ["2026-12-18-sandor-akos-profile-analysis"],
};
