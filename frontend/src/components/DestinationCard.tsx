import { Link } from "@tanstack/react-router";
import { Star, Heart } from "lucide-react";
import { useState } from "react";
import type { Gem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui";

/* ---------------------------------------------------------------------------
   DestinationCard
   aspect-4/3 image, glass category chip top-left, save heart top-right,
   serif title, star+rating+review row, hover lift per spec section 6.
   --------------------------------------------------------------------------- */

export function DestinationCard({ gem, className }: { gem: Gem; className?: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <Link
      to="/destinations/$slug"
      params={{ slug: gem.slug }}
      className={cn("group block", className)}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
        <img
          src={gem.heroImageUrl}
          alt={gem.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <Badge variant="glass" className="absolute left-3 top-3">
          {gem.category.name}
        </Badge>
        <button
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            setSaved((s) => !s);
          }}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              saved ? "fill-brand-gold text-brand-gold" : "text-ink",
            )}
          />
        </button>
      </div>

      <div className="mt-3 transition-transform duration-700 ease-out group-hover:-translate-y-1">
        <h3 className="font-serif text-xl leading-tight text-ink">{gem.name}</h3>
        <p className="mt-1 text-xs text-stone-500">
          {gem.county.name} · <span className="text-brand-earth">{capitalize(gem.difficulty)}</span>
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-sm">
          <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
          <span className="font-medium text-ink">{gem.rating.toFixed(1)}</span>
          <span className="text-stone-400">({gem.reviewCount})</span>
        </div>
      </div>
    </Link>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------------------------------------------------------------------------
   CategoryChips — rounded-full pills, bone-alt idle -> brand-green selected
   --------------------------------------------------------------------------- */

export function CategoryChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
        selected ? "bg-brand-green text-white" : "bg-bone-alt text-ink hover:bg-stone-200/70",
      )}
    >
      {label}
    </button>
  );
}
