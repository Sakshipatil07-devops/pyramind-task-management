"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/Button";
import { PyramidLogo } from "@/components/ui/PyramidLogo";

export default function LoginPage() {
  const { user, loading, loginAsGuest } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleNotice, setGoogleNotice] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/tasks");
  }, [loading, user, router]);

  async function handleGuestLogin() {
    setError(null);
    setSubmitting(true);
    try {
      await loginAsGuest();
    } catch {
      setError("Couldn't start a guest session. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm flex flex-col items-center">
        <div className="flex items-center gap-2 mb-8">
          <PyramidLogo size={28} />
          <span className="font-semibold text-lg text-foreground">Pyramid</span>
        </div>

        <div className="w-full bg-surface border border-border rounded-2xl p-6 sm:p-7">
          <h1 className="text-2xl font-semibold text-center text-foreground">
            Let&apos;s get back on track
          </h1>
          <p className="text-sm text-muted text-center mt-2 mb-6">
            Enter your email below to login to your account.
          </p>

          {error && (
            <p className="text-xs text-danger text-center mb-3">{error}</p>
          )}

          <div className="flex flex-col gap-3">
            <Button
              pill
              size="lg"
              className="w-full"
              onClick={handleGuestLogin}
              disabled={submitting}
            >
              {submitting ? "Signing in…" : "Continue as Guest"}
            </Button>

            <Button
              pill
              size="lg"
              variant="outline"
              className="w-full relative"
              onClick={() => setGoogleNotice(true)}
              title="Not available in this demo"
            >
              <GoogleIcon />
              Login with Google
            </Button>
            {googleNotice && (
              <p className="text-xs text-muted text-center -mt-1">
                Google login isn&apos;t wired up in this assessment build — use
                &quot;Continue as Guest&quot; instead.
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-muted text-center mt-6 leading-relaxed">
          By clicking continue, you agree to our{" "}
          <a className="underline hover:text-foreground" href="#">
            Terms of Service
          </a>{" "}
          and{" "}
          <a className="underline hover:text-foreground" href="#">
            Privacy Policy
          </a>
        </p>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.96 11.96 0 0 0 0 12c0 1.93.46 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}
