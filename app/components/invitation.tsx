"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CALENDAR_WEEKS, EVENT_DATE, INVITATION } from "../config/invitation";
import { Countdown } from "./countdown";
import { InvitePhoto } from "./invite-photo";

type RsvpChoice = "жалгыз" | "бирге" | "келе албайм" | null;

function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <span className="ribbon__line" />
      <span className="ribbon__bow" />
      <span className="ribbon__line" />
    </div>
  );
}

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [rsvp, setRsvp] = useState<RsvpChoice>(null);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const { name: guestName, photos } = INVITATION;
  const photoAlt = `${guestName} — ${INVITATION.title}`;

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => {});
    }
  }, [musicPlaying]);

  const handleOpen = () => {
    setOpened(true);
    audioRef.current
      ?.play()
      .then(() => setMusicPlaying(true))
      .catch(() => {});
  };

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rsvp || !name.trim()) return;

    setSubmitting(true);
    await fetch("/api/rsvp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        rsvp,
        ...(rsvp === "бирге" ? { guests } : {}),
      }),
    });

    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <div className={`invite${opened ? " invite--open" : ""}`}>
      <div className="invite__grain" aria-hidden />
      <audio ref={audioRef} src={INVITATION.music} loop preload="none" />

      <section className="gate" aria-hidden={opened ? true : undefined}>
        <div className="gate__card">
          <p className="gate__tag">Тойго чакыруу</p>

          <div className="gate__frame">
            <InvitePhoto
              src={photos.cover}
              alt={photoAlt}
              className="gate__photo"
            />
          </div>

          <p className="gate__event">{INVITATION.title}</p>
          <h1 className="gate__name">{guestName}</h1>
          <p className="gate__date">
            {INVITATION.day} · {INVITATION.monthNum} · {INVITATION.year}
          </p>

          <button type="button" className="gate__open" onClick={handleOpen}>
            Чакырууну ачуу
          </button>
        </div>
      </section>

      <main className="invite__main">
        <header className="masthead">
          <p className="masthead__event">{INVITATION.title}</p>
          <h1 className="masthead__name">{guestName}</h1>
          <p className="masthead__when">
            {INVITATION.day} {INVITATION.month} · {INVITATION.time}
          </p>
        </header>

        <section className="panel panel--letter">
          <Ribbon />
          <div className="letter">
            <p className="letter__greet">Урматтуу коноктор!</p>
            <p className="letter__lead">Сиздерди кызыбыз</p>
            <div className="letter__spotlight">
              <p className="letter__highlight">
                <span className="letter__name-core">{guestName}</span>
                <span className="letter__name-end">нын</span>
              </p>
            </div>
            <p className="letter__body">{INVITATION.invitationText}</p>
            <p className="letter__hosts">
              Той ээлери — {INVITATION.hosts[0]} & {INVITATION.hosts[1]}
            </p>
          </div>
        </section>

        <section className="panel panel--countdown">
          <p className="panel__label">Тойго калган убакыт</p>
          <Countdown targetDate={EVENT_DATE} />
        </section>

        <section className="panel panel--date">
          <Ribbon />
          <p className="panel__label">Күнү</p>

          <div className="date-ribbon">
            <div className="date-ribbon__side">
              <span className="date-ribbon__meta">{INVITATION.month}</span>
            </div>
            <div className="date-ribbon__day">{INVITATION.day}</div>
            <div className="date-ribbon__side date-ribbon__side--right">
              <span className="date-ribbon__meta">{INVITATION.time}</span>
            </div>
          </div>

          <div className="calendar">
            <div className="calendar__grid">
              {["Жк", "Дш", "Ше", "Ша", "Бш", "Жм", "Иш"].map((d) => (
                <span key={d} className="calendar__head">
                  {d}
                </span>
              ))}
              {CALENDAR_WEEKS.flat().map((day, i) =>
                day === "" ? (
                  <span key={`e-${i}`} className="calendar__empty" aria-hidden />
                ) : (
                  <b
                    key={`d-${i}`}
                    className={
                      day === INVITATION.day ? "calendar__today" : undefined
                    }
                  >
                    {day}
                  </b>
                ),
              )}
            </div>
          </div>

          <p className="panel__note">
            {INVITATION.weekday} · {INVITATION.year}-жыл
          </p>
        </section>

        <section className="panel panel--venue">
          <p className="panel__label">Дареги</p>
          <div className="venue">
            <h3 className="venue__name">{INVITATION.venue}</h3>
            <p className="venue__city">{INVITATION.city}</p>
            <p className="venue__addr">{INVITATION.address}</p>
            <p className="venue__note">
              Сиздерди {INVITATION.day}-июль күнү саат {INVITATION.time}дө
              күтөбүз.
            </p>
            <div className="venue__actions">
              <a
                href={INVITATION.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--rose"
              >
                Картадан кароо
              </a>
              <a
                href={INVITATION.taxiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                Такси чакыруу
              </a>
            </div>
          </div>
        </section>

        <section className="panel panel--program">
          <Ribbon />
          <p className="panel__label">Той программасы</p>
          <ol className="program">
            {INVITATION.timeline.map((item, i) => (
              <li key={item.time} className="program__item">
                <span className="program__index">{i + 1}</span>
                <div className="program__body">
                  <time className="program__time">{item.time}</time>
                  <h3 className="program__title">{item.title}</h3>
                  <p className="program__desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel panel--dress">
          <p className="panel__label">Кийим</p>
          <p className="panel__text">{INVITATION.dressCode}</p>
        </section>

        <section className="panel panel--rsvp">
          <Ribbon />
          <p className="panel__label">Тойго келесизби?</p>

          {submitted ? (
            <div className="rsvp-thanks">
              <p className="rsvp-thanks__title">Рахмат!</p>
              <p className="rsvp-thanks__text">
                Жообуңузду алдык. Сизди тойдо күтөбүз!
              </p>
            </div>
          ) : (
            <form className="rsvp" onSubmit={handleRsvpSubmit}>
              <div className="rsvp__choices">
                {(
                  [
                    { value: "жалгыз", label: "Ооба, жалгыз келем" },
                    { value: "бирге", label: "Ооба, бирге келебиз" },
                    {
                      value: "келе албайм",
                      label: "Тилекке каршы, келе албайм",
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.value}
                    className={`rsvp__chip${rsvp === opt.value ? " rsvp__chip--on" : ""}`}
                  >
                    <input
                      type="radio"
                      name="rsvp"
                      value={opt.value}
                      checked={rsvp === opt.value}
                      onChange={() => setRsvp(opt.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>

              {rsvp === "бирге" && (
                <div className="rsvp__stepper">
                  <span>Канча адам?</span>
                  <div>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(2, g - 1))}
                      aria-label="Азайтуу"
                    >
                      −
                    </button>
                    <strong>{guests}</strong>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(6, g + 1))}
                      aria-label="Көбөйтүү"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <input
                className="rsvp__input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Атыңыз"
                required
              />
              <button
                type="submit"
                className="btn btn--rose btn--wide"
                disabled={!rsvp || !name.trim() || submitting}
              >
                {submitting ? "Жиберилүүдө..." : "Жиберүү"}
              </button>
            </form>
          )}
        </section>

        <footer className="closing">
          <p className="closing__with">Урматтоо менен,</p>
          <p className="closing__name">{guestName}</p>
          <p className="closing__meta">
            {INVITATION.title} · {INVITATION.year}
          </p>
        </footer>
      </main>

      {opened && (
        <button
          type="button"
          className={`music${musicPlaying ? " music--on" : ""}`}
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Музыканы токтотуу" : "Музыканы ойнотуу"}
        >
          <span className="music__disc" aria-hidden="true" />
          <span className="music__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      )}
    </div>
  );
}