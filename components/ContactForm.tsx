"use client";

import { useState, type FormEvent } from "react";

// Wysyłka przez endpoint DomHunter (działająca poczta, mail trafia do Sylwii).
const ENDPOINT = "https://domhunter.pl/api/twoja-strona-lead";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imie: String(data.get("imie") ?? ""),
          email: String(data.get("email") ?? ""),
          telefon: String(data.get("telefon") ?? ""),
          wiadomosc: String(data.get("wiadomosc") ?? ""),
          zgoda: data.get("zgoda") === "on",
          zrodlo: "sylwia-kontakt",
          website: String(data.get("website") ?? ""),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="premium-panel champagne-line rounded-[2rem] p-8 sm:p-12 text-center">
        <span className="kicker">Wiadomość wysłana</span>
        <h3 className="display-tight mt-5 text-3xl font-medium leading-[1.05] text-foreground">
          Dziękuję, <span className="italic text-fuchsia-700">odezwę się.</span>
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
          Odpisuję sama, zwykle w ciągu doby.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="premium-panel champagne-line rounded-[2rem] p-8 sm:p-12"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="newsletter-field flex flex-col gap-2">
          <label htmlFor="kf-imie">Imię i nazwisko</label>
          <input id="kf-imie" name="imie" required minLength={2} maxLength={120} autoComplete="name" />
        </div>
        <div className="newsletter-field flex flex-col gap-2">
          <label htmlFor="kf-email">E-mail</label>
          <input id="kf-email" name="email" type="email" required maxLength={160} autoComplete="email" />
        </div>
        <div className="newsletter-field flex flex-col gap-2 md:col-span-2">
          <label htmlFor="kf-telefon">Telefon (opcjonalnie)</label>
          <input id="kf-telefon" name="telefon" type="tel" minLength={6} maxLength={40} autoComplete="tel" />
        </div>
        <div className="newsletter-field flex flex-col gap-2 md:col-span-2">
          <label htmlFor="kf-wiadomosc">Wiadomość</label>
          <textarea
            id="kf-wiadomosc"
            name="wiadomosc"
            required
            rows={5}
            maxLength={2000}
            className="w-full resize-y rounded-xl border border-border bg-[rgba(255,253,250,0.92)] px-4 py-3.5 text-[0.95rem] text-foreground outline-none transition focus:border-fuchsia-500 focus:shadow-[0_0_0_3px_rgba(196,48,119,0.12)]"
          />
        </div>
      </div>

      {/* Pułapka na boty, niewidoczna dla ludzi */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <label className="mt-6 flex items-start gap-3 text-xs leading-6 text-muted">
        <input type="checkbox" name="zgoda" required className="mt-1 accent-fuchsia-700" />
        <span>
          Zgadzam się na kontakt w sprawie mojej wiadomości. Dane wykorzystam wyłącznie do odpowiedzi.
        </span>
      </label>

      <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Wysyłam…" : "Wyślij wiadomość"}
        </button>
        {status === "error" && (
          <p className="text-sm text-fuchsia-700" role="alert">
            Nie udało się wysłać. Napisz na swroblewska@domhunter.pl albo zadzwoń: 571 309 209.
          </p>
        )}
      </div>
    </form>
  );
}
