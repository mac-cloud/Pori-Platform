import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Button, Input, Label } from "@/components/ui";
import { cn } from "@/lib/utils";

type Strength = "weak" | "medium" | "strong";

function scorePassword(pw: string): Strength | null {
  if (!pw) return null;
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return "weak";
  if (score <= 2) return "medium";
  return "strong";
}

const STRENGTH_META: Record<Strength, { width: string; label: string }> = {
  weak: { width: "w-1/3", label: "Weak" },
  medium: { width: "w-2/3", label: "Medium" },
  strong: { width: "w-full", label: "Strong" },
};

export function Register() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const strength = useMemo(() => scorePassword(password), [password]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Replace with a real call to the Go backend's registration endpoint.
    setTimeout(() => setLoading(false), 1200);
  }

  return (
    <div>
      <h1 className="font-serif text-3xl italic text-ink">Join Pori</h1>
      <p className="mt-2 text-sm text-stone-500">Create an account to submit gems and save your favourites.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Wanjiru Kamau" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          {strength && (
            <div className="mt-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-bone-alt">
                <div
                  className={cn(
                    "h-full rounded-full bg-gradient-to-r from-brand-gold-hover to-brand-gold transition-all duration-300",
                    STRENGTH_META[strength].width,
                  )}
                />
              </div>
              <p className="mt-1 text-xs text-stone-500">{STRENGTH_META[strength].label} password</p>
            </div>
          )}
        </div>

        <Button type="submit" variant="gold" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating your account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link to="/auth/login" className="font-medium text-brand-green hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
