import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, Star } from "lucide-react";
import * as Icons from "lucide-react";
import { Button, Input, Badge } from "@/components/ui";
import { DestinationCard, CategoryChip } from "@/components/DestinationCard";
import { CATEGORIES, GEMS } from "@/lib/mock-data";

const POPULAR_CATEGORY_SLUGS = ["waterfalls", "hiking", "caves", "cultural-sites"];

export function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const featured = GEMS[0];
  const secondary = GEMS[1];
  const newest = [...GEMS].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, 3);
  const trending = [...GEMS].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 3);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate({ to: "/explore", search: { q: query } as never });
  }

  return (
    <div>
      {/* ---------------------------- Hero ---------------------------- */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="micro-label text-brand-earth">47 counties · one field guide</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl italic leading-tight text-ink md:text-6xl lg:text-7xl">
          Kenya is more than the places everyone already knows.
        </h1>
        <p className="mt-5 max-w-xl text-base text-stone-600">
          Pori is a community-written field guide to the waterfalls, escarpments, caves, and
          forests that don't make the postcards — found and documented by the people who went
          looking.
        </p>

        <form onSubmit={handleSearch} className="mt-8 flex max-w-xl gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a place, county, or activity"
              className="h-13 rounded-full pl-11"
            />
          </div>
          <Button type="submit" variant="gold" size="lg">
            Search
          </Button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          {POPULAR_CATEGORY_SLUGS.map((slug) => {
            const cat = CATEGORIES.find((c) => c.slug === slug)!;
            return (
              <CategoryChip
                key={slug}
                label={cat.name}
                onClick={() => navigate({ to: "/explore", search: { category: slug } as never })}
              />
            );
          })}
        </div>
      </section>

      {/* ------------------------- Featured grid ------------------------- */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <Link
            to="/destinations/$slug"
            params={{ slug: featured.slug }}
            className="group relative block overflow-hidden rounded-3xl md:col-span-8"
          >
            <div className="aspect-16/10 w-full overflow-hidden">
              <img
                src={featured.heroImageUrl}
                alt={featured.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <Badge variant="glass" className="mb-3">
                {featured.category.name}
              </Badge>
              <h2 className="font-serif text-3xl italic text-white md:text-4xl">{featured.name}</h2>
              <p className="mt-1 text-sm text-white/80">{featured.county.name}</p>
            </div>
          </Link>

          <div className="flex flex-col gap-6 md:col-span-4">
            <div className="rounded-3xl border border-stone-200/70 bg-white p-6 shadow-warm-sm">
              <p className="micro-label text-brand-earth">Contributor of the month</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green font-serif text-lg italic text-white">
                  {featured.contributor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif text-lg text-ink">{featured.contributor.name}</p>
                  <p className="text-xs text-stone-500">
                    {featured.contributor.gemsSubmitted} gems submitted
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-stone-600">
                From escarpment viewpoints to salt caves — {featured.contributor.name.split(" ")[0]}
                's submissions keep sending us places we've never heard of.
              </p>
            </div>

            <Link
              to="/destinations/$slug"
              params={{ slug: secondary.slug }}
              className="group relative block flex-1 overflow-hidden rounded-3xl"
            >
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={secondary.heroImageUrl}
                  alt={secondary.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="font-serif text-xl italic text-white">{secondary.name}</h3>
                <div className="mt-1 flex items-center gap-1 text-xs text-white/85">
                  <Star className="h-3 w-3 fill-brand-gold text-brand-gold" />
                  {secondary.rating.toFixed(1)}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------ Popular categories ------------------------ */}
      <section className="bg-bone-alt py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-serif text-2xl text-ink md:text-3xl">Popular categories</h2>
          <div className="mt-8 grid grid-cols-4 gap-3 md:grid-cols-8">
            {CATEGORIES.map((cat) => {
              const Icon = (Icons as never as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.MapPin;
              const count = GEMS.filter((g) => g.category.slug === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to="/explore"
                  search={{ category: cat.slug } as never}
                  className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center shadow-warm-sm transition-transform hover:-translate-y-1"
                >
                  <Icon className="h-6 w-6 text-brand-green" />
                  <span className="text-xs font-medium text-ink">{cat.name}</span>
                  <span className="micro-label text-stone-400">{count} places</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* --------------------------- Newest / Trending --------------------------- */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl text-ink md:text-3xl">Newest gems</h2>
          <Link to="/explore" className="text-sm font-medium text-brand-green hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {newest.map((gem) => (
            <DestinationCard key={gem.id} gem={gem} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl text-ink md:text-3xl">Trending this month</h2>
          <Link to="/explore" className="text-sm font-medium text-brand-green hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {trending.map((gem) => (
            <DestinationCard key={gem.id} gem={gem} />
          ))}
        </div>
      </section>
    </div>
  );
}
