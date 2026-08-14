"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { api } from "@/lib/api";

function Verify() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") || "";
  const purpose = params.get("purpose");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("This link is missing a token.");
      return;
    }
    const run = purpose === "email-change" ? api.confirmEmailChange(token) : api.verifyEmail(token);
    run
      .then(() => router.replace("/app"))
      .catch((err) => setError(err instanceof Error ? err.message : "This link is no longer valid."));
  }, [token, purpose, router]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md page-padding">
        <h1 className="font-serif text-3xl sm:text-4xl">Verify email</h1>
        {error ? (
          <p className="mt-8 text-danger">{error}</p>
        ) : (
          <p className="mt-8 text-ink-3">Confirming…</p>
        )}
        <p className="mt-8 text-sm">
          <Link href="/login" className="underline underline-offset-4">
            Enter
          </Link>
        </p>
      </main>
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <Verify />
    </Suspense>
  );
}
