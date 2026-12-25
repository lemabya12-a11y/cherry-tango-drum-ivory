import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gradeLabel, RANK_LABEL, type CardDef, type Category, type PackDef } from "@/lib/mega/catalog";

const PACK_ART: Record<Category, string> = {
  spark: "/art/pack-spark.jpg",
  court: "/art/pack-court.jpg",
  gridiron: "/art/pack-grid.jpg",
  pitch: "/art/pack-pitch.jpg",
};

const ART_COUNT = 20;

const ART_PREFIX: Record<Category, string> = {
  spark: "creature",
  court: "hoops",
  gridiron: "grid",
  pitch: "pitch",
};

export function cardArt(card: CardDef) {
  const n = String((card.motif % ART_COUNT) + 1).padStart(2, "0");
  return `/art/${ART_PREFIX[card.category]}-${n}.jpg`;
}

export function packArt(category: Category) {
  return PACK_ART[category];
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9 shrink-0", className)} aria-hidden>
      <rect x="6" y="8" width="24" height="32" rx="4" className="fill-elevated stroke-gold" strokeWidth="1.6" />
      <rect x="16" y="6" width="26" height="34" rx="4" className="fill-surface stroke-gold" strokeWidth="1.6" />
      <path d="M22 30.5V16.5h3.2l4.3 8.2 4.3-8.2H37v14h-2.8v-8.4l-3.7 7h-1.6l-3.7-7v8.4H22z" className="fill-gold" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("block font-display text-2xl leading-none tracking-widest", className)}>
      <span className="text-gold">MEGA</span> <span className="text-fg">RIPS</span>
      <span className="mt-1 block h-px w-full bg-gold" />
    </span>
  );
}

function CreatureCard({ card, compact }: { card: CardDef; compact: boolean }) {
  const holo = card.rank === "gold" || card.rank === "purple";
  return (
    <article className="tcg-sheet flex h-full flex-col overflow-hidden rounded-md">
      <header className="flex items-center justify-between px-2 py-1">
        <h3 className={cn("truncate font-display tracking-wide", compact ? "text-xs" : "text-sm")}>{card.name}</h3>
        <p className="shrink-0 font-display text-sm">HP {card.hp}</p>
      </header>
      <div className="relative mx-1.5 min-h-0 flex-1 overflow-hidden rounded-sm border border-black/25">
        <img
          src={cardArt(card)}
          alt=""
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/art/card-spark.jpg";
          }}
        />
        {holo ? <div className="foil-sheen pointer-events-none absolute inset-0 mix-blend-screen" /> : null}
        <span className="absolute bottom-1 left-1 rounded bg-bg/80 px-1 text-[10px] tracking-widest text-fg">
          {card.element}
        </span>
      </div>
      <div className="px-2 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className={cn("truncate font-display", compact ? "text-xs" : "text-sm")}>{card.attack}</p>
          <p className="font-display text-lg leading-none">{card.stat}</p>
        </div>
        <p className="truncate text-[10px] opacity-80">{card.lore}</p>
      </div>
      <footer className="flex items-center justify-between border-t border-black/15 px-2 py-1 text-[10px] tracking-widest">
        <span>No. {card.number}</span>
        <span>MEGA RIPS</span>
        <span className="truncate">{card.setName}</span>
      </footer>
    </article>
  );
}

function SportsCard({ card, compact }: { card: CardDef; compact: boolean }) {
  const holo = card.rank === "gold" || card.rank === "purple";
  return (
    <div className="flex h-full flex-col overflow-hidden bg-bg">
      <div className="relative min-h-0 flex-[7]">
        <img
          src={cardArt(card)}
          alt=""
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.onerror = null;
            const fallback =
              card.category === "court"
                ? "/art/card-court.jpg"
                : card.category === "gridiron"
                  ? "/art/card-grid.jpg"
                  : "/art/card-pitch.jpg";
            event.currentTarget.src = fallback;
          }}
        />
        {holo ? <div className="foil-sheen pointer-events-none absolute inset-0 mix-blend-screen" /> : null}
        <p className="absolute top-1 left-1 rounded bg-bg/75 px-1 text-[10px] tracking-widest text-fg">
          {card.year} {card.setName}
        </p>
      </div>
      <div className="sports-plate flex-[3] px-2 py-1.5">
        <h3 className={cn("truncate font-display leading-none text-fg", compact ? "text-sm" : "text-lg")}>{card.name}</h3>
        <p className="truncate text-xs text-muted">{card.team}</p>
        <div className="mt-1 flex items-center justify-between text-xs">
          <span className="text-fg">
            {card.position} · #{card.number}
          </span>
          <span className="font-display text-gold">{card.stat}</span>
        </div>
        <p className="mt-0.5 text-[10px] tracking-widest text-muted">MEGA RIPS · {gradeLabel(card)}</p>
      </div>
    </div>
  );
}

function Ranked({ card, children }: { card: CardDef; children: ReactNode }) {
  return (
    <div className={cn("flex h-full flex-col p-1", `rank-${card.rank}`)}>
      <p className="rank-name">{RANK_LABEL[card.rank]}</p>
      <div className="min-h-0 flex-1 overflow-hidden rounded-md">{children}</div>
    </div>
  );
}

export function CardFace({ card, compact = false }: { card: CardDef; compact?: boolean }) {
  const slab = card.finish !== "raw";
  const inner = card.category === "spark" ? <CreatureCard card={card} compact={compact} /> : <SportsCard card={card} compact={compact} />;
  const framed = <Ranked card={card}>{inner}</Ranked>;
  if (!slab) return <div className="card-face">{framed}</div>;
  return (
    <div className="slab-case card-face">
      <p className="slab-grade">{gradeLabel(card)}</p>
      <div className="min-h-0 flex-1">{framed}</div>
    </div>
  );
}

export function CardBack() {
  return (
    <div className="card-face card-back grid place-items-center overflow-hidden rounded-xl">
      <div className="flex flex-col items-center gap-2">
        <Mark className="size-16" />
        <p className="font-display text-2xl tracking-widest text-gold">MEGA RIPS</p>
      </div>
    </div>
  );
}

export function PackPouch({ pack, className }: { pack: PackDef; className?: string }) {
  return (
    <div className={cn("pouch relative", className)}>
      <img
        src={packArt(pack.category)}
        alt={`${pack.name} sealed Mega Rips pack`}
        className="h-full w-full object-contain drop-shadow-2xl"
      />
      <div className="foil-sheen pointer-events-none absolute inset-0 mix-blend-screen opacity-70" />
    </div>
  );
}
