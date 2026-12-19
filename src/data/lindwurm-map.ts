/**
 * Data for the interactive map of Lindwurm (/map/).
 *
 * Coordinates are pixels on the map image (public/images/map/lindwurm-map.webp, 1920 x 1377).
 * Borders are not drawn on the official map, so region shapes are approximate.
 *
 * To add a lore event, add an entry to `events` with the region it happened in and,
 * if it happened in a named city, the place id. `post` links a Lindwurm Herald article
 * by its slug; `source` links the official text the event comes from.
 */

export const MAP_IMAGE = {
  src: "/images/map/lindwurm-map.webp",
  width: 1920,
  height: 1377,
};

export type MapRegion = {
  id: string;
  name: string;
  /** Short description shown when the region is selected. */
  summary: string;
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

export const regions: MapRegion[] = [
  {
    id: "northern-tribes",
    name: "Northern Tribes",
    summary:
      "The Boreal Lands, held for centuries by the orcs and varank of the Northern Tribes. From the cold north they raid humans, dwarves and elves alike.",
    source: `${NATION}/northern-tribes`,
    shapes: [
      [
        [380, 170], [470, 140], [1000, 60], [1700, 40], [1890, 60], [1890, 330], [1740, 320], [1560, 290],
        [1320, 260], [1200, 330], [1000, 380], [820, 330], [720, 430], [660, 450], [600, 380], [540, 250], [430, 240],
      ],
    ],
  },
  {
    id: "mounthaven",
    name: "Mounthaven",
    summary:
      "The smallest nation of Lindwurm and the home of the dwarves, devoted to their ancestors and to the Master Plan they have prepared for the Last War.",
    source: `${NATION}/mounthaven`,
    shapes: [
      [
        [60, 480], [300, 350], [430, 330], [560, 420], [650, 450], [760, 470], [840, 520], [800, 600], [700, 660],
        [620, 700], [560, 780], [420, 820], [250, 700], [60, 760],
      ],
    ],
  },
  {
    id: "feudom",
    name: "Feudom",
    summary:
      "The human kingdom founded by descendants of the ancient Widhta tribes after the fall of the elven empire of Gae Assail. Its knights and priestesses fight under the Moon Goddesses.",
    source: `${NATION}/feudom`,
    shapes: [
      [
        [640, 720], [720, 650], [820, 600], [870, 520], [1000, 420], [1200, 350], [1380, 380], [1350, 600],
        [1280, 800], [1100, 830], [900, 780], [820, 820], [700, 790],
      ],
    ],
  },
  {
    id: "hegemony-of-embersig",
    name: "Hegemony of Embersig",
    summary:
      "A young, expanding human empire held together by the Black Legion, its diplomats and its spies. Aestari elves and Ghent dwarves live within its borders.",
    source: `${NATION}/hegemony-of-embersig`,
    shapes: [
      [
        [40, 780], [250, 720], [420, 840], [560, 800], [700, 860], [860, 880], [1000, 960], [980, 1200],
        [1000, 1340], [40, 1340],
      ],
    ],
  },
  {
    id: "syenann",
    name: "Sÿenann",
    summary:
      "The elves of the Great Forest, the only beings able to cross its portals of light. They settled there after the civil war that ended Gae Assail.",
    source: `${NATION}/syenann`,
    shapes: [
      [
        [1720, 320], [1890, 320], [1890, 1000], [1760, 980], [1680, 800], [1740, 660], [1770, 560], [1700, 450],
      ],
    ],
  },
  {
    id: "the-fog",
    name: "The Fog",
    summary:
      "The Mist of Lindwurm: reddish and deadly. For centuries it stayed contained in a few regions, but it now pulses more strongly and appears in unexpected places.",
    source: UNIVERSE,
    shapes: [
      [
        [1430, 320], [1550, 340], [1600, 450], [1700, 500], [1760, 560], [1700, 640], [1560, 720], [1500, 760],
        [1360, 830], [1240, 840], [1240, 800], [1340, 760], [1380, 650], [1400, 520], [1430, 420],
      ],
      [
        [1320, 300], [1360, 230], [1540, 110], [1570, 130], [1500, 230], [1420, 300],
      ],
    ],
  },
];

export const places: MapPlace[] = [
  { id: "knoll", name: "Knoll", x: 662, y: 418, region: "northern-tribes" },
  { id: "brunna", name: "Brunna", x: 728, y: 525, region: "mounthaven" },
  { id: "havraincourt", name: "Havraincourt", x: 670, y: 705, region: "feudom" },
  { id: "arkhadja", name: "Arkhadja", x: 434, y: 916, region: "hegemony-of-embersig" },
  { id: "nemed", name: "Nemed", x: 1856, y: 561, region: "syenann" },
  { id: "hawthorn-point", name: "Hawthorn Point", x: 1701, y: 610, region: "the-fog" },
];

export const events: MapEvent[] = [
  {
    id: "fog-spreads",
    title: "The Fog stirs",
    text: "Contained for centuries in regions such as the island of Assail, the Fog now pulses more intensely and has begun to appear in places no one expected.",
    region: "the-fog",
    when: "In recent years",
    source: UNIVERSE,
  },
  {
    id: "raid-in-the-mists",
    title: "A raid deep within the Mists",
    text: "A party of dwarven explorers ventured into the Mists that surround Hawthorn Point. Zsoka was its sole survivor.",
    region: "the-fog",
    place: "hawthorn-point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "rebuilding-of-hawthorn-point",
    title: "The Rebuilding of Hawthorn Point",
    text: "The coastal city was rebuilt in great haste. Zsoka chose to stay there with her best friend, the Sÿenann elf Darach, instead of going back to the dwarven lands.",
    region: "the-fog",
    place: "hawthorn-point",
    source: `${NATION}/mounthaven`,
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
    id: "meeting-in-arkhadja",
    title: "A secret meeting in Arkhadja",
    text: "Zsoka and Darach travelled to Arkhadja to meet Nayra Caladren, Dean of the Order of the Aeon. Few know of it: the news was whispered by a bird.",
    region: "hegemony-of-embersig",
    place: "arkhadja",
    when: "A couple of years after the Rebuilding of Hawthorn Point",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "torques-and-tiara",
    title: "The Agreement of the Torques and the Tiara",
    text: "Princess Olga of Mounthaven sealed a pact with Ahlwardt, the Ice Bear, one of the leaders of the Northern Tribes.",
    region: "northern-tribes",
    source: `${NATION}/mounthaven`,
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
};
