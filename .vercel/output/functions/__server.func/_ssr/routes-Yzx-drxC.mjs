import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Copy, c as Archive, i as LayoutGrid, l as Activity, o as CircleUser, r as Timer, s as ChevronLeft, t as Wallet$1 } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Yzx-drxC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var CATEGORIES = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "court",
		label: "Court"
	},
	{
		id: "gridiron",
		label: "Gridiron"
	},
	{
		id: "diamond",
		label: "Diamond"
	},
	{
		id: "spark",
		label: "Spark"
	},
	{
		id: "tide",
		label: "Tide"
	},
	{
		id: "timepiece",
		label: "Timepiece"
	}
];
var STYLES = [
	{
		id: "steady",
		label: "Steady",
		hint: "Commons are the likely pull."
	},
	{
		id: "high",
		label: "High",
		hint: "Fewer commons. Chase cards show up more."
	},
	{
		id: "max",
		label: "Max",
		hint: "The swingiest mix. Still no promise."
	},
	{
		id: "fifty",
		label: "Fifty-fifty",
		hint: "A coin flip: under pack price, or a strong hit."
	}
];
var TIER_LABEL = {
	common: "Common",
	uncommon: "Uncommon",
	rare: "Rare",
	chase: "Chase",
	grail: "Grail"
};
var STYLE_WEIGHTS = {
	steady: {
		common: 62,
		uncommon: 24,
		rare: 10,
		chase: 3,
		grail: 1
	},
	high: {
		common: 42,
		uncommon: 28,
		rare: 18,
		chase: 9,
		grail: 3
	},
	max: {
		common: 22,
		uncommon: 26,
		rare: 28,
		chase: 16,
		grail: 8
	}
};
var TIER_PLAN = [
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
	"grail"
];
var SPARK_NAMES = [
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
	"Onyx Lark"
];
var PLAYERS = [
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
	"Tove Berg"
];
var COURT_TEAMS = [
	"Harbor Ospreys",
	"Redline Jackals",
	"Glass City Comets",
	"North Pier Wolves",
	"Kiln Springs Rams",
	"Marrow Kings"
];
var GRID_TEAMS = [
	"Iron Wharf Badgers",
	"Cinder Colts",
	"Lowtide Ravens",
	"Quarry Bulls",
	"Signal Hill Hawks",
	"Eastworks Foxes"
];
var DIAMOND_TEAMS = [
	"Cedar Nine",
	"Lantern Gulls",
	"Red Clay Aces",
	"Pier 4 Anchors",
	"Hollow Oak Bats",
	"Midnight Comets"
];
var COURT_POS = [
	"PG",
	"SG",
	"SF",
	"PF",
	"C"
];
var GRID_POS = [
	"QB",
	"RB",
	"WR",
	"TE",
	"LB"
];
var DIAMOND_POS = [
	"CF",
	"SS",
	"1B",
	"C",
	"SP"
];
var TIDE_NAMES = [
	"Marrow Tide",
	"Salt Saint",
	"Gull Cutlass",
	"Brine Oath",
	"Keel Wraith",
	"Harbor Ledger",
	"Black Buoy",
	"Lime Current",
	"Ossein Flag",
	"Nettle Wake",
	"Copper Kraken",
	"Glass Harpoon",
	"Mute Siren",
	"Dune Corsair",
	"Ivory Barnacle",
	"Storm Ledger",
	"Pale Doubloon",
	"Reef Notary",
	"Cannon Moss",
	"Sable Figurehead",
	"Quiet Keel",
	"Amber Wake",
	"North Gull",
	"Tin Lantern",
	"Barreled Fog",
	"Opal Anchor",
	"Rust Psalm",
	"White Spindle",
	"Gale Clerk",
	"Bone Compass"
];
var WATCHES = [
	"Aperture 40",
	"Nocturne Chrono",
	"Harbor GMT",
	"Kiln Diver",
	"Osprey Minute",
	"Quiet Repeater",
	"Ember Bezel",
	"Slate Moonphase",
	"Lumen Field",
	"Brass Second",
	"Nacre Date",
	"Volt Tourbillon",
	"Cedar Pilot",
	"Lowtide Dress",
	"Marrow Timer"
];
var LORE = [
	"Pulled from the Mega Rips vault.",
	"A short-print from a quiet set.",
	"Foil only on the first run.",
	"Collectors chase the slab, not the story.",
	"Printed small. Traded loud.",
	"Kept in the dark until the rip."
];
var SETS = {
	spark: [
		"Sparkline",
		"Circuit Grove",
		"First Flame"
	],
	court: [
		"Hardwood",
		"Night Court",
		"Osprey Classic"
	],
	gridiron: [
		"Sunday Iron",
		"Night Kick",
		"Wharf Series"
	],
	diamond: [
		"Cedar Season",
		"Lantern Ball",
		"Pier Classic"
	],
	tide: [
		"Black Buoy",
		"Salt Ledger",
		"Keel Set"
	],
	timepiece: [
		"Atelier",
		"Night Wind",
		"Bench One"
	]
};
function snapValue(n) {
	if (n >= 100) return Math.round(n);
	if (n >= 10) return Math.round(n);
	return Math.round(n * 4) / 4;
}
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function fmvFor(tier, pack, indexInTier, count) {
	const t = count <= 1 ? 1 : indexInTier / (count - 1);
	const p = pack.price;
	let v = pack.floor;
	if (tier === "common") v = lerp(pack.floor, Math.max(pack.floor, p * .7), t);
	if (tier === "uncommon") v = lerp(p * .85, p * 1.35, t);
	if (tier === "rare") v = lerp(p * 1.6, Math.min(pack.ceiling * .35, Math.max(p * 3.2, p * 1.8)), t);
	if (tier === "chase") v = lerp(Math.min(pack.ceiling * .5, Math.max(p * 4, p * 2.2)), pack.ceiling * .78, t);
	if (tier === "grail") v = pack.ceiling * .96;
	return Math.min(pack.ceiling, Math.max(pack.floor, snapValue(v)));
}
var PACKS = [
	{
		id: "spark-starter",
		name: "Spark Starter",
		category: "spark",
		price: 1,
		floor: .25,
		ceiling: 80
	},
	{
		id: "spark-bronze",
		name: "Spark Bronze",
		category: "spark",
		price: 10,
		floor: 2,
		ceiling: 220
	},
	{
		id: "spark-silver",
		name: "Spark Silver",
		category: "spark",
		price: 25,
		floor: 6,
		ceiling: 600
	},
	{
		id: "spark-gold",
		name: "Spark Gold",
		category: "spark",
		price: 50,
		floor: 12,
		ceiling: 1400
	},
	{
		id: "spark-platinum",
		name: "Spark Platinum",
		category: "spark",
		price: 100,
		floor: 28,
		ceiling: 4e3
	},
	{
		id: "spark-diamond",
		name: "Spark Diamond",
		category: "spark",
		price: 250,
		floor: 70,
		ceiling: 12e3
	},
	{
		id: "spark-mythic",
		name: "Spark Mythic",
		category: "spark",
		price: 1e3,
		floor: 240,
		ceiling: 4e4
	},
	{
		id: "court-bronze",
		name: "Court Bronze",
		category: "court",
		price: 25,
		floor: 6,
		ceiling: 500
	},
	{
		id: "court-silver",
		name: "Court Silver",
		category: "court",
		price: 50,
		floor: 12,
		ceiling: 1200
	},
	{
		id: "court-gold",
		name: "Court Gold",
		category: "court",
		price: 100,
		floor: 25,
		ceiling: 2800
	},
	{
		id: "court-platinum",
		name: "Court Platinum",
		category: "court",
		price: 250,
		floor: 60,
		ceiling: 8e3
	},
	{
		id: "court-emerald",
		name: "Court Emerald",
		category: "court",
		price: 500,
		floor: 120,
		ceiling: 2e4
	},
	{
		id: "court-ruby",
		name: "Court Ruby",
		category: "court",
		price: 1e3,
		floor: 250,
		ceiling: 45e3
	},
	{
		id: "grid-bronze",
		name: "Gridiron Bronze",
		category: "gridiron",
		price: 25,
		floor: 6,
		ceiling: 480
	},
	{
		id: "grid-silver",
		name: "Gridiron Silver",
		category: "gridiron",
		price: 50,
		floor: 12,
		ceiling: 1400
	},
	{
		id: "grid-gold",
		name: "Gridiron Gold",
		category: "gridiron",
		price: 100,
		floor: 24,
		ceiling: 3200
	},
	{
		id: "grid-platinum",
		name: "Gridiron Platinum",
		category: "gridiron",
		price: 250,
		floor: 60,
		ceiling: 9e3
	},
	{
		id: "grid-emerald",
		name: "Gridiron Emerald",
		category: "gridiron",
		price: 500,
		floor: 140,
		ceiling: 22e3
	},
	{
		id: "grid-diamond",
		name: "Gridiron Diamond",
		category: "gridiron",
		price: 2500,
		floor: 600,
		ceiling: 8e4
	},
	{
		id: "diamond-bronze",
		name: "Diamond Bronze",
		category: "diamond",
		price: 25,
		floor: 5,
		ceiling: 420
	},
	{
		id: "diamond-silver",
		name: "Diamond Silver",
		category: "diamond",
		price: 50,
		floor: 12,
		ceiling: 1100
	},
	{
		id: "diamond-gold",
		name: "Diamond Gold",
		category: "diamond",
		price: 100,
		floor: 22,
		ceiling: 2600
	},
	{
		id: "diamond-platinum",
		name: "Diamond Platinum",
		category: "diamond",
		price: 250,
		floor: 55,
		ceiling: 7e3
	},
	{
		id: "diamond-emerald",
		name: "Diamond Emerald",
		category: "diamond",
		price: 500,
		floor: 110,
		ceiling: 16e3
	},
	{
		id: "diamond-ruby",
		name: "Diamond Ruby",
		category: "diamond",
		price: 1e3,
		floor: 240,
		ceiling: 36e3
	},
	{
		id: "tide-starter",
		name: "Tide Starter",
		category: "tide",
		price: 5,
		floor: 1,
		ceiling: 200
	},
	{
		id: "tide-captain",
		name: "Tide Captain",
		category: "tide",
		price: 75,
		floor: 18,
		ceiling: 2500
	},
	{
		id: "timepiece-box",
		name: "Timepiece Box",
		category: "timepiece",
		price: 150,
		floor: 40,
		ceiling: 8e3
	}
];
function nameFor(pack, i) {
	if (pack.category === "spark") return SPARK_NAMES[i % SPARK_NAMES.length];
	if (pack.category === "tide") return TIDE_NAMES[i % TIDE_NAMES.length];
	if (pack.category === "timepiece") return WATCHES[i % WATCHES.length];
	return PLAYERS[i % PLAYERS.length];
}
function buildCards() {
	const cards = [];
	PACKS.forEach((pack, packIndex) => {
		const counts = {
			common: 0,
			uncommon: 0,
			rare: 0,
			chase: 0,
			grail: 0
		};
		for (const tier of TIER_PLAN) counts[tier] += 1;
		const seen = {
			common: 0,
			uncommon: 0,
			rare: 0,
			chase: 0,
			grail: 0
		};
		TIER_PLAN.forEach((tier, i) => {
			const n = seen[tier];
			seen[tier] += 1;
			const category = pack.category;
			const teams = category === "court" ? COURT_TEAMS : category === "gridiron" ? GRID_TEAMS : category === "diamond" ? DIAMOND_TEAMS : null;
			const positions = category === "court" ? COURT_POS : category === "gridiron" ? GRID_POS : category === "diamond" ? DIAMOND_POS : null;
			const global = packIndex * TIER_PLAN.length + i;
			const finish = tier === "grail" ? "slab10" : tier === "chase" || tier === "rare" && i % 2 === 0 ? "slab9" : "raw";
			const card = {
				id: `${pack.id}-${tier}-${n}`,
				packId: pack.id,
				name: nameFor(pack, global),
				setName: SETS[category][packIndex % SETS[category].length],
				year: 2024 + packIndex % 3,
				category,
				tier,
				fmv: fmvFor(tier, pack, n, counts[tier]),
				finish,
				lore: LORE[global % LORE.length],
				motif: global % 6
			};
			if (teams && positions) {
				card.team = teams[global % teams.length];
				card.position = positions[global % positions.length];
				card.number = String(global * 3 % 98 || 7);
				if (category === "court") card.stat = `${(14 + global % 16 + global % 4 * .1).toFixed(1)} PPG`;
				if (category === "gridiron") card.stat = `${48 + global * 9 % 140} YDS`;
				if (category === "diamond") card.stat = `.${292 + global * 7 % 78}`;
			}
			if (category === "timepiece") card.ref = `MR-${40 + global % 50}`;
			cards.push(card);
		});
	});
	return cards;
}
var CARDS = buildCards();
var PACK_MAP = new Map(PACKS.map((p) => [p.id, p]));
var CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));
function packById(id) {
	const pack = PACK_MAP.get(id);
	if (!pack) throw new Error(`Unknown Mega Rips pack ${id}`);
	return pack;
}
function cardById(id) {
	const card = CARD_MAP.get(id);
	if (!card) throw new Error(`Unknown Mega Rips card ${id}`);
	return card;
}
function cardsInPack(packId) {
	return CARDS.filter((c) => c.packId === packId);
}
var STOCK_BY_TIER = {
	common: 24,
	uncommon: 12,
	rare: 6,
	chase: 3,
	grail: 1
};
function initialStock() {
	const stock = {};
	for (const card of CARDS) stock[card.id] = STOCK_BY_TIER[card.tier];
	return stock;
}
function rangeOf(cards) {
	const values = cards.map((c) => c.fmv);
	return {
		low: Math.min(...values),
		high: Math.max(...values)
	};
}
function fixSum(rows) {
	if (!rows.length) return rows;
	const sum = rows.reduce((s, r) => s + r.pct, 0);
	const drift = Math.round((100 - sum) * 10) / 10;
	const next = rows.map((r) => ({ ...r }));
	next[0].pct = Math.round((next[0].pct + drift) * 10) / 10;
	return next;
}
function oddsFor(packId, style, stock) {
	const pack = packById(packId);
	const live = cardsInPack(packId).filter((c) => (stock[c.id] ?? 0) > 0);
	if (!live.length) return [];
	if (style === "fifty") {
		const below = live.filter((c) => c.fmv < pack.price);
		const strong = live.filter((c) => c.fmv >= pack.price * 2);
		const upside = strong.length ? strong : live.filter((c) => c.fmv >= pack.price);
		if (below.length && upside.length) return [{
			key: "under",
			label: "Under pack",
			note: "Coin-flip miss",
			pct: 50,
			...rangeOf(below)
		}, {
			key: "strong",
			label: "Strong hit",
			note: "Coin-flip upside",
			pct: 50,
			...rangeOf(upside)
		}];
		const only = below.length ? below : upside.length ? upside : live;
		return [{
			key: "only",
			label: below.length ? "Under pack" : "Strong hit",
			note: "Only side left in stock",
			pct: 100,
			...rangeOf(only)
		}];
	}
	const weights = STYLE_WEIGHTS[style];
	const available = [
		"common",
		"uncommon",
		"rare",
		"chase",
		"grail"
	].filter((tier) => live.some((c) => c.tier === tier));
	const total = available.reduce((s, tier) => s + weights[tier], 0);
	return fixSum(available.map((tier) => {
		const group = live.filter((c) => c.tier === tier);
		return {
			key: tier,
			label: TIER_LABEL[tier],
			note: tier === "common" ? "Most likely" : tier === "grail" ? "Animated foil" : "In this pack",
			pct: Math.round(weights[tier] / total * 1e3) / 10,
			...rangeOf(group)
		};
	}));
}
function weightedPick(items, weight) {
	const total = items.reduce((s, item) => s + Math.max(0, weight(item)), 0);
	let roll = Math.random() * (total || 1);
	for (const item of items) {
		roll -= Math.max(0, weight(item));
		if (roll <= 0) return item;
	}
	return items[items.length - 1];
}
function pickCard(packId, style, stock) {
	const pack = packById(packId);
	const live = cardsInPack(packId).filter((c) => (stock[c.id] ?? 0) > 0);
	if (!live.length) return null;
	if (style === "fifty") {
		const below = live.filter((c) => c.fmv < pack.price);
		const strong = live.filter((c) => c.fmv >= pack.price * 2);
		const upside = strong.length ? strong : live.filter((c) => c.fmv >= pack.price);
		let pool = live;
		if (below.length && upside.length) pool = Math.random() < .5 ? below : upside;
		else if (below.length) pool = below;
		else if (upside.length) pool = upside;
		return weightedPick(pool, (c) => stock[c.id] ?? 0);
	}
	const weights = STYLE_WEIGHTS[style];
	const tier = weightedPick([
		"common",
		"uncommon",
		"rare",
		"chase",
		"grail"
	].filter((tier) => live.some((c) => c.tier === tier)), (t) => weights[t]);
	return weightedPick(live.filter((c) => c.tier === tier), (c) => stock[c.id] ?? 0);
}
function stockLeft(packId, stock) {
	return cardsInPack(packId).reduce((s, c) => s + (stock[c.id] ?? 0), 0);
}
function forgeOffer(sum, avoidIds) {
	const target = sum * .96;
	let best = null;
	let bestDist = 1e400;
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
function gradeLabel(card) {
	if (card.finish === "slab10") return "MEGA VAULT 10";
	if (card.finish === "slab9") return "MEGA VAULT 9";
	return "RAW";
}
var USERS = [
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
	"cinder"
];
function seedHits(now = Date.now()) {
	return CARDS.filter((c) => c.tier === "grail").filter((_, i) => i % 2 === 0).slice(0, 12).map((card, i) => ({
		id: `seed-${card.id}`,
		user: USERS[i % USERS.length],
		packId: card.packId,
		packName: packById(card.packId).name,
		cardId: card.id,
		fmv: card.fmv,
		at: now - (i + 1) * 1e3 * 60 * 19,
		category: card.category,
		grail: true
	}));
}
function formatMoney(n) {
	const abs = Math.round(Math.abs(n) * 100) / 100;
	const digits = abs >= 100 || Number.isInteger(abs) ? 0 : 2;
	const shown = abs.toLocaleString("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
	return `${n < 0 ? "−" : ""}$${shown}`;
}
function formatPct(n) {
	return Number.isInteger(n) ? `${n}%` : `${n.toFixed(1)}%`;
}
function timeAgo(ts, now = Date.now()) {
	const s = Math.max(1, Math.round((now - ts) / 1e3));
	if (s < 60) return `${s}s ago`;
	const m = Math.round(s / 60);
	if (m < 60) return `${m}m ago`;
	const h = Math.round(m / 60);
	if (h < 48) return `${h}h ago`;
	return `${Math.round(h / 24)}d ago`;
}
function dayId(d = /* @__PURE__ */ new Date()) {
	return d.toISOString().slice(0, 10);
}
function weekId(d = /* @__PURE__ */ new Date()) {
	const start = new Date(d.getFullYear(), 0, 1);
	const week = Math.ceil(((d.getTime() - start.getTime()) / 864e5 + start.getDay() + 1) / 7);
	return `${d.getFullYear()}-W${week}`;
}
function ageFrom(iso, now = /* @__PURE__ */ new Date()) {
	const dob = /* @__PURE__ */ new Date(`${iso}T00:00:00`);
	if (Number.isNaN(dob.getTime())) return -1;
	let age = now.getFullYear() - dob.getFullYear();
	const m = now.getMonth() - dob.getMonth();
	if (m < 0 || m === 0 && now.getDate() < dob.getDate()) age -= 1;
	return age;
}
function shipStage(shipAt, now) {
	const elapsed = now - shipAt;
	if (elapsed < 5e3) return 0;
	if (elapsed < 14e3) return 1;
	return 2;
}
var SHIP_LABELS = [
	"Label created",
	"In transit",
	"Delivered"
];
function uid(prefix) {
	return `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
var WEEK = 6048e5;
var REFERRAL = "MEGA-RIPS";
function money(n) {
	return Math.round(n * 100) / 100;
}
function fresh() {
	return {
		balance: 50,
		owned: [],
		ledger: [{
			id: "seed-balance",
			label: "Mega Rips demo balance",
			amount: 50,
			at: Date.now()
		}],
		hits: seedHits(),
		stock: initialStock(),
		freeRips: 1,
		seenIntro: false,
		born: null,
		blocked: false,
		displayName: "Collector",
		notify: true,
		referralClaimed: false,
		dailyClaimDay: null,
		packsToday: 0,
		packsTodayDay: dayId(),
		weeklyPacks: 0,
		weekId: weekId()
	};
}
function pushToast(text) {
	return {
		id: uid("TOAST"),
		text
	};
}
var useMega = create()(persist((set, get) => ({
	...fresh(),
	hydrated: false,
	excluded: false,
	view: "shop",
	packId: null,
	cardInstance: null,
	activeRip: null,
	toast: null,
	sheet: null,
	style: "steady",
	setStyle: (style) => set({ style }),
	go: (view, extra) => set({
		view,
		packId: extra?.packId ?? (view === "pack" ? get().packId : view === "rip" ? get().packId : null),
		cardInstance: extra?.cardInstance ?? null,
		sheet: null
	}),
	closeSheet: () => set({ sheet: null }),
	openSheet: (sheet) => set({ sheet }),
	dismissToast: () => set({ toast: null }),
	setBorn: (iso) => {
		const age = ageFrom(iso);
		if (age < 0) {
			set({ toast: pushToast("Mega Rips needs a real date.") });
			return;
		}
		set({
			born: iso,
			blocked: age < 18
		});
	},
	clearBorn: () => set({
		born: null,
		blocked: false
	}),
	setSeenIntro: () => set({ seenIntro: true }),
	setName: (name) => set({ displayName: name.slice(0, 24) || "Collector" }),
	setNotify: (on) => set({ notify: on }),
	setExcluded: (on) => set({
		excluded: on,
		toast: pushToast(on ? "Ripping is paused on Mega Rips." : "Mega Rips rips are back on.")
	}),
	redeem: (code) => {
		if (get().referralClaimed) {
			set({ toast: pushToast("Mega Rips code already used on this profile.") });
			return;
		}
		if (code.trim().toUpperCase() !== REFERRAL) {
			set({ toast: pushToast("That Mega Rips code does not match.") });
			return;
		}
		set({
			referralClaimed: true,
			freeRips: get().freeRips + 1,
			toast: pushToast("Mega Rips code accepted. Free Spark Starter added.")
		});
	},
	resetDemo: () => {
		set({
			...fresh(),
			excluded: false,
			view: "shop",
			packId: null,
			cardInstance: null,
			activeRip: null,
			toast: pushToast("Mega Rips demo reset."),
			sheet: null,
			style: "steady",
			hydrated: true
		});
	},
	deposit: (amount) => {
		const value = money(amount);
		if (!Number.isFinite(value) || value <= 0) return;
		set({
			balance: money(get().balance + value),
			ledger: [{
				id: uid("MR"),
				label: "Mega Rips deposit",
				amount: value,
				at: Date.now()
			}, ...get().ledger].slice(0, 60),
			toast: pushToast(`Mega Rips balance +${formatMoney(value)}`),
			sheet: null
		});
	},
	withdraw: (amount, method, instant) => {
		const value = money(amount);
		const fee = instant ? 1 : 0;
		if (!Number.isFinite(value) || value < 6) {
			set({ toast: pushToast("Mega Rips cash out starts at $6.") });
			return;
		}
		if (money(get().balance) < money(value + fee)) {
			set({ toast: pushToast("Mega Rips balance is short.") });
			return;
		}
		const id = uid("MR");
		set({
			balance: money(get().balance - value - fee),
			ledger: [{
				id,
				label: `Mega Rips payout · ${method}${instant ? " · instant" : ""}`,
				amount: -(value + fee),
				at: Date.now(),
				status: "processing"
			}, ...get().ledger].slice(0, 60),
			sheet: null,
			toast: pushToast("Mega Rips payout is processing.")
		});
		window.setTimeout(() => {
			set({
				ledger: get().ledger.map((row) => row.id === id ? {
					...row,
					status: "paid"
				} : row),
				toast: pushToast("Mega Rips payout paid.")
			});
		}, 1600);
	},
	claimDaily: () => {
		const day = dayId();
		if (get().dailyClaimDay === day) return;
		const packs = get().packsTodayDay === day ? get().packsToday : 0;
		const credit = money(Math.min(5, .5 + packs * .35));
		set({
			dailyClaimDay: day,
			balance: money(get().balance + credit),
			ledger: [{
				id: uid("MR"),
				label: "Mega Rips Daily Spark",
				amount: credit,
				at: Date.now()
			}, ...get().ledger].slice(0, 60),
			toast: pushToast(`Mega Rips Daily Spark +${formatMoney(credit)}`)
		});
	},
	rip: (packId) => {
		const state = get();
		if (state.blocked || !state.born) return null;
		if (state.excluded) {
			set({ sheet: "lock" });
			return null;
		}
		const pack = packById(packId);
		const free = packId === "spark-starter" && state.freeRips > 0;
		const price = free ? 0 : pack.price;
		if (!free && state.balance < price) {
			set({
				sheet: "funds",
				toast: pushToast("Add funds to rip on Mega Rips.")
			});
			return null;
		}
		const card = pickCard(packId, state.style, state.stock);
		if (!card) {
			set({ toast: pushToast("That Mega Rips pack is sold out.") });
			return null;
		}
		const now = Date.now();
		const day = dayId();
		const week = weekId();
		const packsToday = (state.packsTodayDay === day ? state.packsToday : 0) + 1;
		let weeklyPacks = (state.weekId === week ? state.weeklyPacks : 0) + 1;
		let freeRips = state.freeRips - (free ? 1 : 0);
		let bonusToast = null;
		if (weeklyPacks >= 7) {
			weeklyPacks = 0;
			freeRips += 1;
			bonusToast = "Mega Rips weekly pack is ready.";
		}
		const instanceId = uid("CARD");
		const owned = {
			instanceId,
			cardId: card.id,
			fmv: card.fmv,
			status: "vault",
			acquiredAt: now,
			expiresAt: now + WEEK,
			packId,
			packName: pack.name,
			packPrice: price,
			listPrice: pack.price,
			cert: uid("MR")
		};
		const hit = {
			id: uid("HIT"),
			user: "You",
			packId,
			packName: pack.name,
			cardId: card.id,
			fmv: card.fmv,
			at: now,
			category: card.category,
			grail: card.tier === "grail"
		};
		set({
			balance: money(state.balance - price),
			freeRips,
			stock: {
				...state.stock,
				[card.id]: Math.max(0, (state.stock[card.id] ?? 1) - 1)
			},
			owned: [owned, ...state.owned],
			hits: [hit, ...state.hits].slice(0, 40),
			ledger: [{
				id: uid("MR"),
				label: free ? `Mega Rips · ${pack.name} · free` : `Mega Rips · ${pack.name}`,
				amount: -price,
				at: now
			}, ...state.ledger].slice(0, 60),
			packsToday,
			packsTodayDay: day,
			weeklyPacks,
			weekId: week,
			activeRip: instanceId,
			view: "rip",
			packId,
			cardInstance: instanceId,
			toast: bonusToast ? pushToast(bonusToast) : null
		});
		return instanceId;
	},
	sell: (instanceId) => {
		const owned = get().owned.find((item) => item.instanceId === instanceId);
		if (!owned || owned.status !== "vault") return;
		set({
			balance: money(get().balance + owned.fmv),
			owned: get().owned.map((item) => item.instanceId === instanceId ? {
				...item,
				status: "sold"
			} : item),
			ledger: [{
				id: uid("MR"),
				label: "Mega Rips sell-back",
				amount: owned.fmv,
				at: Date.now()
			}, ...get().ledger].slice(0, 60),
			toast: pushToast(`Sold back to Mega Rips · +${formatMoney(owned.fmv)}`)
		});
	},
	ship: (instanceId) => {
		const owned = get().owned.find((item) => item.instanceId === instanceId);
		if (!owned || owned.status !== "vault") return;
		if (get().balance < 5) {
			set({
				sheet: "funds",
				toast: pushToast("Mega Rips shipping is $5. Add funds.")
			});
			return;
		}
		const shipId = `MR-SHIP-${Math.floor(1e3 + Math.random() * 9e3)}`;
		set({
			balance: money(get().balance - 5),
			owned: get().owned.map((item) => item.instanceId === instanceId ? {
				...item,
				status: "shipping",
				shipAt: Date.now(),
				shipId
			} : item),
			ledger: [{
				id: uid("MR"),
				label: "Mega Rips shipping",
				amount: -5,
				at: Date.now()
			}, ...get().ledger].slice(0, 60),
			toast: pushToast(`Mega Rips vault is shipping ${shipId}.`)
		});
	},
	expireNow: (instanceId) => {
		set({ owned: get().owned.map((item) => item.instanceId === instanceId && item.status === "vault" ? {
			...item,
			expiresAt: Date.now() - 1
		} : item) });
		get().resolveExpired();
	},
	forge: (instanceIds) => {
		const picked = get().owned.filter((item) => instanceIds.includes(item.instanceId) && item.status === "vault");
		if (picked.length < 2) {
			set({ toast: pushToast("Vault two Mega Rips cards to forge.") });
			return;
		}
		const sum = picked.reduce((s, item) => s + item.fmv, 0);
		const offer = forgeOffer(sum, picked.map((item) => item.cardId));
		if (!offer) return;
		const now = Date.now();
		const instanceId = uid("CARD");
		const next = {
			instanceId,
			cardId: offer.id,
			fmv: offer.fmv,
			status: "vault",
			acquiredAt: now,
			expiresAt: now + WEEK,
			packId: offer.packId,
			packName: "Mega Rips Forge",
			packPrice: sum,
			listPrice: offer.fmv,
			cert: uid("MR")
		};
		const drop = new Set(picked.map((item) => item.instanceId));
		set({
			owned: [next, ...get().owned.filter((item) => !drop.has(item.instanceId))],
			ledger: [{
				id: uid("MR"),
				label: "Mega Rips Forge exchange",
				amount: 0,
				at: now
			}, ...get().ledger].slice(0, 60),
			view: "card",
			cardInstance: instanceId,
			toast: pushToast("Mega Rips Forge complete.")
		});
	},
	resolveExpired: () => {
		const now = Date.now();
		const due = get().owned.filter((item) => item.status === "vault" && item.expiresAt <= now);
		if (!due.length) return;
		const sum = money(due.reduce((s, item) => s + item.fmv, 0));
		const ids = new Set(due.map((item) => item.instanceId));
		set({
			balance: money(get().balance + sum),
			owned: get().owned.map((item) => ids.has(item.instanceId) ? {
				...item,
				status: "sold"
			} : item),
			ledger: [{
				id: uid("MR"),
				label: due.length > 1 ? `Mega Rips auto sell-back · ${due.length}` : "Mega Rips auto sell-back",
				amount: sum,
				at: now
			}, ...get().ledger].slice(0, 60),
			toast: pushToast(`Mega Rips bought this back · +${formatMoney(sum)}`)
		});
	},
	finishHydration: () => {
		set({ hydrated: true });
		get().resolveExpired();
	}
}), {
	name: "megarips",
	partialize: (state) => ({
		balance: state.balance,
		owned: state.owned,
		ledger: state.ledger,
		hits: state.hits,
		stock: state.stock,
		freeRips: state.freeRips,
		seenIntro: state.seenIntro,
		born: state.born,
		blocked: state.blocked,
		displayName: state.displayName,
		notify: state.notify,
		referralClaimed: state.referralClaimed,
		dailyClaimDay: state.dailyClaimDay,
		packsToday: state.packsToday,
		packsTodayDay: state.packsTodayDay,
		weeklyPacks: state.weeklyPacks,
		weekId: state.weekId,
		style: state.style
	}),
	onRehydrateStorage: () => (state) => {
		state?.finishHydration();
	}
}));
var PACK_ART = {
	spark: "/art/pack-spark.jpg",
	court: "/art/pack-court.jpg",
	gridiron: "/art/pack-grid.jpg",
	diamond: "/art/pack-diamond.jpg",
	tide: "/art/pack-tide.jpg",
	timepiece: "/art/pack-time.jpg"
};
var CARD_ART = {
	spark: ["/art/card-spark.jpg", "/art/card-spark-2.jpg"],
	court: ["/art/card-court.jpg"],
	gridiron: ["/art/card-grid.jpg"],
	diamond: ["/art/card-diamond.jpg"],
	tide: ["/art/card-tide.jpg"],
	timepiece: ["/art/card-time.jpg"]
};
function packArt(category) {
	return PACK_ART[category];
}
function cardArt(card) {
	const set = CARD_ART[card.category];
	return set[card.motif % set.length];
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className: cn("size-9 shrink-0", className),
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "6",
				y: "8",
				width: "24",
				height: "32",
				rx: "4",
				className: "fill-elevated stroke-gold",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16",
				y: "6",
				width: "26",
				height: "34",
				rx: "4",
				className: "fill-surface stroke-gold",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M22 30.5V16.5h3.2l4.3 8.2 4.3-8.2H37v14h-2.8v-8.4l-3.7 7h-1.6l-3.7-7v8.4H22z",
				className: "fill-gold"
			})
		]
	});
}
function Wordmark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("block font-display text-2xl leading-none tracking-widest", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gold",
				children: "MEGA"
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-fg",
				children: "RIPS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 block h-px w-full bg-gold" })
		]
	});
}
function CardFace({ card, compact = false }) {
	const slab = card.finish !== "raw";
	const holo = card.tier === "grail" || card.tier === "chase";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("card-face relative", slab && "slab-case"),
		children: [slab ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "slab-grade",
			children: gradeLabel(card)
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "card-shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cardArt(card),
					alt: "",
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-bg/30" }),
				holo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "foil-sheen pointer-events-none absolute inset-0 mix-blend-screen" }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "absolute inset-x-0 top-0 flex items-center justify-between px-2 pt-2 font-display tracking-widest text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: compact ? "text-xs" : "text-sm",
						children: card.setName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: compact ? "text-xs" : "text-sm",
						children: card.year
					})]
				}),
				card.number ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute top-8 right-2 font-display text-4xl leading-none text-fg drop-shadow-lg",
					children: card.number
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 px-2 pt-6 pb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: cn("font-display leading-none tracking-wide text-fg", compact ? "text-base" : "text-xl"),
							children: card.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 truncate text-xs text-fg/80",
							children: card.team ? `${card.team} · ${card.position}` : card.ref ? `Ref ${card.ref}` : card.lore
						}),
						card.stat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gold",
							children: card.stat
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "mt-1 flex items-center justify-between text-xs tracking-widest text-fg/70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MEGA RIPS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gradeLabel(card) })]
						})
					]
				})
			]
		})]
	});
}
function CardBack() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "card-face card-back grid place-items-center overflow-hidden rounded-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-16" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl tracking-widest text-gold",
				children: "MEGA RIPS"
			})]
		})
	});
}
function PackPouch({ pack, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("pouch relative", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: packArt(pack.category),
			alt: `${pack.name} sealed Mega Rips pack`,
			className: "h-full w-full object-contain drop-shadow-2xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "foil-sheen pointer-events-none absolute inset-0 mix-blend-screen opacity-70" })]
	});
}
function useNow() {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	return now;
}
function useReady() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const done = () => setReady(true);
		if (useMega.persist.hasHydrated()) done();
		const unsub = useMega.persist.onFinishHydration(done);
		const backup = window.setTimeout(done, 900);
		return () => {
			unsub();
			window.clearTimeout(backup);
		};
	}, []);
	return ready;
}
function GoldButton({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 font-display text-xl tracking-wide text-bg transition active:scale-95 disabled:opacity-40", className)
	});
}
function GhostButton({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-elevated px-4 font-display text-lg tracking-wide text-fg transition active:scale-95 disabled:opacity-40", className)
	});
}
function BalancePill() {
	const balance = useMega((s) => s.balance);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => useMega.getState().go("wallet"),
		className: "inline-flex h-11 items-center gap-2 rounded-full border border-line bg-elevated px-3 text-sm text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display tracking-widest text-gold",
			children: "MR"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums",
			children: formatMoney(balance)
		})]
	});
}
var NAV = [
	{
		id: "shop",
		label: "Shop",
		icon: LayoutGrid
	},
	{
		id: "hits",
		label: "Hits",
		icon: Activity
	},
	{
		id: "vault",
		label: "Vault",
		icon: Archive
	},
	{
		id: "wallet",
		label: "Wallet",
		icon: Wallet$1
	},
	{
		id: "you",
		label: "You",
		icon: CircleUser
	}
];
function navActive(view, id) {
	if (id === "shop") return view === "shop" || view === "pack" || view === "rip";
	if (id === "vault") return view === "vault" || view === "card" || view === "forge";
	return view === id;
}
function Boot() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "foil-sheen rounded-2xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-16" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Opening Mega Rips…"
				})
			]
		})
	});
}
function Page({ section, children, back }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "px-4 py-4 md:px-8 md:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-5 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [back ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: back,
					className: "grid size-11 place-items-center rounded-full border border-line text-fg",
					"aria-label": "Back to Mega Rips",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "md:hidden" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { className: "text-xl md:hidden" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden font-display text-3xl tracking-wide text-fg md:block",
							children: section
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm text-muted md:hidden",
							children: section
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalancePill, {})
			})]
		}), children]
	});
}
function Sheet({ title, children, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 grid place-items-end bg-bg/80 p-3 md:place-items-center",
		role: "dialog",
		"aria-modal": true,
		"aria-label": title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0",
			"aria-label": "Close Mega Rips sheet",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 w-full max-w-md rounded-2xl border border-line bg-surface p-4 shadow-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-wide text-fg",
					children: title
				})]
			}), children]
		})]
	});
}
function OddsTable({ packId, style }) {
	const stock = useMega((s) => s.stock);
	const rows = (0, import_react.useMemo)(() => oddsFor(packId, style, stock), [
		packId,
		style,
		stock
	]);
	const sum = rows.reduce((s, row) => s + row.pct, 0);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "This Mega Rips pack is sold out."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center justify-between text-xs tracking-widest text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MEGA RIPS ODDS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums",
				children: formatPct(Math.round(sum * 10) / 10)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col gap-2",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-xl border border-line bg-bg px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg tracking-wide text-fg",
							children: row.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg text-gold tabular-nums",
							children: formatPct(row.pct)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							row.note,
							" · ",
							formatMoney(row.low),
							"–",
							formatMoney(row.high)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-1 overflow-hidden rounded-full bg-elevated",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gold",
							style: { width: `${Math.max(2, row.pct)}%` }
						})
					})
				]
			}, row.key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-xs text-muted",
			children: "Odds move as inventory changes. Commons are the likely Steady pull."
		})
	] });
}
function Shop() {
	const [lane, setLane] = (0, import_react.useState)("all");
	const hits = useMega((s) => s.hits);
	const freeRips = useMega((s) => s.freeRips);
	const excluded = useMega((s) => s.excluded);
	const grail = (0, import_react.useMemo)(() => [...hits].sort((a, b) => b.fmv - a.fmv)[0], [hits]);
	const packs = lane === "all" ? PACKS : PACKS.filter((pack) => pack.category === lane);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Shop · chase the grail",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-2 rounded-full border border-line px-2 py-1 text-xs",
					children: "18+"
				}), "Mega Rips demo. Pack values are simulated. Most pulls are worth less than the pack price."]
			}),
			excluded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 rounded-xl border border-danger/40 bg-elevated px-3 py-2 text-sm text-danger",
				children: "Ripping is paused on Mega Rips."
			}) : null,
			grail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => useMega.getState().go("pack", { packId: grail.packId }),
				className: "mb-4 flex w-full items-center gap-3 rounded-2xl border border-gold/40 bg-elevated p-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-16 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
						card: cardById(grail.cardId),
						compact: true
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-gold",
						children: "MEGA RIPS · GRAIL OF THE DAY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl leading-none text-fg",
						children: cardById(grail.cardId).name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							grail.user,
							" · ",
							grail.packName,
							" · ",
							formatMoney(grail.fmv)
						]
					})
				] })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 flex gap-2 overflow-x-auto pb-1",
				children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setLane(cat.id),
					className: cn("h-11 shrink-0 rounded-full border px-4 text-sm", lane === cat.id ? "border-gold bg-gold text-bg" : "border-line bg-surface text-fg"),
					children: cat.label
				}, cat.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3",
				children: packs.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col rounded-2xl border border-line bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => useMega.getState().go("pack", { packId: pack.id }),
							className: "text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto w-36",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackPouch, { pack })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 font-display text-2xl leading-none tracking-wide text-fg",
									children: pack.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted",
									children: [
										"Floor ",
										formatMoney(pack.floor),
										" · ceiling ",
										formatMoney(pack.ceiling)
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl text-gold tabular-nums",
								children: pack.id === "spark-starter" && freeRips > 0 ? "Free" : formatMoney(pack.price)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => useMega.getState().go("pack", { packId: pack.id }),
								className: "h-11 rounded-full px-3 text-sm text-gold",
								children: "What’s inside"
							})]
						}),
						pack.id === "spark-starter" && freeRips > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-mint",
							children: [
								freeRips,
								" free Mega Rips starter",
								freeRips > 1 ? "s" : ""
							]
						}) : null
					]
				}, pack.id))
			})
		]
	});
}
function PackDetail() {
	const packId = useMega((s) => s.packId);
	const style = useMega((s) => s.style);
	const balance = useMega((s) => s.balance);
	const freeRips = useMega((s) => s.freeRips);
	const stock = useMega((s) => s.stock);
	const hits = useMega((s) => s.hits);
	const now = useNow();
	if (!packId) return null;
	const pack = packById(packId);
	const free = pack.id === "spark-starter" && freeRips > 0;
	const left = stockLeft(pack.id, stock);
	const recent = hits.filter((hit) => hit.packId === pack.id).slice(0, 4);
	const short = !free && balance < pack.price;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: pack.name,
		back: () => useMega.getState().go("shop"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-6 md:grid-cols-[240px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-48 md:mx-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackPouch, { pack })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl text-gold tabular-nums",
						children: free ? "Free" : formatMoney(pack.price)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"Floor ",
							formatMoney(pack.floor),
							" · ceiling ",
							formatMoney(pack.ceiling),
							" · ",
							left,
							" cards left"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-2 gap-2",
						children: STYLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => useMega.getState().setStyle(item.id),
							className: cn("rounded-xl border px-3 py-2 text-left", style === item.id ? "border-gold bg-elevated" : "border-line bg-bg"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-lg tracking-wide text-fg",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: item.hint
							})]
						}, item.id))
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OddsTable, {
					packId: pack.id,
					style
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl tracking-wide",
						children: "Recent Mega Rips pulls"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm text-gold",
						onClick: () => useMega.getState().openSheet("odds"),
						children: "How odds work"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-3 overflow-x-auto pb-2",
					children: recent.length ? recent.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-28 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
							card: cardById(hit.cardId),
							compact: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 truncate text-xs text-muted",
							children: [
								formatMoney(hit.fmv),
								" · ",
								timeAgo(hit.at, now)
							]
						})]
					}, hit.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No Mega Rips pulls in this pack yet."
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky bottom-20 z-10 mt-4 md:bottom-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
					disabled: left === 0,
					onClick: () => {
						if (short) useMega.getState().openSheet("funds");
						else useMega.getState().rip(pack.id);
					},
					children: left === 0 ? "Sold out" : short ? "Add funds" : free ? "Rip free" : `Rip · ${formatMoney(pack.price)}`
				})
			})
		]
	});
}
function tearSound() {
	const Ctx = window.AudioContext || window.webkitAudioContext;
	if (!Ctx) return;
	const ctx = new Ctx();
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = "sawtooth";
	osc.frequency.setValueAtTime(220, ctx.currentTime);
	osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + .28);
	gain.gain.setValueAtTime(.04, ctx.currentTime);
	gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .32);
	osc.connect(gain);
	gain.connect(ctx.destination);
	osc.start();
	osc.stop(ctx.currentTime + .32);
	window.setTimeout(() => void ctx.close(), 500);
}
function RipScreen() {
	const instanceId = useMega((s) => s.activeRip);
	const owned = useMega((s) => s.owned.find((item) => item.instanceId === instanceId));
	const [phase, setPhase] = (0, import_react.useState)("hold");
	const timers = (0, import_react.useRef)([]);
	const clearTimers = () => {
		timers.current.forEach((id) => window.clearTimeout(id));
		timers.current = [];
	};
	(0, import_react.useEffect)(() => {
		setPhase("hold");
		return clearTimers;
	}, [instanceId]);
	if (!owned) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Rip",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "That Mega Rips pull is already in your vault."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
			className: "mt-4",
			onClick: () => useMega.getState().go("vault"),
			children: "Open vault"
		})]
	});
	const card = cardById(owned.cardId);
	const pack = packById(owned.packId);
	const big = owned.fmv >= owned.listPrice * 3;
	const scene = card.category === "spark" ? "scene-spark" : card.category === "tide" ? "scene-tide" : card.category === "timepiece" ? "scene-timepiece" : "scene-court";
	const start = () => {
		if (phase !== "hold") return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		try {
			tearSound();
		} catch {}
		if (reduce) {
			setPhase("show");
			return;
		}
		setPhase("tear");
		timers.current.push(window.setTimeout(() => setPhase("flip"), 720));
		timers.current.push(window.setTimeout(() => setPhase("show"), 1680));
	};
	const skip = () => {
		clearTimers();
		setPhase("show");
	};
	const tone = owned.fmv >= owned.listPrice * 3 ? "text-gold" : owned.fmv >= owned.listPrice ? "text-mint" : "text-muted";
	const revealed = phase === "flip" || phase === "show";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed inset-0 z-40 overflow-y-auto", scene),
		children: [
			card.category === "spark" || card.category === "timepiece" ? Array.from({ length: 18 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "star",
				style: {
					left: `${i * 17 % 100}%`,
					top: `${i * 29 % 90}%`,
					animationDelay: `${i * .12}s`
				}
			}, i)) : null,
			card.category === "tide" ? Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "bubble",
				style: {
					left: `${8 + i * 9}%`,
					bottom: `${8 + i % 4 * 6}%`,
					animationDelay: `${i * .2}s`
				}
			}, i)) : null,
			phase === "tear" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rip-flash" }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display tracking-widest",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: "MEGA"
								}), " RIPS"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 px-3 text-sm text-muted",
							onClick: skip,
							children: "Skip"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative grid flex-1 place-items-center",
						children: !revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: start,
							className: "w-64",
							"aria-label": "Tap to rip Mega Rips pack",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("relative pouch", phase === "hold" && "pack-float"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: packArt(pack.category),
									alt: "",
									className: cn("pack-photo h-full w-full object-contain", phase === "tear" && "anim-tear-left"),
									style: phase === "tear" ? { clipPath: "inset(0 50% 0 0)" } : void 0
								}), phase === "tear" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: packArt(pack.category),
									alt: "",
									className: "pack-photo anim-tear-right absolute inset-0 h-full w-full object-contain",
									style: { clipPath: "inset(0 0 0 50%)" }
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "foil-sheen pointer-events-none absolute inset-0 mix-blend-screen" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-center text-sm text-muted",
								children: "Tap the Mega Rips pack to tear it"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flip-scene",
							children: [big && phase === "show" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pointer-events-none absolute inset-x-0 top-0",
								children: Array.from({ length: 14 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("confetti-bit", i % 3 === 0 ? "bg-gold" : i % 3 === 1 ? "bg-ember" : "bg-mint"),
									style: { left: `${4 + i * 7}%` }
								}, i))
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("flip-card", phase === "flip" ? "is-back" : "is-face"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "face",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, { card })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "back",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardBack, {})
								})]
							})]
						})
					}),
					phase === "show" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "anim-rise mt-4 pb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs tracking-widest text-muted",
								children: "PULLED ON MEGA RIPS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center font-display text-4xl text-gold tabular-nums",
								children: formatMoney(owned.fmv)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-center text-sm", tone),
								children: owned.fmv < owned.listPrice ? `Below pack price · pack ${formatMoney(owned.listPrice)} · card ${formatMoney(owned.fmv)}` : `Pack was ${formatMoney(owned.listPrice)} · this card is ${formatMoney(owned.fmv)}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-center text-xs text-muted",
								children: [
									card.name,
									" · ",
									owned.cert
								]
							}),
							owned.status === "vault" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
										onClick: () => useMega.getState().sell(owned.instanceId),
										children: "Sell now"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
										onClick: () => useMega.getState().go("vault"),
										children: "Vault 7 days"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
										onClick: () => useMega.getState().ship(owned.instanceId),
										children: "Ship $5"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-center text-sm text-mint",
										children: owned.status === "sold" ? "Sold to Mega Rips" : `Mega Rips vault → you · ${owned.shipId}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
										onClick: () => useMega.getState().go("shop"),
										children: "Back to Mega Rips shop"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
										onClick: () => useMega.getState().go("pack", { packId: owned.packId }),
										children: "Rip another"
									})
								]
							})
						]
					}) : null
				]
			})
		]
	});
}
function Hits() {
	const hits = useMega((s) => s.hits);
	const now = useNow();
	const [lane, setLane] = (0, import_react.useState)("all");
	const [grails, setGrails] = (0, import_react.useState)(false);
	const rows = hits.filter((hit) => (lane === "all" || hit.category === lane) && (!grails || hit.grail));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Hits",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex gap-2 overflow-x-auto",
			children: [CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setLane(cat.id),
				className: cn("h-11 shrink-0 rounded-full border px-4 text-sm", lane === cat.id ? "border-gold bg-gold text-bg" : "border-line text-fg"),
				children: cat.label
			}, cat.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setGrails((v) => !v),
				className: cn("h-11 shrink-0 rounded-full border px-4 text-sm", grails ? "border-gold bg-gold text-bg" : "border-line text-fg"),
				children: "Grails only"
			})]
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid place-items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No Mega Rips grails in this lane yet." })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col gap-2",
			children: rows.map((hit) => {
				const card = cardById(hit.cardId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 rounded-2xl border border-line bg-surface p-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
								card,
								compact: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-display text-xl leading-none",
								children: card.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-sm text-muted",
								children: [
									hit.user,
									" · ",
									hit.packName
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl text-gold tabular-nums",
								children: formatMoney(hit.fmv)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: timeAgo(hit.at, now)
							})]
						})
					]
				}, hit.id);
			})
		})]
	});
}
function countdown(expires, now) {
	const ms = Math.max(0, expires - now);
	const totalH = Math.floor(ms / 36e5);
	const d = Math.floor(totalH / 24);
	const h = totalH % 24;
	const m = Math.floor(ms % 36e5 / 6e4);
	if (d > 0) return `${d}d ${h}h`;
	return `${h}h ${m}m`;
}
function Vault() {
	const owned = useMega((s) => s.owned);
	const now = useNow();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const rows = owned.filter((item) => filter === "all" || item.status === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Vault",
		back: void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto",
				children: [
					"all",
					"vault",
					"shipping",
					"sold"
				].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(key),
					className: cn("h-11 shrink-0 rounded-full border px-4 text-sm capitalize", filter === key ? "border-gold bg-gold text-bg" : "border-line text-fg"),
					children: key === "vault" ? "Vaulted" : key
				}, key))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 shrink-0 text-sm text-gold",
				onClick: () => useMega.getState().go("forge"),
				children: "Forge"
			})]
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid place-items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-16 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your Mega Rips vault is empty." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
					className: "max-w-xs",
					onClick: () => useMega.getState().go("shop"),
					children: "Browse packs"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4",
			children: rows.map((item) => {
				const card = cardById(item.cardId);
				const stage = item.shipAt ? shipStage(item.shipAt, now) : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => useMega.getState().go("card", { cardInstance: item.instanceId }),
					className: "rounded-2xl border border-line bg-surface p-2 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
							card,
							compact: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-lg leading-none text-gold tabular-nums",
							children: formatMoney(item.fmv)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: item.status === "vault" ? countdown(item.expiresAt, now) : item.status === "shipping" ? `${SHIP_LABELS[stage]}${item.shipId ? ` · ${item.shipId}` : ""}` : "Sold to Mega Rips"
						})
					]
				}, item.instanceId);
			})
		})]
	});
}
function CardDetail() {
	const id = useMega((s) => s.cardInstance);
	const owned = useMega((s) => s.owned.find((item) => item.instanceId === id));
	const now = useNow();
	if (!owned) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		section: "Vault",
		back: () => useMega.getState().go("vault"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "That Mega Rips card is gone."
		})
	});
	const card = cardById(owned.cardId);
	const stage = owned.shipAt ? shipStage(owned.shipAt, now) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		section: card.name,
		back: () => useMega.getState().go("vault"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, { card }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs tracking-widest text-muted",
					children: ["PULLED ON MEGA RIPS · ", owned.cert]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl text-gold tabular-nums",
					children: formatMoney(owned.fmv)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: card.lore
				}),
				owned.status === "vault" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "size-4 text-gold" }),
								" Vault timer ",
								countdown(owned.expiresAt, now)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
							onClick: () => useMega.getState().sell(owned.instanceId),
							children: "Sell now"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
							onClick: () => useMega.getState().ship(owned.instanceId),
							children: "Ship $5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 text-sm text-muted",
							onClick: () => useMega.getState().expireNow(owned.instanceId),
							children: "Demo: run the 7-day Mega Rips buyback"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-mint",
					children: owned.status === "sold" ? `Sold to Mega Rips · ${formatMoney(owned.fmv)}` : `Mega Rips vault → you · ${SHIP_LABELS[stage]} · ${owned.shipId}`
				})
			]
		})
	});
}
function Forge() {
	const owned = useMega((s) => s.owned.filter((item) => item.status === "vault"));
	const [picked, setPicked] = (0, import_react.useState)([]);
	const selected = owned.filter((item) => picked.includes(item.instanceId));
	const sum = selected.reduce((s, item) => s + item.fmv, 0);
	const offer = selected.length >= 2 ? forgeOffer(sum, selected.map((item) => item.cardId)) : null;
	const ratio = offer && sum > 0 ? offer.fmv / sum : 1;
	const tone = ratio < .9 ? "A step down" : ratio <= 1.02 ? "About even" : "Slightly better";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Mega Rips Forge",
		back: () => useMega.getState().go("vault"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm text-muted",
			children: "Exchange two or more vaulted cards for one card near their combined value. Exchange, not a sale."
		}), owned.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid place-items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Vault two Mega Rips cards to forge." })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-3 md:grid-cols-4",
			children: owned.map((item) => {
				const on = picked.includes(item.instanceId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setPicked((curr) => curr.includes(item.instanceId) ? curr.filter((id) => id !== item.instanceId) : [...curr, item.instanceId]),
					className: cn("rounded-2xl border p-2 text-left", on ? "border-gold" : "border-line"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
						card: cardById(item.cardId),
						compact: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-gold tabular-nums",
						children: formatMoney(item.fmv)
					})]
				}, item.instanceId);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-2xl border border-line bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["Combined FMV ", formatMoney(sum)]
				}),
				offer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid items-center gap-3 sm:grid-cols-[140px_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFace, {
						card: offer,
						compact: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: offer.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-gold tabular-nums",
							children: formatMoney(offer.fmv)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [tone, ". Mega Rips keeps a small spread."]
						})
					] })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Pick at least two cards."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
					className: "mt-4",
					disabled: !offer,
					onClick: () => useMega.getState().forge(picked),
					children: "Exchange on Mega Rips"
				})
			]
		})] })]
	});
}
function Wallet() {
	const balance = useMega((s) => s.balance);
	const ledger = useMega((s) => s.ledger);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Mega Rips balance",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-gold/40 bg-elevated p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: "MEGA RIPS BALANCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl text-gold tabular-nums",
						children: formatMoney(balance)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Withdrawable in this demo. Same number."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
							onClick: () => useMega.getState().openSheet("funds"),
							children: "Add funds"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
							onClick: () => useMega.getState().openSheet("cash"),
							children: "Cash out"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-6 font-display text-xl tracking-wide",
				children: "Ledger"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex flex-col",
				children: ledger.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 border-b border-line py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: row.label
					}), row.status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-gold",
						children: row.status === "paid" ? "Paid" : "Processing"
					}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("font-display text-xl tabular-nums", row.amount < 0 ? "text-muted" : "text-mint"),
						children: [row.amount > 0 ? "+" : "", formatMoney(row.amount)]
					})]
				}, row.id))
			})
		]
	});
}
function YouScreen() {
	const name = useMega((s) => s.displayName);
	const notify = useMega((s) => s.notify);
	const excluded = useMega((s) => s.excluded);
	const claimed = useMega((s) => s.dailyClaimDay);
	const packsToday = useMega((s) => s.packsToday);
	const packsTodayDay = useMega((s) => s.packsTodayDay);
	const weekly = useMega((s) => s.weeklyPacks);
	const week = useMega((s) => s.weekId);
	const [code, setCode] = (0, import_react.useState)("");
	const today = dayId();
	const rippedToday = packsTodayDay === today ? packsToday : 0;
	const weekPacks = week === weekId() ? weekly : 0;
	const already = claimed === today;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		section: "Mega Rips collector",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm text-muted",
				children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (event) => useMega.getState().setName(event.target.value),
					className: "mt-1 h-12 w-full rounded-xl border border-line bg-elevated px-3 text-fg"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-2xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: "Mega Rips Daily Spark"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [rippedToday, " packs ripped today. Claim once."]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: already,
						onClick: () => useMega.getState().claimDaily(),
						className: "h-11 rounded-full bg-gold px-4 text-sm text-bg disabled:opacity-40",
						children: already ? "Claimed" : "Claim"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mega Rips weekly pack" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.min(7, weekPacks), "/7"] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-2 overflow-hidden rounded-full bg-bg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-gold",
							style: { width: `${Math.min(7, weekPacks) / 7 * 100}%` }
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-2xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: "YOUR MEGA RIPS CODE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl tracking-widest text-gold",
						children: "MEGA-RIPS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Rip with me on Mega Rips."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "mt-2 inline-flex h-11 items-center gap-2 text-sm text-gold",
						onClick: () => {
							navigator.clipboard?.writeText("MEGA-RIPS");
							useMega.setState({ toast: {
								id: "copy",
								text: "Mega Rips code copied."
							} });
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " Copy code"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-3 flex gap-2",
						onSubmit: (event) => {
							event.preventDefault();
							useMega.getState().redeem(code);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: code,
							onChange: (event) => setCode(event.target.value),
							placeholder: "Friend's Mega Rips code",
							className: "h-12 flex-1 rounded-xl border border-line bg-bg px-3 text-fg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-12 rounded-xl bg-elevated px-4 text-sm text-fg",
							children: "Redeem"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mega Rips alerts" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "switch",
					"aria-checked": notify,
					onClick: () => useMega.getState().setNotify(!notify),
					className: cn("h-8 w-14 rounded-full p-1", notify ? "bg-gold" : "bg-line"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("block size-6 rounded-full bg-bg transition", notify && "translate-x-6") })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pause ripping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Self-exclusion for this session"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "switch",
					"aria-checked": excluded,
					onClick: () => useMega.getState().setExcluded(!excluded),
					className: cn("h-8 w-14 rounded-full p-1", excluded ? "bg-danger" : "bg-line"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("block size-6 rounded-full bg-bg transition", excluded && "translate-x-6") })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-6 h-11 text-sm text-muted",
				onClick: () => useMega.getState().resetDemo(),
				children: "Reset Mega Rips demo"
			})
		]
	});
}
function FundsSheet() {
	const [custom, setCustom] = (0, import_react.useState)("20");
	const add = (amount) => useMega.getState().deposit(amount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		title: "Add to Mega Rips",
		onClose: () => useMega.getState().closeSheet(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [
					10,
					25,
					50,
					100
				].map((amount) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
					onClick: () => add(amount),
					children: formatMoney(amount)
				}, amount))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					add(Number(custom));
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					inputMode: "decimal",
					value: custom,
					onChange: (event) => setCustom(event.target.value),
					className: "h-12 flex-1 rounded-xl border border-line bg-bg px-3",
					"aria-label": "Custom Mega Rips deposit"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "h-12 rounded-xl bg-gold px-4 text-bg",
					children: "Add"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted",
				children: "Demo only. Card, Apple Pay, PayPal, and Venmo are shown, not charged."
			})
		]
	});
}
function CashSheet() {
	const balance = useMega((s) => s.balance);
	const [amount, setAmount] = (0, import_react.useState)("10");
	const [method, setMethod] = (0, import_react.useState)("PayPal");
	const [instant, setInstant] = (0, import_react.useState)(false);
	const fee = instant ? 1 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		title: "Cash out Mega Rips",
		onClose: () => useMega.getState().closeSheet(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-2 text-sm text-muted",
				children: [
					"Available ",
					formatMoney(balance),
					". Minimum $6."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				inputMode: "decimal",
				value: amount,
				onChange: (event) => setAmount(event.target.value),
				className: "h-12 w-full rounded-xl border border-line bg-bg px-3",
				"aria-label": "Mega Rips cash out amount"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid grid-cols-3 gap-2",
				children: [
					"Bank",
					"PayPal",
					"Venmo"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setMethod(item),
					className: cn("h-11 rounded-xl border text-sm", method === item ? "border-gold text-gold" : "border-line text-fg"),
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setInstant(false),
					className: cn("rounded-xl border p-3 text-left text-sm", !instant ? "border-gold" : "border-line"),
					children: ["Standard", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted",
						children: "Free · 1–3 days"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setInstant(true),
					className: cn("rounded-xl border p-3 text-left text-sm", instant ? "border-gold" : "border-line"),
					children: ["Instant", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted",
						children: "$1 fee"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Mega Rips sends ",
					formatMoney(Number(amount) || 0),
					fee ? ` plus a ${formatMoney(fee)} instant fee` : "",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
				className: "mt-3",
				onClick: () => useMega.getState().withdraw(Number(amount), method, instant),
				children: "Confirm payout"
			})
		]
	});
}
function AgeGate() {
	const blocked = useMega((s) => s.blocked);
	const [date, setDate] = (0, import_react.useState)("2000-01-01");
	if (blocked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-bg px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "mx-auto size-16" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-4xl",
				children: "Mega Rips is 18+"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "This date is under 18. The demo stops here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
				className: "mt-6",
				onClick: () => useMega.getState().clearBorn(),
				children: "Enter a different date"
			})
		] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-bg px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "w-full max-w-sm text-center",
			onSubmit: (event) => {
				event.preventDefault();
				useMega.getState().setBorn(date);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "mx-auto size-16" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-4xl",
					children: "Mega Rips is 18+"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Demo gate. Enter a date of birth to open the shop."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "date",
					required: true,
					value: date,
					onChange: (event) => setDate(event.target.value),
					className: "mt-4 h-12 w-full rounded-xl border border-line bg-elevated px-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
					className: "mt-4",
					type: "submit",
					children: "Continue"
				})
			]
		})
	});
}
function Intro() {
	const [step, setStep] = (0, import_react.useState)(0);
	const steps = [
		{
			title: "See the odds",
			body: "Every Mega Rips pack shows tier odds and value ranges before you pay."
		},
		{
			title: "Rip",
			body: "The card is chosen when you pay. The tear is just the show."
		},
		{
			title: "Sell, vault, or ship",
			body: "Sell back at the locked value, hold seven days, or ship for $5."
		}
	];
	const current = steps[step];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-end bg-bg/80 p-4 md:place-items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl border border-gold/40 bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-sm tracking-widest text-gold",
					children: "MEGA RIPS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl",
					children: current.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: current.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-xs text-muted",
					children: [
						step + 1,
						" / ",
						steps.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
						onClick: () => useMega.getState().setSeenIntro(),
						children: "Skip"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
						onClick: () => {
							if (step === steps.length - 1) useMega.getState().setSeenIntro();
							else setStep((n) => n + 1);
						},
						children: step === steps.length - 1 ? "Enter" : "Next"
					})]
				})
			]
		})
	});
}
function Shell() {
	const view = useMega((s) => s.view);
	const born = useMega((s) => s.born);
	const blocked = useMega((s) => s.blocked);
	const seenIntro = useMega((s) => s.seenIntro);
	const sheet = useMega((s) => s.sheet);
	const toast = useMega((s) => s.toast);
	const balance = useMega((s) => s.balance);
	const excluded = useMega((s) => s.excluded);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const id = window.setTimeout(() => useMega.getState().dismissToast(), 3200);
		return () => window.clearTimeout(id);
	}, [toast]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex min-h-dvh w-full max-w-6xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-bg/80 px-4 py-6 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-12" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { className: "mt-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs tracking-widest text-muted",
							children: "MEGA RIPS BALANCE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => useMega.getState().go("wallet"),
							className: "text-left",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-4xl text-gold tabular-nums",
								children: formatMoney(balance)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mt-6 flex flex-col gap-1",
							children: NAV.map((item) => {
								const Icon = item.icon;
								const on = navActive(view, item.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => useMega.getState().go(item.id),
									className: cn("flex h-12 items-center gap-3 rounded-xl px-3 text-left", on ? "bg-elevated text-gold" : "text-fg"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), item.label]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-auto text-xs text-muted",
							children: ["18+ · Mega Rips demo. Most pulls are worth less than the pack price.", excluded ? " Ripping is paused." : ""]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 pb-24 md:pb-0",
					children: [
						view === "shop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shop, {}) : null,
						view === "pack" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackDetail, {}) : null,
						view === "hits" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hits, {}) : null,
						view === "vault" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vault, {}) : null,
						view === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDetail, {}) : null,
						view === "wallet" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {}) : null,
						view === "you" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YouScreen, {}) : null,
						view === "forge" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forge, {}) : null
					]
				})]
			}),
			view === "rip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RipScreen, {}) : null,
			view !== "rip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-surface md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mx-auto grid max-w-lg grid-cols-5",
					children: NAV.map((item) => {
						const Icon = item.icon;
						const on = navActive(view, item.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => useMega.getState().go(item.id),
							className: cn("flex h-16 w-full flex-col items-center justify-center gap-1 text-xs", on ? "text-gold" : "text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), item.label]
						}) }, item.id);
					})
				})
			}) : null,
			toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm rounded-full border border-gold bg-elevated px-4 py-3 text-center text-sm md:bottom-6",
				children: toast.text
			}) : null,
			!born || blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgeGate, {}) : null,
			born && !blocked && !seenIntro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, {}) : null,
			sheet === "funds" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundsSheet, {}) : null,
			sheet === "cash" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CashSheet, {}) : null,
			sheet === "odds" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				title: "Mega Rips odds",
				onClose: () => useMega.getState().closeSheet(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Mega Rips assigns the card when you pay. The animation does not change it. Tier odds are the share of remaining stock, reweighted by Steady, High, or Max. Fifty-fifty ignores tiers and flips a coin between a card under the pack price and a strong hit. Most Steady rips land on commons."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldButton, {
					className: "mt-4",
					onClick: () => useMega.getState().closeSheet(),
					children: "Got it"
				})]
			}) : null,
			sheet === "lock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-bg px-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "mx-auto size-16" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-4xl",
							children: "Ripping is paused on Mega Rips"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Self-exclusion holds for this session. You can still browse."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GhostButton, {
							className: "mt-6",
							onClick: () => useMega.getState().closeSheet(),
							children: "Back to shop"
						})
					]
				})
			}) : null
		]
	});
}
function MegaApp() {
	if (!useReady()) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boot, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MegaApp, {});
}
export { Home as component };
