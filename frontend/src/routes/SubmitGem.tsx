import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Check, ImagePlus, X, PartyPopper } from "lucide-react";
import {
  Button,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui";
import { WordCountTextarea } from "@/components/WordCountTextarea";
import { COUNTIES, CATEGORIES, ACTIVITIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STEPS = ["Basics", "Story", "Logistics", "Photos"] as const;

const DRAFT_KEY = "pori.submit-gem.draft";

/* ------------------------------- Zod schemas ------------------------------- */

const basicsSchema = z.object({
  name: z.string().min(3, "Give it a real name — at least 3 characters."),
  countySlug: z.string().min(1, "Pick the county this gem is in."),
  categorySlug: z.string().min(1, "Pick a category."),
  activities: z.array(z.string()).min(1, "Pick at least one activity."),
});

const storySchema = z.object({
  about: z.string().refine((v) => wordCount(v) >= 50 && wordCount(v) <= 200, {
    message: "About should be 50–200 words.",
  }),
  whyVisit: z.string().refine((v) => wordCount(v) >= 20 && wordCount(v) <= 100, {
    message: "Why visit should be 20–100 words.",
  }),
});

const logisticsSchema = z.object({
  howToGetThere: z.string().min(10, "Add directions — at least a sentence or two."),
  entryFeeKES: z.coerce.number().min(0, "Entry fee can't be negative."),
  bestTimeToVisit: z.string().min(3, "Let visitors know the best season."),
});

function wordCount(text: string) {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

interface DraftState {
  name: string;
  countySlug: string;
  categorySlug: string;
  activities: string[];
  about: string;
  whyVisit: string;
  howToGetThere: string;
  entryFeeKES: string;
  bestTimeToVisit: string;
  photoNames: string[];
}

const EMPTY_DRAFT: DraftState = {
  name: "",
  countySlug: "",
  categorySlug: "",
  activities: [],
  about: "",
  whyVisit: "",
  howToGetThere: "",
  entryFeeKES: "",
  bestTimeToVisit: "",
  photoNames: [],
};

export function SubmitGem() {
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<DraftState>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const step = STEPS[stepIndex];

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        setDraft(JSON.parse(saved));
      } catch {
        // ignore corrupt draft
      }
    }
  }, []);

  function set<K extends keyof DraftState>(key: K, value: DraftState[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function saveDraft() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    toast.success("Draft saved on this device.");
  }

  function validateStep(): boolean {
    let result;
    if (step === "Basics") {
      result = basicsSchema.safeParse(draft);
    } else if (step === "Story") {
      result = storySchema.safeParse(draft);
    } else if (step === "Logistics") {
      result = logisticsSchema.safeParse(draft);
    } else {
      // Photos step has no hard requirement — 0 photos is allowed, cap enforced on add.
      setErrors({});
      return true;
    }

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  }

  function handleNext() {
    if (!validateStep()) return;
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      localStorage.removeItem(DRAFT_KEY);
      setSubmitted(true);
    }
  }

  if (submitted) return <SuccessScreen />;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="font-serif text-3xl text-ink md:text-4xl">Submit a gem</h1>
      <p className="mt-2 text-stone-600">
        Tell us about a place worth finding. An admin reviews every submission before it goes
        live.
      </p>

      <ProgressPills currentIndex={stepIndex} />

      <div className="mt-8 space-y-6">
        {step === "Basics" && (
          <>
            <Field label="Gem name" error={errors.name}>
              <Input value={draft.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} placeholder="e.g. Kerio Valley Escarpment" />
            </Field>

            <Field label="County" error={errors.countySlug}>
              <Select value={draft.countySlug} onValueChange={(v) => set("countySlug", v)}>
                <SelectTrigger aria-invalid={Boolean(errors.countySlug)}>
                  <SelectValue placeholder="Select a county" />
                </SelectTrigger>
                <SelectContent className="max-h-72">
                  {COUNTIES.map((c) => (
                    <SelectItem key={c.id} value={c.slug}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Category" error={errors.categorySlug}>
              <Select value={draft.categorySlug} onValueChange={(v) => set("categorySlug", v)}>
                <SelectTrigger aria-invalid={Boolean(errors.categorySlug)}>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c.id} value={c.slug}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <div>
              <Label>Activities</Label>
              <div className="flex flex-wrap gap-2">
                {ACTIVITIES.map((a) => {
                  const active = draft.activities.includes(a.slug);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() =>
                        set(
                          "activities",
                          active
                            ? draft.activities.filter((s) => s !== a.slug)
                            : [...draft.activities, a.slug],
                        )
                      }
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
              {errors.activities && <ErrorCaption message={errors.activities} />}
            </div>
          </>
        )}

        {step === "Story" && (
          <>
            <WordCountTextarea
              label="About this place"
              value={draft.about}
              onChange={(v) => set("about", v)}
              min={50}
              max={200}
              error={errors.about}
              placeholder="What is this place, and what makes it worth the trip?"
            />
            <WordCountTextarea
              label="Why visit"
              value={draft.whyVisit}
              onChange={(v) => set("whyVisit", v)}
              min={20}
              max={100}
              error={errors.whyVisit}
              placeholder="Give visitors the one reason this place is unforgettable."
              rows={4}
            />
          </>
        )}

        {step === "Logistics" && (
          <>
            <Field label="How to get there" error={errors.howToGetThere}>
              <textarea
                value={draft.howToGetThere}
                onChange={(e) => set("howToGetThere", e.target.value)}
                rows={4}
                aria-invalid={Boolean(errors.howToGetThere)}
                className={cn(
                  "flex w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]",
                  errors.howToGetThere && "border-red-500",
                )}
                placeholder="Directions, road conditions, matatu routes..."
              />
            </Field>

            <Field label="Entry fee (KES, 0 if free)" error={errors.entryFeeKES}>
              <Input
                type="number"
                min={0}
                value={draft.entryFeeKES}
                onChange={(e) => set("entryFeeKES", e.target.value)}
                aria-invalid={Boolean(errors.entryFeeKES)}
              />
            </Field>

            <Field label="Best time to visit" error={errors.bestTimeToVisit}>
              <Input
                value={draft.bestTimeToVisit}
                onChange={(e) => set("bestTimeToVisit", e.target.value)}
                aria-invalid={Boolean(errors.bestTimeToVisit)}
                placeholder="e.g. June – September"
              />
            </Field>
          </>
        )}

        {step === "Photos" && <PhotoUploader photoNames={draft.photoNames} onChange={(names) => set("photoNames", names)} />}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div>
          {stepIndex > 0 && (
            <Button variant="ghost" onClick={() => setStepIndex((i) => i - 1)}>
              Back
            </Button>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={saveDraft}>
            Save draft
          </Button>
          <Button variant="gold" onClick={handleNext}>
            {stepIndex === STEPS.length - 1 ? "Submit gem" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ProgressPills({ currentIndex }: { currentIndex: number }) {
  return (
    <div className="mt-8 flex items-center gap-2">
      {STEPS.map((label, i) => {
        const state = i < currentIndex ? "done" : i === currentIndex ? "current" : "upcoming";
        return (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                state === "done" && "bg-brand-gold text-ink",
                state === "current" && "bg-brand-green text-white",
                state === "upcoming" && "bg-bone-alt text-stone-400",
              )}
            >
              {state === "done" ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={cn(
                "hidden text-xs font-medium sm:inline",
                state === "upcoming" ? "text-stone-400" : "text-ink",
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-stone-200" />}
          </div>
        );
      })}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error && <ErrorCaption message={error} />}
    </div>
  );
}

function ErrorCaption({ message }: { message: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 fill-red-500">
        <circle cx="8" cy="8" r="8" opacity="0.15" />
        <rect x="7.25" y="3.5" width="1.5" height="6" rx="0.75" />
        <rect x="7.25" y="10.5" width="1.5" height="1.5" rx="0.75" />
      </svg>
      {message}
    </p>
  );
}

const MAX_PHOTOS = 10;

function PhotoUploader({
  photoNames,
  onChange,
}: {
  photoNames: string[];
  onChange: (names: string[]) => void;
}) {
  const [dragOver, setDragOver] = useState(false);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const names = Array.from(files).map((f) => f.name);
    const combined = [...photoNames, ...names].slice(0, MAX_PHOTOS);
    onChange(combined);
    if (photoNames.length + names.length > MAX_PHOTOS) {
      toast.error(`Only ${MAX_PHOTOS} photos allowed — kept the first ${MAX_PHOTOS}.`);
    }
  }

  return (
    <div>
      <Label>Photos ({photoNames.length}/{MAX_PHOTOS})</Label>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-10 text-center transition-colors",
          dragOver ? "border-brand-gold bg-brand-gold/5" : "border-stone-300 hover:border-brand-earth",
        )}
      >
        <ImagePlus className="h-6 w-6 text-stone-400" />
        <p className="text-sm text-stone-600">Drag photos here, or click to browse</p>
        <p className="text-xs text-stone-400">Up to {MAX_PHOTOS} images</p>
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </label>

      {photoNames.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {photoNames.map((name, i) => (
            <div key={`${name}-${i}`} className="relative flex aspect-square items-center justify-center rounded-xl bg-bone-alt p-2">
              <span className="line-clamp-3 break-all text-center text-[10px] text-stone-500">{name}</span>
              <button
                type="button"
                aria-label={`Remove ${name}`}
                onClick={() => onChange(photoNames.filter((_, idx) => idx !== i))}
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-warm-sm hover:bg-red-50"
              >
                <X className="h-3 w-3 text-stone-600" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SuccessScreen() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold/15">
        <PartyPopper className="h-7 w-7 text-brand-gold" />
      </div>
      <h1 className="mt-6 font-serif text-3xl text-ink">Thanks — an admin will review within 48 hours</h1>
      <p className="mt-2 text-stone-600">
        We'll email you once it's live. In the meantime, go find your next gem.
      </p>
      <Button asChild className="mt-8">
        <Link to="/explore">Back to Explore</Link>
      </Button>
    </div>
  );
}
