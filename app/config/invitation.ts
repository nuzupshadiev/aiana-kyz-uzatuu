/** Edit paths after adding photos to public/photos/ and music to public/music/ */
export const INVITATION = {
  name: "Аяна",
  title: "Кыз Узатуу",
  hosts: ["Туратбай", "Зулфия"] as const,

  date: "2026-07-15T17:00:00+06:00",
  day: 15,
  month: "Июль",
  monthNum: "07",
  weekday: "Шаршемби",
  year: 2026,
  time: "17:00",

  venue: "«Касиет Гранд» рестораны",
  city: "Ош шаары",
  address: "Абдуманнап Мамыров көчөсү, 100",
  mapUrl: "https://2gis.kg/osh/firm/70000001039460412",
  taxiUrl: "https://yandex.com/maps/org/kasiet_grand_palace/7755172305/",

  invitationText:
    "«Кыз Узатуу» тоюна арналган салтанатка келип, кадырлуу коногубуз болууга чакырабыз. Бул өзгөчө күнү сиздер менен бирге өткөрүү биз үчүн чоң бакыт.",

  dressCode:
    "Мырзалар үчүн — классикалык костюм, айымдар үчүн — жарашыктуу көйнөк же жарашыктуу костюм.",

  music: "/music/our-song.mp3",

  photos: {
    cover: "/photos/cover.jpg",
    second: null as string | null,
  },

  timeline: [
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
  ],
} as const;

export const EVENT_DATE = new Date(INVITATION.date);

export const CALENDAR_WEEKS = [
  ["", "", "", 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 31, ""],
] as const;
