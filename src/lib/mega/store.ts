import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CARD_MAP,
  ageFrom,
  cardById,
  dayId,
  forgeOffer,
  formatMoney,
  initialStock,
  packById,
  pickCard,
  seedHits,
  type CardDef,
  type Category,
  type RipStyle,
  type SeedHit,
  uid,
  weekId,
} from "./catalog";

export type OwnedCard = {
  instanceId: string;
  cardId: string;
  fmv: number;
  status: "vault" | "shipping" | "sold";
  acquiredAt: number;
  expiresAt: number;
  packId: string;
  packName: string;
  packPrice: number;
  listPrice: number;
  shipAt?: number;
  shipId?: string;
  cert: string;
};

export type LedgerRow = {
  id: string;
  label: string;
  amount: number;
  at: number;
  status?: "processing" | "paid";
};

export type ViewName = "shop" | "pack" | "rip" | "packs" | "vault" | "card" | "wallet" | "you" | "forge";

export type Toast = { id: string; text: string } | null;

type MegaState = {
  balance: number;
  owned: OwnedCard[];
  ledger: LedgerRow[];
  hits: SeedHit[];
  stock: Record<string, number>;
  freeRips: number;
  seenIntro: boolean;
  born: string | null;
  blocked: boolean;
  displayName: string;
  notify: boolean;
  referralClaimed: boolean;
  dailyClaimDay: string | null;
  packsToday: number;
  packsTodayDay: string;
  weeklyPacks: number;
  weekId: string;
  won: number;
  streak: number;
  sellsToday: number;
  sellsTodayDay: string;
  rankedToday: boolean;
  rankedTodayDay: string;
  claimedChallenges: string[];
  hydrated: boolean;
  excluded: boolean;
  view: ViewName;
  packId: string | null;
  cardInstance: string | null;
  activeRip: string | null;
  toast: Toast;
  sheet: null | "funds" | "cash" | "odds" | "lock";
  style: RipStyle;
  setStyle: (style: RipStyle) => void;
  go: (view: ViewName, extra?: { packId?: string; cardInstance?: string }) => void;
  closeSheet: () => void;
  openSheet: (sheet: MegaState["sheet"]) => void;
  dismissToast: () => void;
  setBorn: (iso: string) => void;
  clearBorn: () => void;
  setSeenIntro: () => void;
  setName: (name: string) => void;
  setNotify: (on: boolean) => void;
  setExcluded: (on: boolean) => void;
  redeem: (code: string) => void;
  resetDemo: () => void;
  deposit: (amount: number) => void;
  withdraw: (amount: number, method: string, instant: boolean) => void;
  claimDaily: () => void;
  claimChallenge: (id: string) => void;
  rip: (packId: string) => string | null;
  sell: (instanceId: string) => void;
  ship: (instanceId: string) => void;
  expireNow: (instanceId: string) => void;
  forge: (instanceIds: string[]) => void;
  resolveExpired: () => void;
  finishHydration: () => void;
};

const WEEK = 7 * 24 * 60 * 60 * 1000;
const REFERRAL = "MEGA-RIPS";
export const CASH_MIN = 20;

function money(n: number) {
  return Math.round(n * 100) / 100;
}

function yesterdayId() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayId(d);
}

const STREAK_PAY = [1, 1.5, 2, 2.5, 3, 4, 5];
const HOT_RANKS = new Set(["blue", "yellow", "red", "purple", "gold"]);

function winningsFrom(ledger: { label: string; amount: number }[]) {
  return money(
    ledger
      .filter((row) => row.amount > 0 && row.label.toLowerCase().includes("sell-back"))
      .reduce((sum, row) => sum + row.amount, 0),
  );
}

function fresh(): Pick<
  MegaState,
  | "balance"
  | "owned"
  | "ledger"
  | "hits"
  | "stock"
  | "freeRips"
  | "seenIntro"
  | "born"
  | "blocked"
  | "displayName"
  | "notify"
  | "referralClaimed"
  | "dailyClaimDay"
  | "packsToday"
  | "packsTodayDay"
  | "weeklyPacks"
  | "weekId"
  | "won"
  | "streak"
  | "sellsToday"
  | "sellsTodayDay"
  | "rankedToday"
  | "rankedTodayDay"
  | "claimedChallenges"
> {
  return {
    balance: 50,
    owned: [],
    ledger: [
      {
        id: "seed-balance",
        label: "Mega Rips demo balance",
        amount: 50,
        at: Date.now(),
      },
    ],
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
    weekId: weekId(),
    won: 0,
    streak: 0,
    sellsToday: 0,
    sellsTodayDay: dayId(),
    rankedToday: false,
    rankedTodayDay: dayId(),
    claimedChallenges: [],
  };
}

function pushToast(text: string): Toast {
  return { id: uid("TOAST"), text };
}

export const useMega = create<MegaState>()(
  persist(
    (set, get) => ({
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
      go: (view, extra) =>
        set({
          view,
          packId: extra?.packId ?? (view === "pack" ? get().packId : view === "rip" ? get().packId : null),
          cardInstance: extra?.cardInstance ?? null,
          sheet: null,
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
        set({ born: iso, blocked: age < 18 });
      },
      clearBorn: () => set({ born: null, blocked: false }),
      setSeenIntro: () => set({ seenIntro: true }),
      setName: (name) => set({ displayName: name.slice(0, 24) || "Collector" }),
      setNotify: (on) => set({ notify: on }),
      setExcluded: (on) =>
        set({
          excluded: on,
          toast: pushToast(on ? "Ripping is paused on Mega Rips." : "Mega Rips rips are back on."),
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
          toast: pushToast("Mega Rips code accepted. Free Spark Starter added."),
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
          hydrated: true,
        });
      },
      deposit: (amount) => {
        const value = money(amount);
        if (!Number.isFinite(value) || value <= 0) return;
        set({
          balance: money(get().balance + value),
          ledger: [
            { id: uid("MR"), label: "Mega Rips deposit", amount: value, at: Date.now() },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(`Mega Rips balance +${formatMoney(value)}`),
          sheet: null,
        });
      },
      withdraw: (amount, method, instant) => {
        const value = money(amount);
        const fee = instant ? 1 : 0;
        if (money(get().won) < CASH_MIN) {
          set({ toast: pushToast(`Win ${formatMoney(CASH_MIN)} from sell-backs before you cash out.`) });
          return;
        }
        if (!Number.isFinite(value) || value < CASH_MIN) {
          set({ toast: pushToast(`Mega Rips cash out starts at ${formatMoney(CASH_MIN)}.`) });
          return;
        }
        if (money(get().balance) < money(value + fee)) {
          set({ toast: pushToast("Mega Rips balance is short.") });
          return;
        }
        const id = uid("MR");
        set({
          balance: money(get().balance - value - fee),
          ledger: [
            {
              id,
              label: `Mega Rips payout · ${method}${instant ? " · instant" : ""}`,
              amount: -(value + fee),
              at: Date.now(),
              status: "processing" as const,
            },
            ...get().ledger,
          ].slice(0, 60),
          sheet: null,
          toast: pushToast("Mega Rips payout is processing."),
        });
        window.setTimeout(() => {
          set({
            ledger: get().ledger.map((row) => (row.id === id ? { ...row, status: "paid" } : row)),
            toast: pushToast("Mega Rips payout paid."),
          });
        }, 1600);
      },
      claimDaily: () => {
        const day = dayId();
        if (get().dailyClaimDay === day) return;
        const nextStreak = get().dailyClaimDay === yesterdayId() ? (get().streak % 7) + 1 : 1;
        const pay = STREAK_PAY[nextStreak - 1] ?? 1;
        const bonusRip = nextStreak === 7 ? 1 : 0;
        set({
          dailyClaimDay: day,
          streak: nextStreak,
          balance: money(get().balance + pay),
          freeRips: get().freeRips + bonusRip,
          ledger: [
            { id: uid("MR"), label: `Mega Rips daily reward · day ${nextStreak}`, amount: pay, at: Date.now() },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(
            bonusRip
              ? `Day ${nextStreak} reward +${formatMoney(pay)} and a free rip`
              : `Day ${nextStreak} reward +${formatMoney(pay)}`,
          ),
        });
      },
      claimChallenge: (id) => {
        const day = dayId();
        const week = weekId();
        const weekly = id === "week7";
        const key = weekly ? `${week}:${id}` : `${day}:${id}`;
        if (get().claimedChallenges.includes(key)) return;
        const rips = get().packsTodayDay === day ? get().packsToday : 0;
        const sells = get().sellsTodayDay === day ? get().sellsToday : 0;
        const ranked = get().rankedTodayDay === day && get().rankedToday;
        const weekPacks = get().weekId === week ? get().weeklyPacks : 0;
        const ready =
          (id === "rip1" && rips >= 1) ||
          (id === "rip3" && rips >= 3) ||
          (id === "sell1" && sells >= 1) ||
          (id === "color" && ranked) ||
          (id === "week7" && weekPacks >= 7);
        if (!ready) {
          set({ toast: pushToast("Finish that Mega Rips challenge first.") });
          return;
        }
        const cash = id === "rip1" ? 1 : id === "rip3" ? 2.5 : id === "sell1" ? 1 : id === "color" ? 2 : 0;
        set({
          claimedChallenges: [...get().claimedChallenges, key].slice(-40),
          balance: money(get().balance + cash),
          freeRips: get().freeRips + (id === "week7" ? 1 : 0),
          weeklyPacks: id === "week7" ? 0 : get().weeklyPacks,
          ledger: [
            {
              id: uid("MR"),
              label: id === "week7" ? "Mega Rips weekly challenge" : "Mega Rips daily challenge",
              amount: cash,
              at: Date.now(),
            },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(id === "week7" ? "Weekly challenge paid. Free rip added." : `Challenge paid +${formatMoney(cash)}`),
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
          set({ sheet: "funds", toast: pushToast("Add funds to rip on Mega Rips.") });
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
        const weeklyPacks = (state.weekId === week ? state.weeklyPacks : 0) + 1;
        const freeRips = state.freeRips - (free ? 1 : 0);
        const rankedToday = HOT_RANKS.has(card.rank) || (state.rankedTodayDay === day && state.rankedToday);
        const instanceId = uid("CARD");
        const owned: OwnedCard = {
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
          cert: uid("MR"),
        };
        const hit: SeedHit = {
          id: uid("HIT"),
          user: "You",
          packId,
          packName: pack.name,
          cardId: card.id,
          fmv: card.fmv,
          at: now,
          category: card.category,
          grail: card.tier === "grail",
        };
        set({
          balance: money(state.balance - price),
          freeRips,
          stock: { ...state.stock, [card.id]: Math.max(0, (state.stock[card.id] ?? 1) - 1) },
          owned: [owned, ...state.owned],
          hits: [hit, ...state.hits].slice(0, 40),
          ledger: [
            {
              id: uid("MR"),
              label: free ? `Mega Rips · ${pack.name} · free` : `Mega Rips · ${pack.name}`,
              amount: -price,
              at: now,
            },
            ...state.ledger,
          ].slice(0, 60),
          packsToday,
          packsTodayDay: day,
          weeklyPacks,
          weekId: week,
          rankedToday,
          rankedTodayDay: day,
          activeRip: instanceId,
          view: "rip",
          packId,
          cardInstance: instanceId,
          toast: null,
        });
        return instanceId;
      },
      sell: (instanceId) => {
        const owned = get().owned.find((item) => item.instanceId === instanceId);
        if (!owned || owned.status !== "vault") return;
        const day = dayId();
        const sellsToday = (get().sellsTodayDay === day ? get().sellsToday : 0) + 1;
        set({
          balance: money(get().balance + owned.fmv),
          won: money(get().won + owned.fmv),
          sellsToday,
          sellsTodayDay: day,
          owned: get().owned.map((item) => (item.instanceId === instanceId ? { ...item, status: "sold" } : item)),
          ledger: [
            {
              id: uid("MR"),
              label: "Mega Rips sell-back",
              amount: owned.fmv,
              at: Date.now(),
            },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(`Sold back to Mega Rips · +${formatMoney(owned.fmv)}`),
        });
      },
      ship: (instanceId) => {
        const owned = get().owned.find((item) => item.instanceId === instanceId);
        if (!owned || owned.status !== "vault") return;
        if (get().balance < 5) {
          set({ sheet: "funds", toast: pushToast("Mega Rips shipping is $5. Add funds.") });
          return;
        }
        const shipId = `MR-SHIP-${Math.floor(1000 + Math.random() * 9000)}`;
        set({
          balance: money(get().balance - 5),
          owned: get().owned.map((item) =>
            item.instanceId === instanceId ? { ...item, status: "shipping", shipAt: Date.now(), shipId } : item,
          ),
          ledger: [
            { id: uid("MR"), label: "Mega Rips shipping", amount: -5, at: Date.now() },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(`Mega Rips vault is shipping ${shipId}.`),
        });
      },
      expireNow: (instanceId) => {
        set({
          owned: get().owned.map((item) =>
            item.instanceId === instanceId && item.status === "vault" ? { ...item, expiresAt: Date.now() - 1 } : item,
          ),
        });
        get().resolveExpired();
      },
      forge: (instanceIds) => {
        const picked = get().owned.filter((item) => instanceIds.includes(item.instanceId) && item.status === "vault");
        if (picked.length < 2) {
          set({ toast: pushToast("Vault two Mega Rips cards to forge.") });
          return;
        }
        const sum = picked.reduce((s, item) => s + item.fmv, 0);
        const offer = forgeOffer(
          sum,
          picked.map((item) => item.cardId),
        );
        if (!offer) return;
        const now = Date.now();
        const instanceId = uid("CARD");
        const next: OwnedCard = {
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
          cert: uid("MR"),
        };
        const drop = new Set(picked.map((item) => item.instanceId));
        set({
          owned: [next, ...get().owned.filter((item) => !drop.has(item.instanceId))],
          ledger: [
            {
              id: uid("MR"),
              label: "Mega Rips Forge exchange",
              amount: 0,
              at: now,
            },
            ...get().ledger,
          ].slice(0, 60),
          view: "card",
          cardInstance: instanceId,
          toast: pushToast("Mega Rips Forge complete."),
        });
      },
      resolveExpired: () => {
        const now = Date.now();
        const due = get().owned.filter((item) => item.status === "vault" && item.expiresAt <= now);
        if (!due.length) return;
        const sum = money(due.reduce((s, item) => s + item.fmv, 0));
        const ids = new Set(due.map((item) => item.instanceId));
        const day = dayId();
        const sellsToday = (get().sellsTodayDay === day ? get().sellsToday : 0) + due.length;
        set({
          balance: money(get().balance + sum),
          won: money(get().won + sum),
          sellsToday,
          sellsTodayDay: day,
          owned: get().owned.map((item) => (ids.has(item.instanceId) ? { ...item, status: "sold" } : item)),
          ledger: [
            {
              id: uid("MR"),
              label: due.length > 1 ? `Mega Rips auto sell-back · ${due.length}` : "Mega Rips auto sell-back",
              amount: sum,
              at: now,
            },
            ...get().ledger,
          ].slice(0, 60),
          toast: pushToast(`Mega Rips bought this back · +${formatMoney(sum)}`),
        });
      },
      finishHydration: () => {
        const owned = get().owned.filter((item) => CARD_MAP.has(item.cardId));
        const hits = get().hits.filter((hit) => CARD_MAP.has(hit.cardId));
        const stockOk = Object.keys(get().stock).every((id) => CARD_MAP.has(id));
        set({
          hydrated: true,
          owned,
          hits,
          stock: stockOk ? get().stock : initialStock(),
          won: money(Math.max(get().won || 0, winningsFrom(get().ledger))),
        });
        get().resolveExpired();
      },
    }),
    {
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
        style: state.style,
        won: state.won,
        streak: state.streak,
        sellsToday: state.sellsToday,
        sellsTodayDay: state.sellsTodayDay,
        rankedToday: state.rankedToday,
        rankedTodayDay: state.rankedTodayDay,
        claimedChallenges: state.claimedChallenges,
      }),
      onRehydrateStorage: () => (state) => {
        state?.finishHydration();
      },
    },
  ),
);

export function useCard(id: string | null): CardDef | null {
  if (!id) return null;
  return cardById(id);
}

export type { Category, RipStyle };
