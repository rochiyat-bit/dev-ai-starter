"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // TODO: Implement actual newsletter subscription logic here
    // For now, just simulate a successful subscription
    setTimeout(() => {
      setStatus("success");
      setMessage("Terima kasih! Kamu telah berlangganan newsletter KodeLok.");
      setEmail("");

      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    }, 1000);
  };

  return (
    <div className="rounded-2xl bg-primary/5 p-8 dark:bg-primary/10">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-4 inline-flex rounded-full bg-primary/10 p-3">
          <Mail className="h-6 w-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
          Subscribe ke Newsletter
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Dapatkan tutorial programming terbaru langsung ke email kamu. Gratis, no spam!
        </p>

        {status === "success" ? (
          <div className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-green-50 p-4 text-green-800 dark:bg-green-900/20 dark:text-green-400">
            <CheckCircle className="h-5 w-5" />
            <p className="font-medium">{message}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 sm:flex sm:max-w-md sm:mx-auto">
            <label htmlFor="email-address" className="sr-only">
              Email address
            </label>
            <input
              type="email"
              name="email-address"
              id="email-address"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={cn(
                "w-full min-w-0 appearance-none rounded-lg border bg-white px-4 py-3 text-slate-900",
                "placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
                "dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400",
                "sm:rounded-r-none"
              )}
              placeholder="Masukkan email kamu"
            />
            <div className="mt-4 sm:ml-4 sm:mt-0 sm:flex-shrink-0">
              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3",
                  "text-base font-semibold text-white shadow-sm hover:bg-primary/90",
                  "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                  "transition-colors",
                  "sm:rounded-l-none"
                )}
              >
                {status === "loading" ? "Loading..." : "Subscribe"}
              </button>
            </div>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">{message}</p>
        )}

        <p className="mt-3 text-sm text-slate-500 dark:text-slate-500">
          Kami menghormati privasi kamu. Unsubscribe kapan saja.
        </p>
      </div>
    </div>
  );
}
