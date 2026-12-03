// Games listed on /games. Each one gets a page at /games/<slug>
// (and /es/games/<slug>). The game files themselves live on R2.
export const games = [
  {
    slug: "rhythm",
    title: { en: "Zoo run", es: "Zoo run" },
    description: {
      en: "Avoid the enemies, collect gold, run faster.",
      es: "Evita los enemigos, recoje el oro, muevete mas rapido.",
    },
    src: "https://static.dl-toys.com/rhythm/index.html",
    engine: "Godot",
    downloadSize: "17 MB",
  },
] as const;

export type Game = (typeof games)[number];
