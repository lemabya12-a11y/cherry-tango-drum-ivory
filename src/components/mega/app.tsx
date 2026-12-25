import { useEffect, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  Archive,
  ChevronLeft,
  CircleUser,
  Copy,
  LayoutGrid,
  Package,
  Timer,
  Wallet as WalletIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  CATEGORIES,
  SHIP_LABELS,
  STYLES,
  cardById,
  cardsInPack,
  dayId,
  forgeOffer,
  formatMoney,
  formatPct,
  oddsFor,
  PACKS,
  RANK_LABEL,
  packById,
  shipStage,
  stockLeft,
  timeAgo,
  weekId,
  type Category,
  type RipStyle,
} from "@/lib/mega/catalog";
import { useMega, type OwnedCard, type ViewName, CASH_MIN } from "@/lib/mega/store";
import { CardBack, CardFace, Mark, PackPouch, Wordmark, packArt } from "./faces";

function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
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

function GoldButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 font-display text-xl tracking-wide text-bg transition active:scale-95 disabled:opacity-40",
        className,
      )}
    />
  );
}

function GhostButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-elevated px-4 font-display text-lg tracking-wide text-fg transition active:scale-95 disabled:opacity-40",
        className,
      )}
    />
  );
}

function BalancePill() {
  const balance = useMega((s) => s.balance);
  return (
    <button
      type="button"
      onClick={() => useMega.getState().go("wallet")}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-elevated px-3 text-sm text-fg"
    >
      <span className="font-display tracking-widest text-gold">MR</span>
      <span className="tabular-nums">{formatMoney(balance)}</span>
    </button>
  );
}

const NAV: { id: ViewName; label: string; icon: LucideIcon }[] = [
  { id: "shop", label: "Shop", icon: LayoutGrid },
  { id: "packs", label: "Packs", icon: Package },
  { id: "vault", label: "Vault", icon: Archive },
  { id: "wallet", label: "Wallet", icon: WalletIcon },
  { id: "you", label: "You", icon: CircleUser },
];

function navActive(view: ViewName, id: ViewName) {
  if (id === "shop") return view === "shop" || view === "rip";
  if (id === "packs") return view === "packs" || view === "pack";
  if (id === "vault") return view === "vault" || view === "card" || view === "forge";
  return view === id;
}

function Boot() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="flex flex-col items-center gap-4">
        <span className="foil-sheen rounded-2xl">
          <Mark className="size-16" />
        </span>
        <Wordmark />
        <p className="text-sm text-muted">Opening Mega Rips…</p>
      </div>
    </main>
  );
}

function Page({
  section,
  children,
  back,
}: {
  section: string;
  children: ReactNode;
  back?: () => void;
}) {
  return (
    <section className="px-4 py-4 md:px-8 md:py-8">
      <header className="mb-5 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {back ? (
            <button
              type="button"
              onClick={back}
              className="grid size-11 place-items-center rounded-full border border-line text-fg"
              aria-label="Back to Mega Rips"
            >
              <ChevronLeft className="size-5" />
            </button>
          ) : (
            <Mark className="md:hidden" />
          )}
          <div className="min-w-0">
            <Wordmark className="text-xl md:hidden" />
            <p className="hidden font-display text-3xl tracking-wide text-fg md:block">{section}</p>
            <p className="truncate text-sm text-muted md:hidden">{section}</p>
          </div>
        </div>
        <div className="md:hidden">
          <BalancePill />
        </div>
      </header>
      {children}
    </section>
  );
}

function Sheet({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-bg/80 p-3 md:place-items-center" role="dialog" aria-modal aria-label={title}>
      <button type="button" className="absolute inset-0" aria-label="Close Mega Rips sheet" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-line bg-surface p-4 shadow-2xl">
        <div className="mb-4 flex items-center gap-3">
          <Mark className="size-8" />
          <h2 className="font-display text-2xl tracking-wide text-fg">{title}</h2>
        </div>
        {children}
      </div>
    </div>
  );
}

function OddsTable({ packId, style }: { packId: string; style: RipStyle }) {
  const stock = useMega((s) => s.stock);
  const rows = useMemo(() => oddsFor(packId, style, stock), [packId, style, stock]);
  const sum = rows.reduce((s, row) => s + row.pct, 0);
  if (!rows.length) {
    return <p className="text-sm text-muted">This Mega Rips pack is sold out.</p>;
  }
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs tracking-widest text-muted">
        <span>MEGA RIPS ODDS</span>
        <span className="tabular-nums">{formatPct(Math.round(sum * 10) / 10)}</span>
      </div>
      <ul className="flex flex-col gap-2">
        {rows.map((row) => (
          <li key={row.key} className="rounded-xl border border-line bg-bg px-3 py-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-lg tracking-wide text-fg">{row.label}</span>
              <span className="font-display text-lg text-gold tabular-nums">{formatPct(row.pct)}</span>
            </div>
            <p className="text-xs text-muted">
              {row.note} · {formatMoney(row.low)}–{formatMoney(row.high)}
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-elevated">
              <div className="h-full rounded-full bg-gold" style={{ width: `${Math.max(2, row.pct)}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted">Odds move as inventory changes. Commons are the likely Steady pull.</p>
      <RankLadder packId={packId} />
    </div>
  );
}

const RANK_ORDER = ["grey", "silver", "blue", "yellow", "red", "purple", "gold"] as const;

function RankLadder({ packId }: { packId: string }) {
  const cards = cardsInPack(packId);
  return (
    <div className="mt-4">
      <p className="mb-2 text-xs tracking-widest text-muted">RANK · LOW TO HIGH</p>
      <ul className="grid grid-cols-7 gap-1">
        {RANK_ORDER.map((rank) => {
          const group = cards.filter((card) => card.rank === rank);
          const low = group.length ? Math.min(...group.map((card) => card.fmv)) : 0;
          return (
            <li key={rank} className={cn("rounded-lg px-0.5 py-1.5 text-center", `rank-${rank}`)}>
              <p className="font-display text-[10px] leading-none tracking-wide">{RANK_LABEL[rank]}</p>
              <p className="mt-1 text-[10px] tabular-nums">{group.length ? formatMoney(low) : "—"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Shop() {
  const [lane, setLane] = useState<"all" | Category>("all");
  const hits = useMega((s) => s.hits);
  const freeRips = useMega((s) => s.freeRips);
  const excluded = useMega((s) => s.excluded);
  const grail = useMemo(() => [...hits].sort((a, b) => b.fmv - a.fmv)[0], [hits]);
  const packs = lane === "all" ? PACKS : PACKS.filter((pack) => pack.category === lane);

  return (
    <Page section="Shop · chase the grail">
      <p className="mb-4 text-sm text-muted">
        <span className="mr-2 rounded-full border border-line px-2 py-1 text-xs">18+</span>
        Mega Rips by DIVINE. Play responsibly.
      </p>
      {excluded ? (
        <p className="mb-4 rounded-xl border border-danger/40 bg-elevated px-3 py-2 text-sm text-danger">
          Ripping is paused on Mega Rips.
        </p>
      ) : null}
      {grail ? (
        <button
          type="button"
          onClick={() => useMega.getState().go("pack", { packId: grail.packId })}
          className="mb-4 flex w-full items-center gap-3 rounded-2xl border border-gold/40 bg-elevated p-3 text-left"
        >
          <div className="w-16 shrink-0">
            <CardFace card={cardById(grail.cardId)} compact />
          </div>
          <div>
            <p className="text-xs tracking-widest text-gold">MEGA RIPS · GRAIL OF THE DAY</p>
            <p className="font-display text-2xl leading-none text-fg">{cardById(grail.cardId).name}</p>
            <p className="mt-1 text-sm text-muted">
              {grail.user} · {grail.packName} · {formatMoney(grail.fmv)}
            </p>
          </div>
        </button>
      ) : null}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setLane(cat.id)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-4 text-sm",
              lane === cat.id ? "border-gold bg-gold text-bg" : "border-line bg-surface text-fg",
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {packs.map((pack) => (
          <article key={pack.id} className="flex flex-col rounded-2xl border border-line bg-surface p-3">
            <button type="button" onClick={() => useMega.getState().go("pack", { packId: pack.id })} className="text-left">
              <div className="mx-auto w-36">
                <PackPouch pack={pack} />
              </div>
              <h3 className="mt-3 font-display text-2xl leading-none tracking-wide text-fg">{pack.name}</h3>
              <p className="mt-1 text-sm text-muted">
                Floor {formatMoney(pack.floor)} · ceiling {formatMoney(pack.ceiling)}
              </p>
            </button>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="font-display text-3xl text-gold tabular-nums">
                {pack.id === "spark-starter" && freeRips > 0 ? "Free" : formatMoney(pack.price)}
              </p>
              <button
                type="button"
                onClick={() => useMega.getState().go("pack", { packId: pack.id })}
                className="h-11 rounded-full px-3 text-sm text-gold"
              >
                What’s inside
              </button>
            </div>
            {pack.id === "spark-starter" && freeRips > 0 ? (
              <p className="text-xs text-mint">{freeRips} free Mega Rips starter{freeRips > 1 ? "s" : ""}</p>
            ) : null}
          </article>
        ))}
      </div>
    </Page>
  );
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
  return (
    <Page section={pack.name} back={() => useMega.getState().go("packs")}>
      <div className="grid items-start gap-6 md:grid-cols-[240px_1fr]">
        <div className="mx-auto w-48 md:mx-0">
          <PackPouch pack={pack} />
        </div>
        <div>
          <p className="font-display text-5xl text-gold tabular-nums">{free ? "Free" : formatMoney(pack.price)}</p>
          <p className="mt-1 text-sm text-muted">
            Floor {formatMoney(pack.floor)} · ceiling {formatMoney(pack.ceiling)} · {left} cards left
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {STYLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => useMega.getState().setStyle(item.id)}
                className={cn(
                  "rounded-xl border px-3 py-2 text-left",
                  style === item.id ? "border-gold bg-elevated" : "border-line bg-bg",
                )}
              >
                <span className="block font-display text-lg tracking-wide text-fg">{item.label}</span>
                <span className="block text-xs text-muted">{item.hint}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6">
        <OddsTable packId={pack.id} style={style} />
      </div>
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-display text-xl tracking-wide">Recent Mega Rips pulls</h3>
          <button type="button" className="text-sm text-gold" onClick={() => useMega.getState().openSheet("odds")}>
            How odds work
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {recent.length ? (
            recent.map((hit) => (
              <div key={hit.id} className="w-28 shrink-0">
                <CardFace card={cardById(hit.cardId)} compact />
                <p className="mt-1 truncate text-xs text-muted">
                  {formatMoney(hit.fmv)} · {timeAgo(hit.at, now)}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted">No Mega Rips pulls in this pack yet.</p>
          )}
        </div>
      </div>
      <div className="sticky bottom-20 z-10 mt-4 md:bottom-6">
        <GoldButton
          disabled={left === 0}
          onClick={() => {
            if (short) useMega.getState().openSheet("funds");
            else useMega.getState().rip(pack.id);
          }}
        >
          {left === 0 ? "Sold out" : short ? "Add funds" : free ? "Rip free" : `Rip · ${formatMoney(pack.price)}`}
        </GoldButton>
      </div>
    </Page>
  );
}

function tearSound() {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.28);
  gain.gain.setValueAtTime(0.04, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.32);
  window.setTimeout(() => void ctx.close(), 500);
}

function RipScreen() {
  const instanceId = useMega((s) => s.activeRip);
  const owned = useMega((s) => s.owned.find((item) => item.instanceId === instanceId));
  const [phase, setPhase] = useState<"hold" | "tear" | "flip" | "show">("hold");
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => {
    setPhase("hold");
    return clearTimers;
  }, [instanceId]);
  if (!owned) {
    return (
      <Page section="Rip">
        <p className="text-muted">That Mega Rips pull is already in your vault.</p>
        <GhostButton className="mt-4" onClick={() => useMega.getState().go("vault")}>
          Open vault
        </GhostButton>
      </Page>
    );
  }
  const card = cardById(owned.cardId);
  const pack = packById(owned.packId);
  const rank = card.rank;
  const heat = ["grey", "silver", "blue", "yellow", "red", "purple", "gold"].indexOf(rank);
  const start = () => {
    if (phase !== "hold") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      tearSound();
    } catch {
      /* demo audio is optional */
    }
    if (reduce) {
      setPhase("show");
      return;
    }
    setPhase("tear");
    const tearMs = 680 + heat * 40;
    timers.current.push(window.setTimeout(() => setPhase("flip"), tearMs));
    timers.current.push(window.setTimeout(() => setPhase("show"), tearMs + 980));
  };
  const skip = () => {
    clearTimers();
    setPhase("show");
  };
  const tone =
    owned.fmv >= owned.listPrice * 3 ? "text-gold" : owned.fmv >= owned.listPrice ? "text-mint" : "text-muted";
  const revealed = phase === "flip" || phase === "show";
  return (
    <div className={cn("fixed inset-0 z-40 overflow-y-auto reveal-scene", `reveal-${rank}`, phase !== "hold" && "reveal-hot")}>
      {phase !== "hold"
        ? Array.from({ length: 8 + heat * 3 }, (_, i) => (
            <span
              key={i}
              className={cn("rank-spark", `spark-${rank}`)}
              style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 6) * 0.06}s` }}
            />
          ))
        : null}
      {phase === "tear" ? <div className={cn("rip-flash", `flash-${rank}`)} /> : null}
      <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 py-4">
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mark className="size-8" />
            <p className="font-display tracking-widest">
              <span className="text-gold">MEGA</span> RIPS
            </p>
          </div>
          <button type="button" className="h-11 px-3 text-sm text-muted" onClick={skip}>
            Skip
          </button>
        </header>
        <div className="relative grid flex-1 place-items-center">
          {!revealed ? (
            <button type="button" onClick={start} className="w-64" aria-label="Tap to rip Mega Rips pack">
              <div className={cn("relative pouch", phase === "hold" && "pack-float")}>
                <img
                  src={packArt(pack.category)}
                  alt=""
                  className={cn("pack-photo h-full w-full object-contain", phase === "tear" && "anim-tear-left")}
                  style={phase === "tear" ? { clipPath: "inset(0 50% 0 0)" } : undefined}
                />
                {phase === "tear" ? (
                  <>
                    <img
                      src={packArt(pack.category)}
                      alt=""
                      className="pack-photo anim-tear-right absolute inset-0 h-full w-full object-contain"
                      style={{ clipPath: "inset(0 0 0 50%)" }}
                    />
                    <span className={cn("rank-seam", `spark-${rank}`)} />
                  </>
                ) : (
                  <div className="foil-sheen pointer-events-none absolute inset-0 mix-blend-screen" />
                )}
              </div>
              <p className="mt-4 text-center text-sm text-muted">Tap the Mega Rips pack to tear it</p>
            </button>
          ) : (
            <div className="flip-scene">
              <div className={cn("flip-card", `glow-${rank}`, phase === "flip" ? "is-back" : "is-face")}>
                <div className="face">
                  <CardFace card={card} />
                </div>
                <div className="back">
                  <CardBack />
                </div>
              </div>
            </div>
          )}
        </div>
        {phase === "show" ? (
          <div className="anim-rise mt-4 pb-6">
            <p className="text-center text-xs tracking-widest text-muted">
              {RANK_LABEL[card.rank]} · PULLED ON MEGA RIPS
            </p>
            <p className="text-center font-display text-4xl text-gold tabular-nums">{formatMoney(owned.fmv)}</p>
            <p className={cn("text-center text-sm", tone)}>
              {owned.fmv < owned.listPrice
                ? `Below pack price · pack ${formatMoney(owned.listPrice)} · card ${formatMoney(owned.fmv)}`
                : `Pack was ${formatMoney(owned.listPrice)} · this card is ${formatMoney(owned.fmv)}`}
            </p>
            <p className="mt-1 text-center text-xs text-muted">
              {card.name} · {owned.cert}
            </p>
            {owned.status === "vault" ? (
              <div className="mt-4 grid gap-2">
                <GoldButton onClick={() => useMega.getState().sell(owned.instanceId)}>Sell now</GoldButton>
                <GhostButton onClick={() => useMega.getState().go("vault")}>Vault 7 days</GhostButton>
                <GhostButton onClick={() => useMega.getState().ship(owned.instanceId)}>Ship $5</GhostButton>
              </div>
            ) : (
              <div className="mt-4 grid gap-2">
                <p className="text-center text-sm text-mint">
                  {owned.status === "sold" ? "Sold to Mega Rips" : `Mega Rips vault → you · ${owned.shipId}`}
                </p>
                <GoldButton onClick={() => useMega.getState().go("shop")}>Back to Mega Rips shop</GoldButton>
                <GhostButton onClick={() => useMega.getState().go("pack", { packId: owned.packId })}>
                  Rip another
                </GhostButton>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Packs() {
  const [lane, setLane] = useState<"all" | Category>("all");
  const freeRips = useMega((s) => s.freeRips);
  const packs = lane === "all" ? PACKS : PACKS.filter((pack) => pack.category === lane);
  return (
    <Page section="Packs">
      <p className="mb-4 text-sm text-muted">Every Mega Rips pack. Open one to see the odds, then rip it.</p>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setLane(cat.id)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-4 text-sm",
              lane === cat.id ? "border-gold bg-gold text-bg" : "border-line bg-surface text-fg",
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {packs.map((pack) => (
          <article key={pack.id} className="flex flex-col rounded-2xl border border-line bg-surface p-3">
            <button type="button" onClick={() => useMega.getState().go("pack", { packId: pack.id })} className="text-left">
              <div className="mx-auto w-36">
                <PackPouch pack={pack} />
              </div>
              <h3 className="mt-3 font-display text-2xl leading-none tracking-wide text-fg">{pack.name}</h3>
              <p className="mt-1 text-sm text-muted">
                Floor {formatMoney(pack.floor)} · ceiling {formatMoney(pack.ceiling)}
              </p>
            </button>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="font-display text-3xl text-gold tabular-nums">
                {pack.id === "spark-starter" && freeRips > 0 ? "Free" : formatMoney(pack.price)}
              </p>
              <button
                type="button"
                onClick={() => useMega.getState().go("pack", { packId: pack.id })}
                className="h-11 rounded-full px-3 text-sm text-gold"
              >
                Open pack
              </button>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}

function countdown(expires: number, now: number) {
  const ms = Math.max(0, expires - now);
  const totalH = Math.floor(ms / 3600000);
  const d = Math.floor(totalH / 24);
  const h = totalH % 24;
  const m = Math.floor((ms % 3600000) / 60000);
  if (d > 0) return `${d}d ${h}h`;
  return `${h}h ${m}m`;
}

function Vault() {
  const owned = useMega((s) => s.owned);
  const now = useNow();
  const [filter, setFilter] = useState<"all" | OwnedCard["status"]>("all");
  const rows = owned.filter((item) => filter === "all" || item.status === filter);
  return (
    <Page
      section="Vault"
      back={undefined}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto">
          {(["all", "vault", "shipping", "sold"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "h-11 shrink-0 rounded-full border px-4 text-sm capitalize",
                filter === key ? "border-gold bg-gold text-bg" : "border-line text-fg",
              )}
            >
              {key === "vault" ? "Vaulted" : key}
            </button>
          ))}
        </div>
        <button type="button" className="h-11 shrink-0 text-sm text-gold" onClick={() => useMega.getState().go("forge")}>
          Forge
        </button>
      </div>
      {rows.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-16 text-center">
          <Mark />
          <p>Your Mega Rips vault is empty.</p>
          <GhostButton className="max-w-xs" onClick={() => useMega.getState().go("shop")}>
            Browse packs
          </GhostButton>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {rows.map((item) => {
            const card = cardById(item.cardId);
            const stage = item.shipAt ? shipStage(item.shipAt, now) : 0;
            return (
              <button
                key={item.instanceId}
                type="button"
                onClick={() => useMega.getState().go("card", { cardInstance: item.instanceId })}
                className="rounded-2xl border border-line bg-surface p-2 text-left"
              >
                <CardFace card={card} compact />
                <p className="mt-2 font-display text-lg leading-none text-gold tabular-nums">{formatMoney(item.fmv)}</p>
                <p className="text-xs text-muted">
                  {item.status === "vault"
                    ? countdown(item.expiresAt, now)
                    : item.status === "shipping"
                      ? `${SHIP_LABELS[stage]}${item.shipId ? ` · ${item.shipId}` : ""}`
                      : "Sold to Mega Rips"}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </Page>
  );
}

function CardDetail() {
  const id = useMega((s) => s.cardInstance);
  const owned = useMega((s) => s.owned.find((item) => item.instanceId === id));
  const now = useNow();
  if (!owned) {
    return (
      <Page section="Vault" back={() => useMega.getState().go("vault")}>
        <p className="text-muted">That Mega Rips card is gone.</p>
      </Page>
    );
  }
  const card = cardById(owned.cardId);
  const stage = owned.shipAt ? shipStage(owned.shipAt, now) : 0;
  return (
    <Page section={card.name} back={() => useMega.getState().go("vault")}>
      <div className="mx-auto w-full max-w-sm">
        <CardFace card={card} />
        <p className="mt-3 text-xs tracking-widest text-muted">
          {RANK_LABEL[card.rank]} · PULLED ON MEGA RIPS · {owned.cert}
        </p>
        <p className="font-display text-4xl text-gold tabular-nums">{formatMoney(owned.fmv)}</p>
        <p className="text-sm text-muted">{card.lore}</p>
        {owned.status === "vault" ? (
          <div className="mt-4 grid gap-2">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Timer className="size-4 text-gold" /> Vault timer {countdown(owned.expiresAt, now)}
            </p>
            <GoldButton onClick={() => useMega.getState().sell(owned.instanceId)}>Sell now</GoldButton>
            <GhostButton onClick={() => useMega.getState().ship(owned.instanceId)}>Ship $5</GhostButton>
            <button
              type="button"
              className="h-11 text-sm text-muted"
              onClick={() => useMega.getState().expireNow(owned.instanceId)}
            >
              Demo: run the 7-day Mega Rips buyback
            </button>
          </div>
        ) : (
          <p className="mt-4 text-sm text-mint">
            {owned.status === "sold"
              ? `Sold to Mega Rips · ${formatMoney(owned.fmv)}`
              : `Mega Rips vault → you · ${SHIP_LABELS[stage]} · ${owned.shipId}`}
          </p>
        )}
      </div>
    </Page>
  );
}

function Forge() {
  const owned = useMega((s) => s.owned.filter((item) => item.status === "vault"));
  const [picked, setPicked] = useState<string[]>([]);
  const selected = owned.filter((item) => picked.includes(item.instanceId));
  const sum = selected.reduce((s, item) => s + item.fmv, 0);
  const offer = selected.length >= 2 ? forgeOffer(sum, selected.map((item) => item.cardId)) : null;
  const ratio = offer && sum > 0 ? offer.fmv / sum : 1;
  const tone = ratio < 0.9 ? "A step down" : ratio <= 1.02 ? "About even" : "Slightly better";
  return (
    <Page section="Mega Rips Forge" back={() => useMega.getState().go("vault")}>
      <p className="mb-4 text-sm text-muted">
        Exchange two or more vaulted cards for one card near their combined value. Exchange, not a sale.
      </p>
      {owned.length < 2 ? (
        <div className="grid place-items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-12 text-center">
          <Mark />
          <p>Vault two Mega Rips cards to forge.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {owned.map((item) => {
              const on = picked.includes(item.instanceId);
              return (
                <button
                  key={item.instanceId}
                  type="button"
                  onClick={() =>
                    setPicked((curr) =>
                      curr.includes(item.instanceId) ? curr.filter((id) => id !== item.instanceId) : [...curr, item.instanceId],
                    )
                  }
                  className={cn("rounded-2xl border p-2 text-left", on ? "border-gold" : "border-line")}
                >
                  <CardFace card={cardById(item.cardId)} compact />
                  <p className="mt-1 text-sm text-gold tabular-nums">{formatMoney(item.fmv)}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm text-muted">Combined FMV {formatMoney(sum)}</p>
            {offer ? (
              <div className="mt-3 grid items-center gap-3 sm:grid-cols-[140px_1fr]">
                <CardFace card={offer} compact />
                <div>
                  <p className="font-display text-2xl">{offer.name}</p>
                  <p className="text-gold tabular-nums">{formatMoney(offer.fmv)}</p>
                  <p className="text-sm text-muted">{tone}. Mega Rips keeps a small spread.</p>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted">Pick at least two cards.</p>
            )}
            <GoldButton className="mt-4" disabled={!offer} onClick={() => useMega.getState().forge(picked)}>
              Exchange on Mega Rips
            </GoldButton>
          </div>
        </>
      )}
    </Page>
  );
}

function Wallet() {
  const balance = useMega((s) => s.balance);
  const ledger = useMega((s) => s.ledger);
  const won = useMega((s) => s.won);
  const locked = won < CASH_MIN;
  return (
    <Page section="Mega Rips balance">
      <div className="rounded-2xl border border-gold/40 bg-elevated p-4">
        <p className="text-xs tracking-widest text-muted">MEGA RIPS BALANCE</p>
        <p className="font-display text-5xl text-gold tabular-nums">{formatMoney(balance)}</p>
        <p className="text-sm text-muted">
          {locked
            ? `Winnings ${formatMoney(won)}. Win ${formatMoney(CASH_MIN)} from sell-backs to cash out.`
            : `Winnings ${formatMoney(won)}. Cash out starts at ${formatMoney(CASH_MIN)}.`}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <GoldButton onClick={() => useMega.getState().openSheet("funds")}>Add funds</GoldButton>
          <GhostButton onClick={() => useMega.getState().openSheet("cash")}>Cash out</GhostButton>
        </div>
      </div>
      <h3 className="mt-6 font-display text-xl tracking-wide">Ledger</h3>
      <ul className="mt-2 flex flex-col">
        {ledger.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3 border-b border-line py-3">
            <div>
              <p className="text-sm">{row.label}</p>
              {row.status ? <p className="text-xs text-gold">{row.status === "paid" ? "Paid" : "Processing"}</p> : null}
            </div>
            <p className={cn("font-display text-xl tabular-nums", row.amount < 0 ? "text-muted" : "text-mint")}>
              {row.amount > 0 ? "+" : ""}
              {formatMoney(row.amount)}
            </p>
          </li>
        ))}
      </ul>
    </Page>
  );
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
  const streak = useMega((s) => s.streak);
  const sellsToday = useMega((s) => s.sellsToday);
  const sellsTodayDay = useMega((s) => s.sellsTodayDay);
  const rankedToday = useMega((s) => s.rankedToday);
  const rankedTodayDay = useMega((s) => s.rankedTodayDay);
  const claimedChallenges = useMega((s) => s.claimedChallenges);
  const [code, setCode] = useState("");
  const today = dayId();
  const weekNow = weekId();
  const rippedToday = packsTodayDay === today ? packsToday : 0;
  const soldToday = sellsTodayDay === today ? sellsToday : 0;
  const hotToday = rankedTodayDay === today && rankedToday;
  const weekPacks = week === weekNow ? weekly : 0;
  const already = claimed === today;
  const shownStreak = already ? Math.max(1, streak) : streak;
  const challenges = [
    { id: "rip1", label: "Rip 1 pack", hint: "Any Mega Rips pack today", current: rippedToday, target: 1, reward: "$1" },
    { id: "rip3", label: "Rip 3 packs", hint: "Three rips in one day", current: rippedToday, target: 3, reward: "$2.50" },
    { id: "sell1", label: "Sell a card back", hint: "Cash one pull into the balance", current: soldToday, target: 1, reward: "$1" },
    { id: "color", label: "Pull Blue or higher", hint: "Blue, Yellow, Red, Purple, or Gold", current: hotToday ? 1 : 0, target: 1, reward: "$2" },
    { id: "week7", label: "Seven rips this week", hint: "Resets when you claim", current: Math.min(7, weekPacks), target: 7, reward: "Free rip" },
  ];
  return (
    <Page section="Mega Rips collector">
      <section className="rounded-2xl border border-gold/40 bg-elevated p-4">
        <p className="text-xs tracking-widest text-gold">REWARDS</p>
        <h2 className="font-display text-3xl tracking-wide">Come back daily</h2>
        <p className="text-sm text-muted">Check in once a day. Challenges reset at midnight. The weekly board resets when you claim it.</p>
        <div className="mt-4 grid grid-cols-7 gap-1">
          {[1, 1.5, 2, 2.5, 3, 4, 5].map((pay, index) => {
            const day = index + 1;
            const done = shownStreak >= day && already;
            const next = !already && shownStreak + 1 === day;
            return (
              <div
                key={day}
                className={cn(
                  "rounded-lg border px-1 py-2 text-center",
                  done ? "border-gold bg-gold text-bg" : next ? "border-gold text-gold" : "border-line text-muted",
                )}
              >
                <p className="font-display text-sm leading-none">{day}</p>
                <p className="mt-1 text-[10px] tabular-nums">${pay}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted">Day 7 also adds a free rip. Miss a day and the streak starts over.</p>
        <GoldButton className="mt-3" disabled={already} onClick={() => useMega.getState().claimDaily()}>
          {already ? `Day ${shownStreak} claimed` : `Claim day ${Math.min(7, shownStreak + 1)}`}
        </GoldButton>
        <ul className="mt-5 flex flex-col gap-3">
          {challenges.map((item) => {
            const key = item.id === "week7" ? `${weekNow}:${item.id}` : `${today}:${item.id}`;
            const done = claimedChallenges.includes(key);
            const ready = item.current >= item.target;
            return (
              <li key={item.id} className="rounded-xl border border-line bg-bg px-3 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl leading-none">{item.label}</p>
                    <p className="mt-1 text-xs text-muted">{item.hint}</p>
                  </div>
                  <p className="font-display text-lg text-gold">{item.reward}</p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-elevated">
                  <div
                    className="h-full bg-gold"
                    style={{ width: `${Math.min(100, (item.current / item.target) * 100)}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-muted tabular-nums">
                    {Math.min(item.current, item.target)}/{item.target}
                  </p>
                  <button
                    type="button"
                    disabled={!ready || done}
                    onClick={() => useMega.getState().claimChallenge(item.id)}
                    className="h-9 rounded-full bg-gold px-3 text-sm text-bg disabled:opacity-40"
                  >
                    {done ? "Claimed" : ready ? "Claim" : "In progress"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <label className="mt-4 block text-sm text-muted">
        Display name
        <input
          value={name}
          onChange={(event) => useMega.getState().setName(event.target.value)}
          className="mt-1 h-12 w-full rounded-xl border border-line bg-elevated px-3 text-fg"
        />
      </label>
      <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
        <p className="text-xs tracking-widest text-muted">YOUR MEGA RIPS CODE</p>
        <p className="font-display text-3xl tracking-widest text-gold">MEGA-RIPS</p>
        <p className="text-sm text-muted">Rip with me on Mega Rips.</p>
        <button
          type="button"
          className="mt-2 inline-flex h-11 items-center gap-2 text-sm text-gold"
          onClick={() => {
            void navigator.clipboard?.writeText("MEGA-RIPS");
            useMega.setState({ toast: { id: "copy", text: "Mega Rips code copied." } });
          }}
        >
          <Copy className="size-4" /> Copy code
        </button>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            useMega.getState().redeem(code);
          }}
        >
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Friend's Mega Rips code"
            className="h-12 flex-1 rounded-xl border border-line bg-bg px-3 text-fg"
          />
          <button type="submit" className="h-12 rounded-xl bg-elevated px-4 text-sm text-fg">
            Redeem
          </button>
        </form>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3">
        <span>Mega Rips alerts</span>
        <button
          type="button"
          role="switch"
          aria-checked={notify}
          onClick={() => useMega.getState().setNotify(!notify)}
          className={cn("h-8 w-14 rounded-full p-1", notify ? "bg-gold" : "bg-line")}
        >
          <span className={cn("block size-6 rounded-full bg-bg transition", notify && "translate-x-6")} />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3">
        <div>
          <p>Pause ripping</p>
          <p className="text-xs text-muted">Self-exclusion for this session</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={excluded}
          onClick={() => useMega.getState().setExcluded(!excluded)}
          className={cn("h-8 w-14 rounded-full p-1", excluded ? "bg-danger" : "bg-line")}
        >
          <span className={cn("block size-6 rounded-full bg-bg transition", excluded && "translate-x-6")} />
        </button>
      </div>
      <button type="button" className="mt-6 h-11 text-sm text-muted" onClick={() => useMega.getState().resetDemo()}>
        Reset Mega Rips demo
      </button>
    </Page>
  );
}

function FundsSheet() {
  const [custom, setCustom] = useState("20");
  const add = (amount: number) => useMega.getState().deposit(amount);
  return (
    <Sheet title="Add to Mega Rips" onClose={() => useMega.getState().closeSheet()}>
      <div className="grid grid-cols-2 gap-2">
        {[10, 25, 50, 100].map((amount) => (
          <GhostButton key={amount} onClick={() => add(amount)}>
            {formatMoney(amount)}
          </GhostButton>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          add(Number(custom));
        }}
      >
        <input
          inputMode="decimal"
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
          className="h-12 flex-1 rounded-xl border border-line bg-bg px-3"
          aria-label="Custom Mega Rips deposit"
        />
        <button type="submit" className="h-12 rounded-xl bg-gold px-4 text-bg">
          Add
        </button>
      </form>
      <p className="mt-3 text-xs text-muted">Demo only. Card, Apple Pay, PayPal, and Venmo are shown, not charged.</p>
    </Sheet>
  );
}

function CashSheet() {
  const balance = useMega((s) => s.balance);
  const won = useMega((s) => s.won);
  const locked = won < CASH_MIN;
  const [amount, setAmount] = useState(String(CASH_MIN));
  const [method, setMethod] = useState("PayPal");
  const [instant, setInstant] = useState(false);
  const fee = instant ? 1 : 0;
  return (
    <Sheet title="Cash out Mega Rips" onClose={() => useMega.getState().closeSheet()}>
      <p className="mb-2 text-sm text-muted">
        {locked
          ? `Win ${formatMoney(CASH_MIN)} from sell-backs to cash out. You're at ${formatMoney(won)}.`
          : `Available ${formatMoney(balance)}. Minimum ${formatMoney(CASH_MIN)}.`}
      </p>
      <input
        inputMode="decimal"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        className="h-12 w-full rounded-xl border border-line bg-bg px-3"
        aria-label="Mega Rips cash out amount"
      />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Bank", "PayPal", "Venmo"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMethod(item)}
            className={cn(
              "h-11 rounded-xl border text-sm",
              method === item ? "border-gold text-gold" : "border-line text-fg",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setInstant(false)}
          className={cn("rounded-xl border p-3 text-left text-sm", !instant ? "border-gold" : "border-line")}
        >
          Standard
          <span className="block text-xs text-muted">Free · 1–3 days</span>
        </button>
        <button
          type="button"
          onClick={() => setInstant(true)}
          className={cn("rounded-xl border p-3 text-left text-sm", instant ? "border-gold" : "border-line")}
        >
          Instant
          <span className="block text-xs text-muted">$1 fee</span>
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        Mega Rips sends {formatMoney(Number(amount) || 0)}
        {fee ? ` plus a ${formatMoney(fee)} instant fee` : ""}.
      </p>
      <GoldButton
        className="mt-3"
        disabled={locked}
        onClick={() => useMega.getState().withdraw(Number(amount), method, instant)}
      >
        Confirm payout
      </GoldButton>
    </Sheet>
  );
}

function AgeGate() {
  const blocked = useMega((s) => s.blocked);
  const [date, setDate] = useState("2000-01-01");
  if (blocked) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-bg px-6 text-center">
        <div>
          <Mark className="mx-auto size-16" />
          <h1 className="mt-4 font-display text-4xl">Mega Rips is 18+</h1>
          <p className="mt-2 text-muted">This date is under 18. The demo stops here.</p>
          <GhostButton className="mt-6" onClick={() => useMega.getState().clearBorn()}>
            Enter a different date
          </GhostButton>
        </div>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-bg px-6">
      <form
        className="w-full max-w-sm text-center"
        onSubmit={(event) => {
          event.preventDefault();
          useMega.getState().setBorn(date);
        }}
      >
        <Mark className="mx-auto size-16" />
        <h1 className="mt-4 font-display text-4xl">Mega Rips is 18+</h1>
        <p className="mt-2 text-sm text-muted">Demo gate. Enter a date of birth to open the shop.</p>
        <input
          type="date"
          required
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="mt-4 h-12 w-full rounded-xl border border-line bg-elevated px-3"
        />
        <GoldButton className="mt-4" type="submit">
          Continue
        </GoldButton>
      </form>
    </div>
  );
}

function Intro() {
  const [step, setStep] = useState(0);
  const steps = [
    { title: "See the odds", body: "Every Mega Rips pack shows tier odds and value ranges before you pay." },
    { title: "Rip", body: "The card is chosen when you pay. The tear is just the show." },
    { title: "Sell, vault, or ship", body: "Sell back at the locked value, hold seven days, or ship for $5." },
  ];
  const current = steps[step]!;
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-bg/80 p-4 md:place-items-center">
      <div className="w-full max-w-md rounded-2xl border border-gold/40 bg-surface p-5">
        <Mark />
        <p className="mt-3 font-display text-sm tracking-widest text-gold">MEGA RIPS</p>
        <h2 className="font-display text-4xl">{current.title}</h2>
        <p className="mt-2 text-muted">{current.body}</p>
        <p className="mt-4 text-xs text-muted">
          {step + 1} / {steps.length}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <GhostButton onClick={() => useMega.getState().setSeenIntro()}>Skip</GhostButton>
          <GoldButton
            onClick={() => {
              if (step === steps.length - 1) useMega.getState().setSeenIntro();
              else setStep((n) => n + 1);
            }}
          >
            {step === steps.length - 1 ? "Enter" : "Next"}
          </GoldButton>
        </div>
      </div>
    </div>
  );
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
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => useMega.getState().dismissToast(), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  return (
    <div className="min-h-dvh">
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-bg/80 px-4 py-6 md:flex">
          <Mark className="size-12" />
          <Wordmark className="mt-3" />
          <p className="mt-6 text-xs tracking-widest text-muted">MEGA RIPS BALANCE</p>
          <button type="button" onClick={() => useMega.getState().go("wallet")} className="text-left">
            <p className="font-display text-4xl text-gold tabular-nums">{formatMoney(balance)}</p>
          </button>
          <nav className="mt-6 flex flex-col gap-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              const on = navActive(view, item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => useMega.getState().go(item.id)}
                  className={cn(
                    "flex h-12 items-center gap-3 rounded-xl px-3 text-left",
                    on ? "bg-elevated text-gold" : "text-fg",
                  )}
                >
                  <Icon className="size-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
          <p className="mt-auto text-xs text-muted">
            18+ · Mega Rips by DIVINE. Play responsibly.
            {excluded ? " Ripping is paused." : ""}
          </p>
        </aside>
        <div className="min-w-0 flex-1 pb-24 md:pb-0">
          {view === "shop" ? <Shop /> : null}
          {view === "pack" ? <PackDetail /> : null}
          {view === "packs" ? <Packs /> : null}
          {view === "vault" ? <Vault /> : null}
          {view === "card" ? <CardDetail /> : null}
          {view === "wallet" ? <Wallet /> : null}
          {view === "you" ? <YouScreen /> : null}
          {view === "forge" ? <Forge /> : null}
        </div>
      </div>
      {view === "rip" ? <RipScreen /> : null}
      {view !== "rip" ? (
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-surface md:hidden">
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {NAV.map((item) => {
              const Icon = item.icon;
              const on = navActive(view, item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => useMega.getState().go(item.id)}
                    className={cn(
                      "flex h-16 w-full flex-col items-center justify-center gap-1 text-xs",
                      on ? "text-gold" : "text-muted",
                    )}
                  >
                    <Icon className="size-5" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
      {toast ? (
        <div
          role="status"
          className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm rounded-full border border-gold bg-elevated px-4 py-3 text-center text-sm md:bottom-6"
        >
          {toast.text}
        </div>
      ) : null}
      {!born || blocked ? <AgeGate /> : null}
      {born && !blocked && !seenIntro ? <Intro /> : null}
      {sheet === "funds" ? <FundsSheet /> : null}
      {sheet === "cash" ? <CashSheet /> : null}
      {sheet === "odds" ? (
        <Sheet title="Mega Rips odds" onClose={() => useMega.getState().closeSheet()}>
          <p className="text-sm text-muted">
            Mega Rips assigns the card when you pay. The animation does not change it. Tier odds are the share of
            remaining stock, reweighted by Steady, High, or Max. Fifty-fifty ignores tiers and flips a coin between a
            card under the pack price and a strong hit. Most Steady rips land on commons.
          </p>
          <GoldButton className="mt-4" onClick={() => useMega.getState().closeSheet()}>
            Got it
          </GoldButton>
        </Sheet>
      ) : null}
      {sheet === "lock" ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-bg px-6 text-center">
          <div className="max-w-sm">
            <Mark className="mx-auto size-16" />
            <h2 className="mt-4 font-display text-4xl">Ripping is paused on Mega Rips</h2>
            <p className="mt-2 text-sm text-muted">Self-exclusion holds for this session. You can still browse.</p>
            <GhostButton className="mt-6" onClick={() => useMega.getState().closeSheet()}>
              Back to shop
            </GhostButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function MegaApp() {
  const ready = useReady();
  if (!ready) return <Boot />;
  return <Shell />;
}
