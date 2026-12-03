export const languages = {
  en: "English",
  es: "Spanish",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "home:intro-work": "I'm a Software Engineer currently working at",
    "home:intro-enjoy":
      "I enjoy spending time with my wife and daughters and playing video games, as well as helping others join and thrive on the software field in",

    "about:title": "About me",
    "about:from": "I'm originally from Zacatecas, Mexico, I graduated from",
    "about:degree":
      "with a bachelor's in computer science with a major in Software Engineering. I've been working in the field for 10+ years.",
    "about:goal":
      "My goal was always to be able to work at the top companies in the industry and I've been fortunate enough to join some of them.",
    "about:linkedin": "for more resume details please visit my",
    "about:logo":
      "Even before joining my college degree I had tremendous passion for software development, my first programming language was",
    "about:other-langs":
      "I also learned Pascal and ASP, after that .Net and finally Web, mainly doing Javascript.",
    "about:gaming":
      "I really enjoy playing video games, currently my main game is",
    "about:gaming-2":
      "(a free to play game I thoroughly recommend), in general I really like the shooter genre, but I also really enjoy games like",
    "about:music":
      "The music I like the most is Metal, my faves are Metallica, Disturbed, System of a Down, Ill Niño, etc, thankfully I've seen them all live and if you can you should totally see your favs also live, it's really special.",
    "about:family":
      "Also I'm a father of 2 girls, so we always do what the ladies say at home, that didn't happened before, my wife is quite an accomplished leader, I owe to her being able to cease some of the opportunities that have come my way, the best formula for growth is to have a partner that supports and encourages you. We moved to near Seattle, WA about 1 year ago and we've enjoyed quite a lot around here.",
    "about:help":
      "Finally something I've always loved is to be able to help people that might be interested in entering or growing in the Software Development field, unfortunately I think we, latin@s, are severely underrepresented specially on the top companies and I'm sure is not a lack of talent but just the need of a bit more preparation and have someone to lend you a hand, so if you are interested please contact me.",
    "about:thanks": "Thanks for reading all this, I hope you have a great day!",

    "langs:en": "English",
    "langs:es": "Spanish",

    "joins:and": "and",

    "games:title": "Games",
    "games:intro": "Small games I've made.",
    "games:made-with": "Made with",
    "games:download": "Downloads about",
    "games:on-play": "when you press Play.",
    "games:back": "All games",
  },
  es: {
    "home:intro-work":
      "Actualmente soy un Ingeniero de Software colaborando en",
    "home:intro-enjoy":
      "Lo que más disfruto es pasar el tiempo con mis hijas y esposa, los video juegos y ayudar a todos los que quieran entrar y crecer en la industria de Software tanto en",

    "about:title": "Acerca de mí",
    "about:from":
      "Originario de Zacatecas, México, estudié la carrera de Ingeniería de Software en el",
    "about:degree": "y he trabajado en el área de Software por más de 10 años.",
    "about:goal":
      "Mi meta siempre fue poder trabajar dentro de las empresas líderes en el ramo, y he tenido la fortuna de poder entrar en algunas de ellas.",
    "about:linkedin": "Si gustas más detalles sobre mi carrera ve mi",
    "about:logo":
      "Desde antes de entrar a la universidad siempre tuve una pasión por el desarrollo de software, mi primer lenguaje fue",
    "about:other-langs":
      "en la secundaria, aprendí Pascal y ASP después trabajé en .Net y finalmente Web, principalmente en Javascript.",
    "about:gaming":
      "Otra cosa que me encanta son los videojuegos, actualmente el que más juego es",
    "about:gaming-2":
      '(un juego gratuito que te recomiendo), en general me gusta el género de "shooters" pero también me gustan mucho los de estrategia como',
    "about:music":
      "Mi música predilecta es Metal, mis bandas favoritas son Metallica, Disturbed, System of A Down, Ill Niño, etc. Afortunadamente, he tenido la oportunidad de verlos a todos en vivo y es algo que le recomendaría a cualquiera.",
    "about:family":
      "También, soy padre dos niñas, así que siempre en mi casa se hará lo que las mujeres quieran, en realidad siempre ha sido así, mi esposa es una mujer sumamente capaz con un gran liderazgo, a ella le debo mucho de las oportunidades que he podido capturar, no hay mejor fórmula que una pareja que te apoye y te impulse. Nos mudamos hace 1 año a Seattle, WA, y hemos disfrutado mucho el área.",
    "about:help":
      "Finalmente algo que siempre me ha gustado es ayudar a las personas que estén interesadas en entrar o crecer en la ingeniería en sistemas y el desarrollo de software. Creo que desafortunadamente los latin@s estamos muy poco representados en software en las empresas de más alto nivel y estoy seguro de que no es falta de talento, es solo un poco más de preparación y alguien que te dé un empujoncito, así que si tu eres una persona interesada por favor no dudes en ponerte en contacto.",
    "about:thanks": "Gracias por leer esto, que tengas un excelente dia!",

    "langs:en": "Inglés",
    "langs:es": "Español",

    "joins:and": "y",

    "games:title": "Juegos",
    "games:intro": "Pequeños juegos que he hecho.",
    "games:made-with": "Hecho con",
    "games:download": "Descarga aproximadamente",
    "games:on-play": "al presionar Play.",
    "games:back": "Todos los juegos",
  },
} as const;

export const headerOptions = [
  {
    href: "about",
    label: {
      en: "About",
      es: "Conóceme",
    },
    target: "_self",
  },
  {
    href: "games",
    label: {
      en: "Games",
      es: "Juegos",
    },
    target: "_self",
  },
] as const;
