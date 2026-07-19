import { useParams } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Share2, Heart, MapPin, Mountain, Car, ShieldAlert, Backpack } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Button, Badge, Dialog, DialogContent, DialogTitle } from "@/components/ui";
import { GEMS } from "@/lib/mock-data";
import { formatDistance, formatKES, cn } from "@/lib/utils";
import { NotFoundPage } from "@/routes/Root";

// react-leaflet's default marker icon resolves relative to the bundler root
// and 404s under Vite unless repointed — use CDN assets instead.
const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export function DestinationDetail() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const gem = GEMS.find((g) => g.slug === slug);
  const [saved, setSaved] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!gem) return <NotFoundPage />;

  return (
    <div>
      {/* --------------------------------- Hero --------------------------------- */}
      <div className="relative aspect-4/3 w-full overflow-hidden md:aspect-21/9">
        <img src={gem.heroImageUrl} alt={gem.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-8">
          <div className="flex flex-wrap gap-2">
            <Badge variant="glass">{gem.county.name}</Badge>
            <Badge variant="glass">{gem.category.name}</Badge>
          </div>
          <h1 className="mt-3 font-serif text-4xl italic text-white md:text-5xl">{gem.name}</h1>
          <div className="mt-2 flex items-center gap-1.5 text-white/90">
            <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
            <span className="font-medium">{gem.rating.toFixed(1)}</span>
            <span className="text-sm text-white/70">({gem.reviewCount} reviews)</span>
          </div>
        </div>
        <div className="absolute right-6 top-6 flex gap-2">
          <button
            type="button"
            aria-label="Share this destination"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
          >
            <Share2 className="h-4 w-4 text-ink" />
          </button>
          <button
            type="button"
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            onClick={() => setSaved((s) => !s)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
          >
            <Heart className={cn("h-4 w-4", saved ? "fill-brand-gold text-brand-gold" : "text-ink")} />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* ------------------------------ Main column ------------------------------ */}
          <div className="space-y-12 md:col-span-8">
            <Section title="About">
              <p className="text-stone-600">{gem.about}</p>
            </Section>

            {gem.history && (
              <Section title="History">
                <p className="text-stone-600">{gem.history}</p>
              </Section>
            )}

            <Section title="Why visit">
              <p className="text-stone-600">{gem.whyVisit}</p>
            </Section>

            <Section title="Location">
              <div className="overflow-hidden rounded-3xl border border-stone-200/70">
                <MapContainer
                  center={[gem.latitude, gem.longitude]}
                  zoom={11}
                  scrollWheelZoom={false}
                  style={{ height: "320px", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[gem.latitude, gem.longitude]} icon={markerIcon}>
                    <Popup>{gem.name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </Section>

            <Section title="How to get there">
              <div className="rounded-2xl bg-[#EFF1EA] p-5">
                <p className="text-stone-700">{gem.howToGetThere}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="earth">
                  <Car className="mr-1 h-3 w-3" />
                  {roadLabel(gem.roadCondition)}
                </Badge>
                {gem.transportOptions.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </Section>

            <Section title="Activities & amenities">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {gem.activities.map((a) => (
                  <div key={a.id} className="flex items-center gap-2 text-sm text-ink">
                    <Mountain className="h-4 w-4 text-brand-green" /> {a.name}
                  </div>
                ))}
                {gem.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-ink">
                    <MapPin className="h-4 w-4 text-brand-earth" /> {a}
                  </div>
                ))}
              </div>
            </Section>

            {gem.safetyWarnings.length > 0 && (
              <Section title="Safety">
                <ul className="space-y-2 rounded-2xl bg-red-50 p-5">
                  {gem.safetyWarnings.map((w) => (
                    <li key={w} className="flex gap-2 text-sm text-red-900">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> {w}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="Packing list">
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {gem.packingList.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-stone-600">
                    <Backpack className="h-4 w-4 text-brand-earth" /> {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Photos">
              <div className="columns-2 gap-3 sm:columns-3 [&>*]:mb-3">
                {gem.galleryImageUrls.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setLightboxImage(url)}
                    className="block w-full overflow-hidden rounded-2xl"
                  >
                    <img src={url} alt={gem.name} className="w-full object-cover transition-transform hover:scale-105" />
                  </button>
                ))}
              </div>
            </Section>

            <Section title="Reviews">
              <div className="mb-6 flex items-center gap-3 rounded-2xl bg-bone-alt p-5">
                <span className="font-serif text-4xl text-ink">{gem.rating.toFixed(1)}</span>
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-4 w-4",
                          i < Math.round(gem.rating) ? "fill-brand-gold text-brand-gold" : "text-stone-300",
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-stone-500">{gem.reviewCount} reviews</p>
                </div>
              </div>
              <div className="space-y-6">
                {gem.reviews.map((r) => (
                  <div key={r.id} className="border-b border-stone-200/70 pb-6 last:border-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-ink">{r.author}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-3.5 w-3.5",
                              i < r.rating ? "fill-brand-gold text-brand-gold" : "text-stone-300",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-stone-600">{r.body}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Contributor">
              <div className="flex items-center gap-3 rounded-2xl border border-stone-200/70 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green font-serif text-lg italic text-white">
                  {gem.contributor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif text-lg text-ink">{gem.contributor.name}</p>
                  <p className="text-xs text-stone-500">{gem.contributor.gemsSubmitted} gems submitted</p>
                </div>
              </div>
            </Section>
          </div>

          {/* --------------------------- Sticky plan-your-visit --------------------------- */}
          <aside className="md:col-span-4">
            <div className="rounded-3xl border border-stone-200/70 bg-white p-6 shadow-warm-sm md:sticky md:top-28">
              <h3 className="font-serif text-2xl text-ink">Plan your visit</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <PlanRow label="Distance">{formatDistance(gem.distanceFromNairobiKm)}</PlanRow>
                {gem.altitudeMeters && <PlanRow label="Altitude">{gem.altitudeMeters.toLocaleString()} m</PlanRow>}
                <PlanRow label="Best time">{gem.bestTimeToVisit}</PlanRow>
                <PlanRow label="Entry fee">{formatKES(gem.entryFeeKES)}</PlanRow>
                <PlanRow label="Difficulty">{capitalize(gem.difficulty)}</PlanRow>
              </dl>
              <Button variant="gold" className="mt-6 w-full">
                Save to wishlist
              </Button>
            </div>
          </aside>
        </div>
      </div>

      <Dialog open={Boolean(lightboxImage)} onOpenChange={(open) => !open && setLightboxImage(null)}>
        <DialogContent className="max-w-4xl bg-black p-2">
          <DialogTitle className="sr-only">{gem.name} photo</DialogTitle>
          {lightboxImage && (
            <img src={lightboxImage} alt={gem.name} className="max-h-[80vh] w-full rounded-2xl object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-ink md:text-3xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function PlanRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-stone-100 pb-3">
      <dt className="text-stone-500">{label}</dt>
      <dd className="font-medium text-ink">{children}</dd>
    </div>
  );
}

function roadLabel(condition: string) {
  return { tarmac: "Tarmac", murram: "Murram road", "4x4-required": "4x4 required" }[condition] ?? condition;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
