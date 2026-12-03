import { SubpageLayout } from "@/components/SubpageLayout";
import { getPost } from "../posts";

const post = getPost("pieniadze-lubia-cisze")!;

export const metadata = {
  title: `${post.title} · Blog · Sylwia Wróblewska`,
  description:
    "Sylwia Wróblewska po prawie 18 latach w nieruchomościach o tym, jak naprawdę wyglądają zamożni klienci, dlaczego cenią dyskrecję i czemu luksus na pokaz to często iluzja.",
  openGraph: {
    title: post.title,
    description: post.excerpt,
    images: [post.cover],
  },
};

export default function ArtykulPieniadzeLubiaCisze() {
  return (
    <SubpageLayout
      kicker={`Blog · ${post.dateLabel}`}
      title={post.title}
      intro="Pracuję w nieruchomościach prawie 18 lat. Wystarczająco długo, żeby wiedzieć, jak to wygląda naprawdę, a jak w social mediach albo na „opakowaniu”."
      image={{ src: post.cover, alt: post.coverAlt }}
    >
      <article className="mx-auto max-w-2xl">
        <div className="space-y-9 text-base leading-8 text-foreground-soft sm:space-y-10 sm:text-lg sm:leading-9">
          <p>
            <span className="float-left mr-3 mt-1 font-display text-6xl font-medium leading-[0.9] text-fuchsia-700">
              Od
            </span>{" "}
            lat działam w komercji i obsługuję przedsiębiorców. Często ludzi naprawdę majętnych,
            z portfelem biznesów i nieruchomości.
          </p>
          <p>
            Bardzo zdywersyfikowanych nieruchomości: domów na obrzeżach, mieszkań w zwykłych
            blokach, lokali użytkowych, całych pakietów mini mieszkań na wynajem.
          </p>
          <p>
            Tak, zazwyczaj to nie są tylko wypasione wille i domy deluxe. Ich majątek składa się
            z wielu różnych nieruchomości, które mają zarabiać i którymi za moim pośrednictwem
            obracamy.
          </p>

          <div className="my-2 grid gap-6 rounded-2xl border border-fuchsia-100 bg-white/60 px-7 py-7 sm:grid-cols-2 sm:px-9 sm:py-8">
            <div>
              <p className="font-display text-6xl font-medium leading-none text-fuchsia-700">18</p>
              <p className="mt-3 text-base leading-7 text-foreground">
                transakcji z jednym klientem na przestrzeni kilku lat: kupno, sprzedaż, wynajem
              </p>
            </div>
            <div>
              <p className="font-display text-6xl font-medium leading-none text-fuchsia-700">15.</p>
              <p className="mt-3 text-base leading-7 text-foreground">
                wynajem, który właśnie kończę z kolejnym klientem
              </p>
            </div>
          </div>

          <p>
            A wille, w których mieszkają, sprzedajemy rzadko. Prawda jest taka, że takie wille
            sprzedają się najczęściej przy rozwodach i podobnych przykrych sytuacjach.
          </p>
          <p>
            I co ciekawe, najczęściej to po prostu praktyczni ludzie. Nie są oblepieni metkami,
            nie wysiadają z krzykliwych samochodów, a już na pewno nie chwalą się tym
            w internecie.
          </p>
          <p>Cenią dyskrecję. Wcale nie chcą być odbierani jako bardzo bogaci.</p>

          <blockquote className="my-2 border-l-2 border-fuchsia-500 pl-6 font-display text-2xl italic leading-snug text-foreground sm:pl-8 sm:text-3xl">
            Bo prawdziwy luksus to nie metki.
          </blockquote>

          <div className="my-2 space-y-4 rounded-2xl border border-fuchsia-100 bg-white/60 px-7 py-7 font-display text-lg italic leading-relaxed text-foreground sm:px-9 sm:py-8 sm:text-xl">
            <p>To marki tak dyskretne i niszowe, że nawet ich nie zauważysz.</p>
            <p>To jakość materiałów w ubiorze i w wykończeniu.</p>
            <p>To sztuka w domu, której nie każdy rozpozna.</p>
            <p>To biżuteria, ale niekoniecznie drogi, krzykliwy zegarek.</p>
            <p>To doświadczenia zamiast wczasów all inclusive.</p>
            <p>
              To serie samochodów, które stoją w garażu albo są używane okazjonalnie, bo zostały
              kupione jako lokata kapitału.
            </p>
          </div>

          <p>
            Zupełnie inaczej wygląda to u tych, którzy do „bogactwa” dopiero pretendują albo
            o nim marzą. Tam bogactwo jest widoczne, aż krzyczy: w ubiorze, w geście,
            w wypowiedzi.
          </p>
          <p>
            I zupełnie inaczej u tych, którzy chcą zarobić na Twojej iluzji, że jak kupisz kolejne
            szkolenie albo dołączysz do elitarnego klubu, to będzie Cię stać na „markowe ciuchy”.
            Te same, którymi naprawdę zamożni ludzie często gardzą.
          </p>
          <p>
            Dlaczego to piszę? Bo zbyt często dajemy się nabrać na iluzję. Zbyt często działa to na
            nas deprecjonująco. Zbyt często porównujemy się do iluzji, którą ktoś tworzy, a która
            najczęściej nie ma żadnego przełożenia na rzeczywistość.
          </p>
          <p>
            Co ciekawe, i czego często jestem obserwatorką: im bardziej zadłużona nieruchomość, im
            więcej było przy niej komorników i syndyków, tym większe logotypy na ciuchach
            właściciela, tym wystawniejszy samochód i droższa torebka. I tym więcej przechwałek, na
            co mnie stać i co mam.
          </p>
          <p>
            Więc następnym razem, gdy zobaczysz internetowego guru z przekazem „zobacz, jak jestem
            bogaty, kup mój produkt”, pamiętaj: dużo bardziej prawdopodobne jest, że właśnie spłaca
            chwilówkę albo kredyt na wypożyczone luksusy, niż że tak wygląda jego rzeczywistość.
          </p>

          <blockquote className="my-2 border-l-2 border-fuchsia-500 pl-6 font-display text-2xl italic leading-snug text-foreground sm:pl-8 sm:text-3xl">
            A gdy następnym razem zobaczysz nadmierne obnoszenie się z bogactwem, to niemal pewne,
            że hipoteki mają wiele stron 😊
          </blockquote>

          <p>
            Ludzie, którzy naprawdę mają dobrze prosperujące biznesy i pieniądze, nie prowadzą
            szkoleń, jak zamienić 5 tys. na 5 mln. Nie mają na to czasu. Bo właśnie je zarabiają
            w swoich firmach. Chyba że zarabiają właśnie na robieniu Ci iluzji.
          </p>
          <p>
            Takich sytuacji jest naprawdę wiele. Czasami zastanawiam się, co to życie na pokaz,
            ponad stan, ma naprawdę zakrywać. Co rekompensować?
          </p>
          <p>
            Na pewno tak kreowany wizerunek później zobowiązuje. I czasami ten „domek z kart” sypie
            się publicznie. Okazuje się wtedy, że kolejne osoby, które sprzedawały iluzję i swoje
            bogactwo, nagle same były tą iluzją.
          </p>
          <p>Bo jak jest odpływ, to jednak król jest nagi.</p>

          <div className="space-y-3 border-t border-fuchsia-100 pt-9">
            <p className="font-display text-xl text-foreground sm:text-2xl">
              W świecie insta i influ coraz częściej prawdziwym luksusem staje się cisza.
            </p>
            <p className="font-display text-xl text-foreground sm:text-2xl">I koszulka bez nadruku 😊</p>
          </div>
        </div>

        <div className="mt-14 flex items-center gap-3 border-t border-border pt-6">
          <span className="font-display text-lg italic text-fuchsia-700">Sylwia Wróblewska</span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-soft">
            prawie 18 lat w nieruchomościach
          </span>
        </div>
      </article>
    </SubpageLayout>
  );
}
