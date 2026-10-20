export const SHOP_URL =
  "https://nieruchomoscispodlady.pl/produkt/konsultacja-sylwia-wroblewska/";
const FALLBACK_EMAIL = "sylwia@nieruchomoscispodlady.pl";
const FALLBACK_PHONE = "+48571309209";

const SCOPE = [
  "Strategia sprzedaży i wyceny nieruchomości",
  "Proces współpracy z klientem premium",
  "Off-market, negocjacje i pozycjonowanie oferty",
  "Marka osobista pośrednika",
];

const STEPS = [
  { n: "01", text: "Kupujesz konsultację w sklepie Nieruchomości Spod Lady" },
  { n: "02", text: "Po zakupie wybierasz termin, ja potwierdzam go mailowo" },
  { n: "03", text: "45 minut konkretu: strategia, decyzje, plan działań" },
];

export function BookingWidget() {
  return (
    <div
      id="konsultacja"
      className="premium-panel champagne-line rounded-[2.5rem] p-6 sm:p-10 lg:p-12"
    >
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        {/* Lewa kolumna — opis konsultacji */}
        <div>
          <span className="kicker">Konsultacja 1:1</span>

          <h2 className="display-tight mt-5 text-4xl font-medium leading-[0.98] text-foreground sm:text-5xl">
            45 minut, które wskazują kierunek dalszych działań.
          </h2>

          <p className="mt-6 max-w-md text-[0.95rem] leading-7 text-muted">
            Dla pośredników, właścicieli biur i klientów rynku nieruchomości,
            którzy chcą uporządkować strategię sprzedaży, komunikację z klientem
            lub pozycjonowanie własnej marki.
          </p>

          {/* Cena — premium chip */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border-strong bg-background-soft px-5 py-2.5 shadow-soft">
            <span className="kicker !text-fuchsia-700">Cena</span>
            <span className="h-4 w-px bg-border-strong" aria-hidden />
            <span className="text-sm font-semibold text-foreground">
              300 zł <span className="text-muted font-normal">/ 45 min</span>
            </span>
          </div>

          {/* Zakres rozmowy */}
          <div className="mt-8">
            <p className="kicker">Zakres rozmowy</p>
            <ul className="mt-4 space-y-3">
              {SCOPE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-7 text-muted">
                  <span
                    className="mt-2.5 h-px w-5 flex-shrink-0 bg-fuchsia-500"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prawa kolumna: zakup w sklepie NSL */}
        <div className="relative">
          <div className="glass-strong rounded-[2rem] overflow-hidden">
            <BuyPanel />
          </div>

          <p className="mt-4 px-2 text-xs text-muted-soft">
            Płatność online w sklepie Nieruchomości Spod Lady.
            Spotkanie online (Google Meet) lub stacjonarnie w Trójmieście.
          </p>
        </div>
      </div>

      {/* Proces — 3 kroki w pełnej szerokości */}
      <div className="mt-12 border-t border-border-luxe/40 pt-10">
        <p className="kicker text-center sm:text-left">Jak to wygląda</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.n}
              className="flex items-start gap-4 rounded-2xl border border-border bg-background-soft/60 px-5 py-5"
            >
              <span className="font-mono text-xs font-medium text-fuchsia-700 mt-0.5">
                {step.n}
              </span>
              <span className="text-sm leading-6 text-foreground-soft">{step.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyPanel() {
  const subject = encodeURIComponent("Konsultacja 1:1, pytanie przed zakupem");

  return (
    <div className="p-8 sm:p-10">
      <span className="kicker">Rezerwacja</span>
      <h3 className="display mt-4 text-2xl font-medium text-foreground sm:text-3xl">
        Kup konsultację i wybierz termin.
      </h3>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted">
        Płacisz w sklepie Nieruchomości Spod Lady. Zaraz po zakupie dostajesz
        wiadomość, w której wybierasz termin rozmowy.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background-soft/70 p-5">
          <p className="kicker">Konsultacja</p>
          <p className="mt-3 text-sm font-semibold text-foreground">300 zł / 45 min</p>
          <p className="mt-1 text-xs text-muted">Online lub Trójmiasto</p>
        </div>
        <div className="rounded-2xl border border-border bg-background-soft/70 p-5">
          <p className="kicker">Termin</p>
          <p className="mt-3 text-sm font-semibold text-foreground">Wybierasz po zakupie</p>
          <p className="mt-1 text-xs text-muted">Potwierdzam tego samego dnia</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={SHOP_URL} className="btn-primary">
          Kup konsultację · 300 zł
        </a>
        <a href={`mailto:${FALLBACK_EMAIL}?subject=${subject}`} className="btn-secondary">
          Mam pytanie
        </a>
      </div>
      <p className="mt-4 text-xs text-muted-soft">
        Wolisz zadzwonić?{" "}
        <a href={`tel:${FALLBACK_PHONE}`} className="hover:text-fuchsia-700">
          571 309 209
        </a>
      </p>
    </div>
  );
}
