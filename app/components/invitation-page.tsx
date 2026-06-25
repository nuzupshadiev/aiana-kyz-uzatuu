"use client";

import { useState } from "react";
import { Countdown } from "./countdown";
import { FloralCorner, GoldArc } from "./floral-decor";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Kasiet+Grand+Palace+Osh+Abdumannap+Mamyrov+100";

const TIMELINE = [
  {
    time: "17:00",
    title: "Коноктордун чогулуусу",
    desc: "Жайгашып, жакындар менен учурашуу.",
  },
  {
    time: "17:30",
    title: "Салтанаттын башталышы",
    desc: "Ак бата, каалоо-тилектер жана эстен кеткис учур.",
  },
  {
    time: "18:30",
    title: "Дасторкон",
    desc: "Музыка, бий жана эстен кеткис кеч.",
  },
];

type RsvpChoice = "жалгыз" | "бирге" | "келе албайм" | null;

export function InvitationPage() {
  const [rsvp, setRsvp] = useState<RsvpChoice>(null);
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rsvp || !name.trim()) return;

    await fetch("/api/rsvp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        rsvp,
      }),
    });

    setSubmitted(true);
  }

  function scrollToInvitation() {
    document
      .getElementById("invitation")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <div className="grain" />

      <main className="mx-auto w-full max-w-lg px-5 pb-16">
        {/* Hero — first screen, scrollable */}
        <section className="relative flex min-h-dvh flex-col items-center justify-center py-12 text-center">
          <FloralCorner className="absolute top-0 left-0 h-28 w-28 opacity-80" />
          <FloralCorner className="absolute right-0 bottom-0 h-28 w-28 scale-x-[-1] scale-y-[-1] opacity-80" />

          <div className="relative flex w-full flex-col items-center">
            <p className="mb-2 text-[11px] uppercase tracking-[0.35em] text-sage">
              Тойго чакыруу
            </p>

            <h1 className="font-script text-5xl leading-tight text-gold sm:text-6xl">
              Кыз Узатуу
            </h1>

            <GoldArc className="my-4 w-40" />

            <p className="font-script text-4xl text-ink sm:text-5xl">Аяна</p>

            <p className="mt-6 font-serif text-lg tracking-wide text-ink-muted">
              15 · 07 · 2026
            </p>

            <button
              type="button"
              onClick={scrollToInvitation}
              className="mt-10 rounded-full border border-gold/40 bg-white/60 px-8 py-3.5 text-sm uppercase tracking-[0.2em] text-ink transition-all hover:border-gold hover:bg-blush-soft/50 active:scale-[0.98]"
            >
              Чакырууну ачуу
            </button>
          </div>

          <div
            className="absolute bottom-8 animate-float text-sage/50"
            aria-hidden
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 4v12M10 16l-4-4M10 16l4-4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </section>

        {/* Invitation text */}
        <section id="invitation" className="mb-12 scroll-mt-6 text-center">
          <p className="font-script mb-6 text-3xl text-gold">
            Урматтуу коноктор!
          </p>

          <div className="space-y-1 font-serif text-sm leading-relaxed tracking-[0.12em] text-ink-muted uppercase">
            <p>Сиздерди кызыбыз</p>
            <p className="font-script text-2xl normal-case tracking-normal text-ink">
              Аянанын
            </p>
            <p>«Кыз Узатуу»</p>
            <p>тоюна арналган салтанатка келип,</p>
            <p>кадырлуу коногубуз болууга</p>
            <p className="text-ink">чакырабыз!</p>
          </div>
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* Countdown */}
        <section className="mb-12">
          <h2 className="mb-6 text-center font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Тойго калган убакыт
          </h2>
          <Countdown />
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* Date */}
        <section className="mb-12">
          <h2 className="mb-6 text-center font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Күнү
          </h2>

          <div className="flex items-center justify-center gap-4">
            <div className="flex-1 border-t border-gold-light/50 pt-3 text-right">
              <span className="font-serif text-sm uppercase tracking-[0.2em] text-ink-muted">
                Июль
              </span>
            </div>
            <div className="font-serif text-6xl font-light tabular-nums text-gold">
              15
            </div>
            <div className="flex-1 border-t border-gold-light/50 pt-3 text-left">
              <span className="font-serif text-sm uppercase tracking-[0.2em] text-ink-muted">
                17:00
              </span>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-ink-muted">
            Среда · 2026-жыл
          </p>
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* Location */}
        <section className="mb-12">
          <h2 className="mb-6 text-center font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Дареги
          </h2>

          <div className="rounded-2xl border border-gold-light/30 bg-ivory px-6 py-8 text-center">
            <p className="font-serif text-xl font-medium text-ink">
              «Касиет Гранд» рестораны
            </p>
            <p className="mt-2 text-sm text-ink-muted">Ош шаары</p>
            <p className="mt-1 text-xs text-ink-muted/80">
              Абдуманнап Мамыров көчөсү, 100
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              Сиздерди 15-июль күнү саат 17:00дө күтөбүз.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-sage/30 px-5 py-2.5 text-xs uppercase tracking-wider text-sage transition-colors hover:bg-sage/5"
              >
                Картадан кароо
              </a>
              <a
                href="https://yandex.com/maps/org/kasiet_grand_palace/7755172305/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-sage/30 px-5 py-2.5 text-xs uppercase tracking-wider text-sage transition-colors hover:bg-sage/5"
              >
                Такси чакыруу
              </a>
            </div>
          </div>
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* Timeline */}
        <section className="mb-12">
          <h2 className="mb-8 text-center font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Той программасы
          </h2>

          <div className="relative space-y-0 pl-6">
            <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gold-light/40" />

            {TIMELINE.map((item, i) => (
              <div key={item.time} className="relative pb-8 last:pb-0">
                <div className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-ivory" />
                <p className="font-serif text-sm font-semibold text-gold">
                  {item.time}
                </p>
                <h3 className="mt-1 font-serif text-lg text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
                {i < TIMELINE.length - 1 && (
                  <div className="mt-6 h-px w-16 bg-gold-light/20" />
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* Hosts */}
        <section className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Той ээлери
          </h2>
          <p className="font-script text-4xl text-gold">
            Туратбай &amp; Зулфия
          </p>
        </section>

        <div className="section-divider mx-auto mb-12 w-32" />

        {/* RSVP */}
        <section>
          <h2 className="mb-2 text-center font-serif text-xs uppercase tracking-[0.3em] text-sage">
            Жооп
          </h2>
          <p className="mb-8 text-center text-sm text-ink-muted">
            Тойго келесизби?
          </p>

          {submitted ? (
            <div className="rounded-2xl border border-sage/20 bg-sage/5 px-6 py-10 text-center">
              <p className="font-script text-3xl text-gold">Рахмат!</p>
              <p className="mt-3 text-sm text-ink-muted">
                Жообуңузду алдык. Сизди тойдо күтөбүз!
              </p>
            </div>
          ) : (
            <form onSubmit={handleRsvpSubmit} className="space-y-6">
              <div className="space-y-3">
                {(
                  [
                    { value: "жалгыз", label: "Ооба, жалгыз келем" },
                    { value: "бирге", label: "Ооба, бирге келебиз" },
                    {
                      value: "келе албайм",
                      label: "Тилекке каршы, келе албайм",
                    },
                  ] as const
                ).map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
                      rsvp === option.value
                        ? "border-gold bg-blush-soft/40"
                        : "border-gold-light/25 bg-ivory hover:border-gold-light/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="rsvp"
                      value={option.value}
                      checked={rsvp === option.value}
                      onChange={() => setRsvp(option.value)}
                      className="accent-gold"
                    />
                    <span className="text-sm text-ink">{option.label}</span>
                  </label>
                ))}
              </div>

              <div>
                <label htmlFor="name" className="sr-only">
                  Атыңыз
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Атыңыз"
                  required
                  className="w-full rounded-xl border border-gold-light/30 bg-ivory px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-colors focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={!rsvp || !name.trim()}
                className="w-full rounded-full bg-gold py-3.5 text-sm uppercase tracking-[0.15em] text-white transition-all hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.98]"
              >
                Жиберүү
              </button>
            </form>
          )}
        </section>

        <footer className="mt-16 text-center">
          <p className="font-script text-2xl text-gold-light">Аяна</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ink-muted/60">
            Кыз Узатуу · 2026
          </p>
        </footer>
      </main>
    </>
  );
}
