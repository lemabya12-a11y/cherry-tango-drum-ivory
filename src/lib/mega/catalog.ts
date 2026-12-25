export type Category = "spark" | "court" | "gridiron" | "pitch";
export type Tier = "common" | "uncommon" | "rare" | "chase" | "grail";
export type ColorRank = "grey" | "silver" | "blue" | "yellow" | "red" | "purple" | "gold";
export type RipStyle = "steady" | "high" | "max" | "fifty";

export type CardDef = {
  id: string;
  packId: string;
  name: string;
  setName: string;
  year: number;
  category: Category;
  tier: Tier;
  rank: ColorRank;
  fmv: number;
  finish: "raw" | "slab9" | "slab10";
  lore: string;
  team?: string;
  number?: string;
  position?: string;
  stat?: string;
  motif: number;
  ref?: string;
  hp?: number;
  attack?: string;
  element?: string;
};

export type PackDef = {
  id: string;
  name: string;
  category: Category;
  price: number;
  floor: number;
  ceiling: number;
};

export const CATEGORIES: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "spark", label: "Creatures" },
  { id: "court", label: "Basketball" },
  { id: "gridiron", label: "Football" },
  { id: "pitch", label: "Soccer" },
];

export const STYLES: { id: RipStyle; label: string; hint: string }[] = [
  { id: "steady", label: "Steady", hint: "Commons are the likely pull." },
  { id: "high", label: "High", hint: "Fewer commons. Chase cards show up more." },
  { id: "max", label: "Max", hint: "The swingiest mix. Still no promise." },
  { id: "fifty", label: "Fifty-fifty", hint: "A coin flip: under pack price, or a strong hit." },
];

export const TIER_LABEL: Record<Tier, string> = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  chase: "Chase",
  grail: "Grail",
};

export const RANK_LABEL: Record<ColorRank, string> = {
  grey: "Grey",
  silver: "Silver",
  blue: "Blue",
  yellow: "Yellow",
  red: "Red",
  purple: "Purple",
  gold: "Gold",
};

const RANK_LADDER: ColorRank[] = ["grey", "silver", "blue", "yellow", "red", "purple", "gold"];

function paintRanks(group: CardDef[]) {
  const sorted = [...group].sort((a, b) => a.fmv - b.fmv || a.id.localeCompare(b.id));
  const n = sorted.length;
  sorted.forEach((card, i) => {
    if (i === n - 1) {
      card.rank = "gold";
      return;
    }
    const t = (i + 1) / n;
    const cuts = [0.28, 0.46, 0.62, 0.76, 0.88, 0.96];
    const idx = cuts.findIndex((cut) => t <= cut);
    card.rank = RANK_LADDER[idx === -1 ? 5 : idx]!;
  });
}

const STYLE_WEIGHTS: Record<Exclude<RipStyle, "fifty">, Record<Tier, number>> = {
  steady: { common: 62, uncommon: 24, rare: 10, chase: 3, grail: 1 },
  high: { common: 42, uncommon: 28, rare: 18, chase: 9, grail: 3 },
  max: { common: 22, uncommon: 26, rare: 28, chase: 16, grail: 8 },
};

const TIER_PLAN: Tier[] = [
  "common",
  "common",
  "common",
  "common",
  "common",
  "uncommon",
  "uncommon",
  "uncommon",
  "uncommon",
  "rare",
  "rare",
  "rare",
  "chase",
  "chase",
  "grail",
];

const SPARK_NAMES = [
  "Ember Lynx",
  "Glass Koi",
  "Volt Moth",
  "Cinder Ram",
  "Moss Idol",
  "Neon Hare",
  "Iron Finch",
  "Amber Toad",
  "Prism Wisp",
  "Copper Owl",
  "Slate Beetle",
  "Halo Mite",
  "Quartz Fox",
  "Brine Eel",
  "Dune Scarab",
  "Nimbus Kid",
  "Flint Boar",
  "Silk Wisp",
  "Lumen Stag",
  "Ash Cricket",
  "Rune Newt",
  "Cobalt Jay",
  "Marble Puma",
  "Sable Ibis",
  "Thorn Pup",
  "Gleam Ray",
  "Ivory Mole",
  "Pyre Goat",
  "Nacre Bat",
  "Onyx Lark",
];

const PLAYERS = [
  "Nico Vale",
  "Amina Brooks",
  "Jules Hart",
  "Soren Pike",
  "Imani Cole",
  "Reed Alvarez",
  "Noa Quint",
  "Ellis Marrow",
  "Priya Shah",
  "Caleb Voss",
  "June Okonkwo",
  "Theo Marsh",
  "Lila Nguyen",
  "Omar Dent",
  "Wes Calder",
  "Hana Ito",
  "Blake Romero",
  "Sage Patel",
  "Miles Crowe",
  "Ruthie Deng",
  "Andre Solis",
  "Kian Brooks",
  "Vera Lang",
  "Pax Moreno",
  "Ned Avery",
  "Sable Cho",
  "Idris Pell",
  "Mara Quinn",
  "Leo Vasquez",
  "Tove Berg",
];

const COURT_TEAMS = [
  "Harbor Ospreys",
  "Redline Jackals",
  "Glass City Comets",
  "North Pier Wolves",
  "Kiln Springs Rams",
  "Marrow Kings",
];
const GRID_TEAMS = [
  "Iron Wharf Badgers",
  "Cinder Colts",
  "Lowtide Ravens",
  "Quarry Bulls",
  "Signal Hill Hawks",
  "Eastworks Foxes",
];
const COURT_POS = ["PG", "SG", "SF", "PF", "C"];
const GRID_POS = ["QB", "RB", "WR", "TE", "LB"];
const PITCH_TEAMS = [
  "Harbor Chevrons",
  "Kiln Athletic",
  "North Pier",
  "Redline FC",
  "Glass City",
  "Marrow United",
];
const PITCH_POS = ["ST", "LW", "CM", "CB", "GK"];
const ELEMENTS = ["Ember", "Leaf", "Volt", "Tide", "Stone", "Wind"] as const;
const ATTACKS = ["Cinder Rush", "Grove Guard", "Volt Snap", "Glass Beam", "Stone Charge", "Wind Cut"];

const LORE = [
  "Pulled from the Mega Rips vault.",
  "A short-print from a quiet set.",
  "Foil only on the first run.",
  "Collectors chase the slab, not the story.",
  "Printed small. Traded loud.",
  "Kept in the dark until the rip.",
];

const SETS: Record<Category, string[]> = {
  spark: ["First Flame", "Grove Circuit", "Ember Index"],
  court: ["Hardwood", "Night Court", "Osprey Classic"],
  gridiron: ["Sunday Iron", "Night Kick", "Wharf Series"],
  pitch: ["Night Pitch", "Harbor Cup", "Gold Chevron"],
};

function snapValue(n: number): number {
  if (n >= 100) return Math.round(n);
  if (n >= 10) return Math.round(n);
  return Math.round(n * 4) / 4;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function fmvFor(tier: Tier, pack: PackDef, indexInTier: number, count: number) {
  const t = count <= 1 ? 1 : indexInTier / (count - 1);
  const p = pack.price;
  let v = pack.floor;
  if (tier === "common") v = lerp(pack.floor, Math.max(pack.floor, p * 0.7), t);
  if (tier === "uncommon") v = lerp(p * 0.85, p * 1.35, t);
  if (tier === "rare") v = lerp(p * 1.6, Math.min(pack.ceiling * 0.35, Math.max(p * 3.2, p * 1.8)), t);
  if (tier === "chase") v = lerp(Math.min(pack.ceiling * 0.5, Math.max(p * 4, p * 2.2)), pack.ceiling * 0.78, t);
  if (tier === "grail") v = pack.ceiling * 0.96;
  return Math.min(pack.ceiling, Math.max(pack.floor, snapValue(v)));
}

export const PACKS: PackDef[] = [
  { id: "spark-starter", name: "Creature Starter", category: "spark", price: 1, floor: 0.25, ceiling: 80 },
  { id: "spark-bronze", name: "Creature Bronze", category: "spark", price: 10, floor: 2, ceiling: 220 },
  { id: "spark-silver", name: "Creature Silver", category: "spark", price: 25, floor: 6, ceiling: 600 },
  { id: "spark-gold", name: "Creature Gold", category: "spark", price: 50, floor: 12, ceiling: 1400 },
  { id: "spark-platinum", name: "Creature Platinum", category: "spark", price: 100, floor: 28, ceiling: 4000 },
  { id: "spark-diamond", name: "Creature Diamond", category: "spark", price: 250, floor: 70, ceiling: 12000 },
  { id: "spark-mythic", name: "Creature Mythic", category: "spark", price: 1000, floor: 240, ceiling: 40000 },
  { id: "court-bronze", name: "Basketball Bronze", category: "court", price: 25, floor: 6, ceiling: 500 },
  { id: "court-silver", name: "Basketball Silver", category: "court", price: 50, floor: 12, ceiling: 1200 },
  { id: "court-gold", name: "Basketball Gold", category: "court", price: 100, floor: 25, ceiling: 2800 },
  { id: "court-platinum", name: "Basketball Platinum", category: "court", price: 250, floor: 60, ceiling: 8000 },
  { id: "court-emerald", name: "Basketball Emerald", category: "court", price: 500, floor: 120, ceiling: 20000 },
  { id: "court-ruby", name: "Basketball Ruby", category: "court", price: 1000, floor: 250, ceiling: 45000 },
  { id: "grid-bronze", name: "Football Bronze", category: "gridiron", price: 25, floor: 6, ceiling: 480 },
  { id: "grid-silver", name: "Football Silver", category: "gridiron", price: 50, floor: 12, ceiling: 1400 },
  { id: "grid-gold", name: "Football Gold", category: "gridiron", price: 100, floor: 24, ceiling: 3200 },
  { id: "grid-platinum", name: "Football Platinum", category: "gridiron", price: 250, floor: 60, ceiling: 9000 },
  { id: "grid-emerald", name: "Football Emerald", category: "gridiron", price: 500, floor: 140, ceiling: 22000 },
  { id: "grid-diamond", name: "Football Diamond", category: "gridiron", price: 2500, floor: 600, ceiling: 80000 },
  { id: "pitch-starter", name: "Soccer Starter", category: "pitch", price: 5, floor: 1, ceiling: 180 },
  { id: "pitch-bronze", name: "Soccer Bronze", category: "pitch", price: 25, floor: 6, ceiling: 460 },
  { id: "pitch-silver", name: "Soccer Silver", category: "pitch", price: 50, floor: 12, ceiling: 1200 },
  { id: "pitch-gold", name: "Soccer Gold", category: "pitch", price: 100, floor: 24, ceiling: 2800 },
  { id: "pitch-platinum", name: "Soccer Platinum", category: "pitch", price: 250, floor: 55, ceiling: 7500 },
  { id: "pitch-emerald", name: "Soccer Emerald", category: "pitch", price: 500, floor: 120, ceiling: 18000 },
  { id: "pitch-mythic", name: "Soccer Mythic", category: "pitch", price: 1000, floor: 240, ceiling: 40000 },
];

function nameFor(pack: PackDef, i: number): string {
  if (pack.category === "spark") return SPARK_NAMES[i % SPARK_NAMES.length]!;
  return PLAYERS[i % PLAYERS.length]!;
}

function buildCards(): CardDef[] {
  const cards: CardDef[] = [];
  PACKS.forEach((pack, packIndex) => {
    const counts: Record<Tier, number> = { common: 0, uncommon: 0, rare: 0, chase: 0, grail: 0 };
    for (const tier of TIER_PLAN) counts[tier] += 1;
    const seen: Record<Tier, number> = { common: 0, uncommon: 0, rare: 0, chase: 0, grail: 0 };
    const batch: CardDef[] = [];
    TIER_PLAN.forEach((tier, i) => {
      const n = seen[tier];
      seen[tier] += 1;
      const category = pack.category;
      const teams =
        category === "court" ? COURT_TEAMS : category === "gridiron" ? GRID_TEAMS : category === "pitch" ? PITCH_TEAMS : null;
      const positions =
        category === "court" ? COURT_POS : category === "gridiron" ? GRID_POS : category === "pitch" ? PITCH_POS : null;
      const global = packIndex * TIER_PLAN.length + i;
      const finish: CardDef["finish"] =
        tier === "grail" ? "slab10" : tier === "chase" || (tier === "rare" && i % 2 === 0) ? "slab9" : "raw";
      const card: CardDef = {
        id: `${pack.id}-${tier}-${n}`,
        packId: pack.id,
        name: nameFor(pack, global),
        setName: SETS[category][packIndex % SETS[category].length]!,
        year: 2024 + (packIndex % 3),
        category,
        tier,
        rank: "grey",
        fmv: fmvFor(tier, pack, n, counts[tier]),
        finish,
        lore: LORE[global % LORE.length]!,
        motif: global % 20,
      };
      if (teams && positions) {
        card.team = teams[global % teams.length];
        card.position = positions[global % positions.length];
        card.number = String((global * 3) % 98 || 7);
        if (category === "court") card.stat = `${(14 + (global % 16) + (global % 4) * 0.1).toFixed(1)} PPG`;
        if (category === "gridiron") card.stat = `${48 + ((global * 9) % 140)} YDS`;
        if (category === "pitch") card.stat = `${(global % 28) + 2} G`;
      }
      if (category === "spark") {
        const element = ELEMENTS[global % ELEMENTS.length]!;
        card.element = element;
        card.hp = 50 + (global % 8) * 10;
        card.attack = ATTACKS[global % ATTACKS.length]!;
        card.stat = String(20 + (global % 7) * 10);
        card.number = String((global % 150) + 1).padStart(3, "0");
      }
      batch.push(card);
    });
    paintRanks(batch);
    cards.push(...batch);
  });
  return cards;
}

export const CARDS: CardDef[] = buildCards();

export const PACK_MAP = new Map(PACKS.map((p) => [p.id, p]));
export const CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));

export function packById(id: string): PackDef {
  const pack = PACK_MAP.get(id);
  if (!pack) throw new Error(`Unknown Mega Rips pack ${id}`);
  return pack;
}

export function cardById(id: string): CardDef {
  const card = CARD_MAP.get(id);
  if (!card) throw new Error(`Unknown Mega Rips card ${id}`);
  return card;
}

export function cardsInPack(packId: string): CardDef[] {
  return CARDS.filter((c) => c.packId === packId);
}

const STOCK_BY_TIER: Record<Tier, number> = {
  common: 24,
  uncommon: 12,
  rare: 6,
  chase: 3,
  grail: 1,
};

export function initialStock(): Record<string, number> {
  const stock: Record<string, number> = {};
  for (const card of CARDS) stock[card.id] = STOCK_BY_TIER[card.tier];
  return stock;
}

export type OddsRow = {
  key: string;
  label: string;
  note: string;
  pct: number;
  low: number;
  high: number;
};

function rangeOf(cards: CardDef[]) {
  const values = cards.map((c) => c.fmv);
  return { low: Math.min(...values), high: Math.max(...values) };
}

function fixSum(rows: OddsRow[]): OddsRow[] {
  if (!rows.length) return rows;
  const sum = rows.reduce((s, r) => s + r.pct, 0);
  const drift = Math.round((100 - sum) * 10) / 10;
  const next = rows.map((r) => ({ ...r }));
  next[0]!.pct = Math.round((next[0]!.pct + drift) * 10) / 10;
  return next;
}

export function oddsFor(packId: string, style: RipStyle, stock: Record<string, number>): OddsRow[] {
  const pack = packById(packId);
  const live = cardsInPack(packId).filter((c) => (stock[c.id] ?? 0) > 0);
  if (!live.length) return [];
  if (style === "fifty") {
    const below = live.filter((c) => c.fmv < pack.price);
    const strong = live.filter((c) => c.fmv >= pack.price * 2);
    const upside = strong.length ? strong : live.filter((c) => c.fmv >= pack.price);
    if (below.length && upside.length) {
      return [
        { key: "under", label: "Under pack", note: "Coin-flip miss", pct: 50, ...rangeOf(below) },
        { key: "strong", label: "Strong hit", note: "Coin-flip upside", pct: 50, ...rangeOf(upside) },
      ];
    }
    const only = below.length ? below : upside.length ? upside : live;
    return [{ key: "only", label: below.length ? "Under pack" : "Strong hit", note: "Only side left in stock", pct: 100, ...rangeOf(only) }];
  }
  const weights = STYLE_WEIGHTS[style];
  const tiers: Tier[] = ["common", "uncommon", "rare", "chase", "grail"];
  const available = tiers.filter((tier) => live.some((c) => c.tier === tier));
  const total = available.reduce((s, tier) => s + weights[tier], 0);
  const rows = available.map((tier) => {
    const group = live.filter((c) => c.tier === tier);
    return {
      key: tier,
      label: TIER_LABEL[tier],
      note: tier === "common" ? "Most likely" : tier === "grail" ? "Animated foil" : "In this pack",
      pct: Math.round((weights[tier] / total) * 1000) / 10,
      ...rangeOf(group),
    };
  });
  return fixSum(rows);
}

function weightedPick<T>(items: T[], weight: (item: T) => number): T {
  const total = items.reduce((s, item) => s + Math.max(0, weight(item)), 0);
  let roll = Math.random() * (total || 1);
  for (const item of items) {
    roll -= Math.max(0, weight(item));
    if (roll <= 0) return item;
  }
  return items[items.length - 1]!;
}

export function pickCard(packId: string, style: RipStyle, stock: Record<string, number>): CardDef | null {
  const pack = packById(packId);
  const live = cardsInPack(packId).filter((c) => (stock[c.id] ?? 0) > 0);
  if (!live.length) return null;
  if (style === "fifty") {
    const below = live.filter((c) => c.fmv < pack.price);
    const strong = live.filter((c) => c.fmv >= pack.price * 2);
    const upside = strong.length ? strong : live.filter((c) => c.fmv >= pack.price);
    let pool = live;
    if (below.length && upside.length) pool = Math.random() < 0.5 ? below : upside;
    else if (below.length) pool = below;
    else if (upside.length) pool = upside;
    return weightedPick(pool, (c) => stock[c.id] ?? 0);
  }
  const weights = STYLE_WEIGHTS[style];
  const tiers = (["common", "uncommon", "rare", "chase", "grail"] as Tier[]).filter((tier) =>
    live.some((c) => c.tier === tier),
  );
  const tier = weightedPick(tiers, (t) => weights[t]);
  return weightedPick(
    live.filter((c) => c.tier === tier),
    (c) => stock[c.id] ?? 0,
  );
}

export function stockLeft(packId: string, stock: Record<string, number>) {
  return cardsInPack(packId).reduce((s, c) => s + (stock[c.id] ?? 0), 0);
}

export function forgeOffer(sum: number, avoidIds: string[]): CardDef | null {
  const target = sum * 0.96;
  let best: CardDef | null = null;
  let bestDist = Infinity;
  for (const card of CARDS) {
    if (avoidIds.includes(card.id)) continue;
    const dist = Math.abs(card.fmv - target);
    if (dist < bestDist) {
      best = card;
      bestDist = dist;
    }
  }
  return best;
}

export function gradeLabel(card: CardDef): string {
  if (card.finish === "slab10") return "MEGA VAULT 10";
  if (card.finish === "slab9") return "MEGA VAULT 9";
  return "RAW";
}

export const USERS = [
  "jules.k",
  "northpier",
  "saltkid",
  "vaultmom",
  "osprey8",
  "keel",
  "marrow",
  "lowtide",
  "quartz",
  "reed.a",
  "hana",
  "cinder",
];

export type SeedHit = {
  id: string;
  user: string;
  packId: string;
  packName: string;
  cardId: string;
  fmv: number;
  at: number;
  category: Category;
  grail: boolean;
};

export function seedHits(now = Date.now()): SeedHit[] {
  const grails = CARDS.filter((c) => c.tier === "grail");
  return grails
    .filter((_, i) => i % 2 === 0)
    .slice(0, 12)
    .map((card, i) => ({
      id: `seed-${card.id}`,
      user: USERS[i % USERS.length]!,
      packId: card.packId,
      packName: packById(card.packId).name,
      cardId: card.id,
      fmv: card.fmv,
      at: now - (i + 1) * 1000 * 60 * 19,
      category: card.category,
      grail: true,
    }));
}

export function formatMoney(n: number): string {
  const abs = Math.round(Math.abs(n) * 100) / 100;
  const digits = abs >= 100 || Number.isInteger(abs) ? 0 : 2;
  const shown = abs.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${n < 0 ? "−" : ""}$${shown}`;
}

export function formatPct(n: number): string {
  return Number.isInteger(n) ? `${n}%` : `${n.toFixed(1)}%`;
}

export function timeAgo(ts: number, now = Date.now()): string {
  const s = Math.max(1, Math.round((now - ts) / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

export function dayId(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function weekId(d = new Date()): string {
  const start = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${week}`;
}

export function ageFrom(iso: string, now = new Date()): number {
  const dob = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return -1;
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age -= 1;
  return age;
}

export function shipStage(shipAt: number, now: number): 0 | 1 | 2 {
  const elapsed = now - shipAt;
  if (elapsed < 5000) return 0;
  if (elapsed < 14000) return 1;
  return 2;
}

export const SHIP_LABELS = ["Label created", "In transit", "Delivered"] as const;

export function uid(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${rand}`;
}
