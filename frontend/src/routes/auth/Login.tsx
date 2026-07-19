import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Button, Input, Label } from "@/components/ui";

export function Login() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Replace with a real call to the Go backend's auth endpoint.
    setTimeout(() => setLoading(false), 1200);
  }

  return (
    <div>
      <h1 className="font-serif text-3xl italic text-ink">Welcome back</h1>
      <p className="mt-2 text-sm text-stone-500">Sign in to save gems and track your submissions.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>

        <Button type="submit" variant="gold" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Signing you in…
            </>
          ) : (
            "Sign in"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-500">
        New to Pori?{" "}
        <Link to="/auth/register" className="font-medium text-brand-green hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
