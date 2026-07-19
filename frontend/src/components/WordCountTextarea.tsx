import { useId, useMemo } from "react";
import { Textarea, Label } from "@/components/ui";
import { cn } from "@/lib/utils";

interface WordCountTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  placeholder?: string;
  error?: string;
  rows?: number;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

// Word-count textarea used across the Submit Gem wizard ("Story" step).
// Counter sits bottom-right (e.g. "12 / 200 words"), turns text-destructive
// and the border turns red-500 when the count falls outside [min, max].
export function WordCountTextarea({
  label,
  value,
  onChange,
  min,
  max,
  placeholder,
  error,
  rows = 6,
}: WordCountTextareaProps) {
  const id = useId();
  const count = useMemo(() => countWords(value), [value]);
  const outOfRange = count < min || count > max;
  const invalid = Boolean(error) || outOfRange;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <Label htmlFor={id}>{label}</Label>
      </div>
      <div className="relative">
        <Textarea
          id={id}
          rows={rows}
          value={value}
          placeholder={placeholder}
          aria-invalid={invalid}
          aria-describedby={`${id}-count ${error ? `${id}-error` : ""}`.trim()}
          onChange={(e) => onChange(e.target.value)}
          className={cn(invalid && "border-red-500")}
        />
        <span
          id={`${id}-count`}
          className={cn(
            "pointer-events-none absolute bottom-3 right-4 text-xs tabular-nums text-stone-400",
            outOfRange && "text-destructive",
          )}
        >
          {count} / {max} words
        </span>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
          <ErrorIcon /> {error}
        </p>
      )}
      {!error && count < min && count > 0 && (
        <p className="mt-1.5 text-xs text-stone-400">
          {min - count} more word{min - count === 1 ? "" : "s"} to reach the minimum.
        </p>
      )}
    </div>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 fill-red-500">
      <circle cx="8" cy="8" r="8" opacity="0.15" />
      <rect x="7.25" y="3.5" width="1.5" height="6" rx="0.75" />
      <rect x="7.25" y="10.5" width="1.5" height="1.5" rx="0.75" />
    </svg>
  );
}
