import { useMemo, useState } from "react";
import { SlidersHorizontal, Search } from "lucide-react";
import {
  Button,
  Input,
  Checkbox,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Slider,
  Sheet,
  SheetTrigger,
  SheetContent,
} from "@/components/ui";
import { DestinationCard } from "@/components/DestinationCard";
import { COUNTIES, ACTIVITIES, GEMS } from "@/lib/mock-data";
import type { Difficulty, ExploreFilters } from "@/lib/types";
import { cn } from "@/lib/utils";

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "moderate", label: "Moderate" },
  { value: "challenging", label: "Challenging" },
];

const AMENITIES = ["Parking", "Guided walks", "Camping", "Toilets"];

const DEFAULT_FILTERS: ExploreFilters = {
  county: undefined,
  activities: [],
  difficulty: undefined,
  maxEntryFeeKES: 2000,
  amenities: [],
  sort: "newest",
  query: "",
};

export function Explore() {
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_FILTERS);
  const [sheetOpen, setSheetOpen] = useState(false);

  const results = useMemo(() => filterGems(filters), [filters]);

  function update<K extends keyof ExploreFilters>(key: K, value: ExploreFilters[K]) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  function toggleArrayValue(key: "activities" | "amenities", value: string) {
    setFilters((f) => {
      const set = new Set(f[key]);
      set.has(value) ? set.delete(value) : set.add(value);
      return { ...f, [key]: Array.from(set) };
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col gap-8 md:flex-row">
        {/* --------------------------- Desktop sidebar --------------------------- */}
        <aside className="hidden w-72 shrink-0 md:block">
          <FilterPanel filters={filters} update={update} toggleArrayValue={toggleArrayValue} />
        </aside>

        {/* ------------------------------ Main column ------------------------------ */}
        <div className="flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <Input
                value={filters.query}
                onChange={(e) => update("query", e.target.value)}
                placeholder="Search destinations"
                className="rounded-full pl-11"
              />
            </div>

            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline-earth" className="md:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent>
                <h2 className="font-serif text-2xl text-ink">Filters</h2>
                <div className="mt-6">
                  <FilterPanel filters={filters} update={update} toggleArrayValue={toggleArrayValue} />
                </div>
                <Button className="mt-6 w-full" onClick={() => setSheetOpen(false)}>
                  Show {results.length} places
                </Button>
              </SheetContent>
            </Sheet>

            <Select value={filters.sort} onValueChange={(v) => update("sort", v as ExploreFilters["sort"])}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="top-rated">Top rated</SelectItem>
                <SelectItem value="distance">Closest to Nairobi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="mt-4 text-sm text-stone-500">{results.length} places</p>

          <div
            key={JSON.stringify(filters)}
            className="mt-4 grid grid-cols-1 gap-6 transition-opacity duration-300 animate-in fade-in sm:grid-cols-2 lg:grid-cols-3"
          >
            {results.map((gem) => (
              <DestinationCard key={gem.id} gem={gem} />
            ))}
          </div>

          {results.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="font-serif text-2xl italic text-ink">
                No gems match — try loosening your filters
              </p>
              <Button variant="ghost" className="mt-4" onClick={() => setFilters(DEFAULT_FILTERS)}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterPanel({
  filters,
  update,
  toggleArrayValue,
}: {
  filters: ExploreFilters;
  update: <K extends keyof ExploreFilters>(key: K, value: ExploreFilters[K]) => void;
  toggleArrayValue: (key: "activities" | "amenities", value: string) => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <Label>County</Label>
        <Select
          value={filters.county ?? "all"}
          onValueChange={(v) => update("county", v === "all" ? undefined : v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All counties" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            <SelectItem value="all">All counties</SelectItem>
            {COUNTIES.map((c) => (
              <SelectItem key={c.id} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <p className="micro-label mb-3 text-stone-500">Activities</p>
        <div className="flex flex-wrap gap-2">
          {ACTIVITIES.map((a) => {
            const active = filters.activities.includes(a.slug);
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => toggleArrayValue("activities", a.slug)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  active ? "bg-brand-green text-white" : "bg-bone-alt text-ink hover:bg-stone-200/70",
                )}
              >
                {a.name}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="micro-label mb-3 text-stone-500">Difficulty</p>
        <div className="grid grid-cols-3 gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() =>
                update("difficulty", filters.difficulty === d.value ? undefined : d.value)
              }
              className={cn(
                "rounded-xl border px-2 py-2 text-xs font-medium transition-colors",
                filters.difficulty === d.value
                  ? "border-brand-green bg-brand-green text-white"
                  : "border-stone-200 bg-white text-ink hover:bg-bone-alt",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <p className="micro-label text-stone-500">Max entry fee</p>
          <span className="text-xs text-stone-500">KES {filters.maxEntryFeeKES}</span>
        </div>
        <Slider
          className="mt-3"
          min={0}
          max={2000}
          step={100}
          value={[filters.maxEntryFeeKES ?? 2000]}
          onValueChange={([v]) => update("maxEntryFeeKES", v)}
        />
      </div>

      <div>
        <p className="micro-label mb-3 text-stone-500">Amenities</p>
        <div className="space-y-2">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2.5 text-sm text-ink">
              <Checkbox
                checked={filters.amenities.includes(amenity)}
                onCheckedChange={() => toggleArrayValue("amenities", amenity)}
              />
              {amenity}
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          update("county", undefined);
          update("activities", []);
          update("difficulty", undefined);
          update("maxEntryFeeKES", 2000);
          update("amenities", []);
        }}
        className="text-sm font-medium text-brand-earth underline-offset-4 hover:underline"
      >
        Reset filters
      </button>
    </div>
  );
}

function filterGems(filters: ExploreFilters) {
  let results = GEMS.filter((g) => g.status === "approved");

  if (filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    results = results.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.county.name.toLowerCase().includes(q) ||
        g.category.name.toLowerCase().includes(q),
    );
  }
  if (filters.county) {
    results = results.filter((g) => g.county.slug === filters.county);
  }
  if (filters.difficulty) {
    results = results.filter((g) => g.difficulty === filters.difficulty);
  }
  if (filters.activities.length) {
    results = results.filter((g) =>
      filters.activities.every((slug) => g.activities.some((a) => a.slug === slug)),
    );
  }
  if (filters.maxEntryFeeKES !== undefined) {
    results = results.filter((g) => g.entryFeeKES <= filters.maxEntryFeeKES!);
  }
  if (filters.amenities.length) {
    results = results.filter((g) => filters.amenities.every((a) => g.amenities.includes(a)));
  }

  switch (filters.sort) {
    case "top-rated":
      results = [...results].sort((a, b) => b.rating - a.rating);
      break;
    case "distance":
      results = [...results].sort((a, b) => a.distanceFromNairobiKm - b.distanceFromNairobiKm);
      break;
    default:
      results = [...results].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }

  return results;
}
