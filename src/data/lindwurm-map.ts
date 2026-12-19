/**
 * Data for the interactive map of Lindwurm (/map/).
 *
 * Coordinates are pixels on the map image (public/images/map/lindwurm-map.webp, 1920 x 1377).
 * Region shapes come from the colours of the map: see scripts/map-territories.py, which writes
 * lindwurm-territories.json.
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

export type MapImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type MapRegion = {
  id: string;
  name: string;
  /** Short description shown when the region is selected. */
  summary: string;
  /** Where to write the region's name, for regions the map does not name. */
  label?: [number, number];
  /** Header art: a landscape and, in front of it, a faction pin-up (transparent image). */
  art?: { landscape: string; figure?: string };
  /** Illustrations of places of the region that have no position on the map. */
  gallery?: MapImage[];
  /** Official page about this nation, if any. */
  source?: string;
};

export type MapPlace = {
  id: string;
  name: string;
  x: number;
  y: number;
  region: string;
  /** Cities are printed on the map; landmarks are not, so the page writes their name. */
  kind?: "city" | "landmark";
  /** Description shown when the place is selected. */
  text?: string;
  image?: MapImage;
  /** Full-size plans of the place, opened in the lightbox. */
  plans?: MapImage[];
  /** Where the description comes from: a URL or a note such as "Warcrow book, p. 272". */
  source?: string;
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
  image?: MapImage;
  /** Official source of the event: a URL or a note such as "Warcrow book, p. 78". */
  source?: string;
};

const NATION = "https://warcrow.com/en/games/warcrow/nation";
const UNIVERSE = "https://warcrow.com/en/universe";
const NEWS = "https://warcrow.com/en/news";

const art = (id: string, figure = true) => ({
  landscape: `/images/map/landscapes/${id}.webp`,
  figure: figure ? `/images/map/factions/${id}.webp` : undefined,
});
const place = (file: string, caption: string, alt: string): MapImage => ({
  src: `/images/map/places/${file}.webp`,
  alt,
  caption,
});

export const regions: MapRegion[] = [
  {
    id: "northern-tribes",
    name: "Northern Tribes",
    summary:
      "The Boreal Lands and the coast of Grjotgard, held for centuries by the orcs and varank of the Northern Tribes. From the cold north they raid humans, dwarves and elves alike.",
    source: `${NATION}/northern-tribes`,
    art: art("northern-tribes"),
    gallery: [place("the-fingers", "The Fingers", "Speedpainting of The Fingers, in the lands of the Northern Tribes")],
  },
  {
    id: "mounthaven",
    name: "Mounthaven",
    summary:
      "The smallest nation of Lindwurm. Its dwarves live in villages, towns and cities along the mountain ranges, reaching deep into the caverns, devoted to their ancestors and to the Master Plan for the Last War.",
    source: `${NATION}/mounthaven`,
    art: art("mounthaven"),
  },
  {
    id: "feudom",
    name: "Feudom",
    summary:
      "The human kingdom founded by descendants of the ancient Widhta tribes after the fall of the elven empire of Gae Assail. Its knights and priestesses fight under the Moon Goddesses, and its capital is Havraincourt.",
    source: `${NATION}/feudom`,
    art: art("feudom"),
  },
  {
    id: "hegemony-of-embersig",
    name: "Hegemony of Embersig",
    summary:
      "The largest empire of Lindwurm: young, expanding and held together by the Black Legion, its diplomats and its spies. Aestari elves and Ghent dwarves live within its borders.",
    source: `${NATION}/hegemony-of-embersig`,
    art: art("hegemony-of-embersig"),
    gallery: [
      place("the-cantonment", "The Cantonment", "Speedpainting of the Cantonment of the Hegemony"),
      place("serpents-path", "The Serpent's Path, across the Baklhia Desert", "Speedpainting of the Serpent's Path"),
    ],
  },
  {
    id: "syenann",
    name: "Sÿenann",
    summary:
      "The Great Forest spreads across Lindwurm and borders every nation. Its elves are the only beings able to cross its Light Gates, and they settled there after the civil war that ended Gae Assail.",
    source: `${NATION}/syenann`,
    art: art("syenann"),
  },
  {
    id: "assail",
    name: "Assail",
    summary:
      "What remains of Gae Assail, the elven empire destroyed long ago, whose capital stood on this island. Half of it lies under the Fog, the reddish and deadly Mist of Lindwurm, and no nation holds it.",
    source: `${NEWS}/geography-of-lindwurm`,
    label: [1560, 560],
    art: { landscape: "/images/map/places/monasteries-of-alvinenn.webp" },
  },
  {
    id: "northern-fog",
    name: "The Fog in the north",
    summary:
      "The Fog has reached the lands of the north. No one holds what lies beneath it, and the Northern Tribes are moving south to escape it.",
    source: `${NEWS}/the-fog`,
  },
  {
    id: "merchants-alliance",
    name: "Merchants' Alliance",
    summary:
      "The lands of the south-east, where the Merchants' Alliance holds power over the lands bathed by the Golden Sea. The map does not name them yet: these borders are a guess.",
    source: `${NEWS}/geography-of-lindwurm`,
    label: [1755, 1030],
    art: art("merchants-alliance", false),
  },
];

export const places: MapPlace[] = [
  { id: "knoll", name: "Knoll", x: 662, y: 418, region: "northern-tribes" },
  {
    id: "brunna",
    name: "Brunna",
    x: 728,
    y: 525,
    region: "mounthaven",
    image: place("brunna", "Brunna", "Speedpainting of the dwarven city of Brunna"),
  },
  {
    id: "havraincourt",
    name: "Havraincourt",
    x: 670,
    y: 705,
    region: "feudom",
    text: "The capital of Feudom, in the duchy of the same name. To its south lies The Frond, a forest the Sÿenann have disputed with every neighbour for centuries.",
    source: "Warcrow book, p. 129",
    image: place("havraincourt", "Havraincourt", "Speedpainting of Havraincourt, capital of Feudom"),
  },
  { id: "arkhadja", name: "Arkhadja", x: 434, y: 916, region: "hegemony-of-embersig" },
  {
    id: "nemed",
    name: "Nemed",
    x: 1856,
    y: 561,
    region: "syenann",
    text: "The clearing of Nemed, in Maevhan, where the Great Aoidoi gather every year.",
    image: place("nemed", "Nemed", "Speedpainting of Nemed, in the Great Forest"),
  },
  {
    id: "hawthorn-point",
    name: "Hawthorn Point",
    x: 1701,
    y: 610,
    region: "assail",
    text: "A free port on the south-east coast of Assail, a few kilometres from the Fog. Its three neighbourhoods hold taverns such as The Brave Parsley, the embassies of Mounthaven and the Hegemony, the Temple of Losna and the Ruins, which have always stood there and which no one can explain.",
    plans: [
      { src: "/images/map/hawthorn-point-day.webp", alt: "Illustrated plan of Hawthorn Point by day", caption: "Hawthorn Point by day" },
      { src: "/images/map/hawthorn-point-night.webp", alt: "Painted plan of Hawthorn Point at night, under the red Fog", caption: "Hawthorn Point at night, under the Fog" },
    ],
    source: `${NEWS}/hawthorn-point`,
    image: place("hawthorn-point", "Hawthorn Point", "Speedpainting of the free port of Hawthorn Point"),
  },
  {
    id: "wanderers-inn",
    name: "Wanderer's Inn",
    kind: "landmark",
    x: 715,
    y: 565,
    region: "mounthaven",
    text: "South-east of Brunna, on one of the great arches of the Pathway of the Colossi, stands one of the most spectacular buildings in Mounthaven. Two elevators of a glass-like material climb the stone arch to its rooms, and its rooftop overlooks part of Mounthaven and the Wildwood of Estellän. Emperors and kings have slept here; pilgrims on the old route to the City of the Moon get only water, bread, cheese and quince, free of charge, from its owner Brunild Ostmund.",
    image: place("wanderers-inn", "The Wanderer's Inn", "The Wanderer's Inn, built on top of a giant stone arch"),
    source: "Warcrow book, p. 272",
  },
  {
    id: "wrisja",
    name: "Wrisja Pass",
    kind: "landmark",
    x: 480,
    y: 590,
    region: "mounthaven",
    text: "In the western sector of the Mines of Maital, the Wrisja Pass is a gorge that runs through the city of the same name, which grew around the only spring of drinking water in the area. Decade after decade the Krókkos, a living mass of stone, rolls west through the pass and crushes everything in its path. The dwarves venerate stone, so instead of destroying it they rebuilt Wrisja in terraces around its route.",
    image: { src: "/images/map/mines-of-maital.webp", alt: "Map of the western Mines of Maital and the Wrisja Pass" },
    source: "Warcrow book, pp. 272-273",
  },
  {
    id: "arcane-grove",
    name: "Arcane Grove",
    kind: "landmark",
    x: 300,
    y: 712,
    region: "syenann",
    text: "One of the most fascinating and dangerous places of the Great Forest, lit by fireflies and home to the Black Unicorn, the cruel fairies called Shees and the Midrons, the least friendly Sÿenann on this side of the continent. Its militias answer to High Captain Eachann and his mace Waybreaker. Here lies the Blind Hole, a portal no Sÿenann may enter: through it one sees only the dense Fog, and the Watchers make sure nothing crosses it.",
    image: { src: "/images/map/arcane-grove.webp", alt: "Map of the Arcane Grove and the Blind Hole" },
    source: "Warcrow book, p. 128",
  },
  {
    id: "uncharted-forest",
    name: "Uncharted Forest",
    kind: "landmark",
    x: 240,
    y: 810,
    region: "syenann",
    text: "South of the Arcane Grove, on the shores of the Great Lake of Nessabheist, its Sÿenann live in stilt houses over the water. The lake's monster, the Nessabheist, killed elves every day until the Grand Druid Micaiah stood ten days and nights on a jetty and drove her back with the light of his staff. Since then she spares the Sÿenann, and only the Kelpies and the Turteliths live alongside her.",
    image: { src: "/images/map/uncharted-forest.webp", alt: "Map of the Uncharted Forest around the Great Lake of Nessabheist" },
    source: "Warcrow book, pp. 128-129",
  },
  {
    id: "the-frond",
    name: "The Frond",
    kind: "landmark",
    x: 700,
    y: 775,
    region: "syenann",
    text: "One of the most disputed regions of the Great Forest, between the Mountains of Gabila and the county of Silem to the south, and the Embersigian Bastion of Thralls and the duchy of Havraincourt to the north. On the border lies a gigantic fallen colossus, where the Priestesses of Selas keep a sanctuary that draws pilgrims every week. Its Sÿenann still hate the villagers of Silem, who centuries ago hanged a group of their warriors and threw them into the sea.",
    source: "Warcrow book, p. 129",
  },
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
    image: place("chains", "Chains", "Speedpainting of Chains"),
  },
  {
    id: "torques-and-tiara",
    title: "The Agreement of the Torques and the Tiara",
    text: "Princess Olga of Mounthaven sealed a pact with Ahlwardt, the Ice Bear, one of the leaders of the Northern Tribes.",
    region: "northern-tribes",
    source: `${NATION}/mounthaven`,
  },
  {
    id: "northsby-and-brannmorke",
    title: "The gods of the varank",
    text: "Varank tradition says that after the Rift, Storkrige, god of war, and his brother Jadgar, god of the hunt, went to dwell inside the volcanoes of Northsby. The sick, the traitors and the cowards are led through the Brannmorke Caves to the Kingdom of Burning Ice, ruled by Hevnardt, goddess of revenge and death.",
    region: "northern-tribes",
    source: "Warcrow book, p. 78",
  },
  {
    id: "fog-drives-south",
    title: "Fleeing the Fog",
    text: "The Fog has spread through the northern lands, and the Tribes are moving south, where they expect it to be less widespread.",
    region: "northern-fog",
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
    image: place("forest-of-ashes", "The Forest of Ashes", "Speedpainting of the Forest of Ashes"),
  },
];

/** Lindwurm Herald posts listed under each region, by slug. */
export const relatedPosts: Record<string, string[]> = {
  mounthaven: ["2026-12-18-beasteed-riders-profile"],
  "northern-tribes": ["2026-12-18-tattooist-nerf-december-hotfix"],
  "hegemony-of-embersig": ["2026-12-18-sandor-akos-profile-analysis"],
};

/** Factions with no known homeland on the map yet. */
export const unplaced: {
  id: string;
  name: string;
  text: string;
  figure: string;
  source: string;
  gallery?: MapImage[];
}[] = [
  {
    id: "scions-of-yaldabaoth",
    name: "Scions of Yaldabaoth",
    text: "Heirs of the rightful rulers of the old elven empire, hunted for more than a thousand years, who hide and wait for their chance to return. No official map shows where they are.",
    figure: "/images/map/factions/scions-of-yaldabaoth.webp",
    source: `${NATION}/scions-of-yaldabaoth`,
    gallery: [
      place("agora-of-shadows", "Agora of Shadows", "Speedpainting of the Agora of Shadows of the Scions of Yaldabaoth"),
      place("forges-of-carnekk", "Forges of Carnekk", "Speedpainting of the Forges of Carnekk of the Scions of Yaldabaoth"),
    ],
  },
  {
    id: "red-caps",
    name: "Red Caps",
    text: "Beings born of magic, fire and intense emotion, named by the dwarves of Mounthaven. No official map shows where they live yet.",
    figure: "/images/map/factions/red-caps.webp",
    source: "https://warcrow.com/en/universe",
  },
];
