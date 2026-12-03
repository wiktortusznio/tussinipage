import { TODO } from './site';

export type Photo = {
  name: string; // nazwa pliku bez rozmiaru, np. 'raszkow-01' -> public/zdjecia/raszkow-01-800.webp
  alt: string;
  width: number;
  height: number;
  large?: boolean; // czy istnieje wersja 1400 px
};

export type Realizacja = {
  slug: string;
  title: string;
  lead: string;
  category: string;
  place: string;
  country: string;
  year: string;
  cover: Photo;
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  gallery: Photo[];
  beforeAfter?: { before: Photo; after: Photo };
  credit?: string;
};

const raszkow = (n: number, alt: string, h = 450): Photo => ({
  name: `raszkow-0${n}`,
  alt,
  width: 800,
  height: h,
});

export const realizacje: Realizacja[] = [
  {
    slug: 'raszkow-nagrobki-polskie',
    title: 'Cmentarz w Raszkowie',
    lead: 'XIX-wieczne polskie nagrobki i badania archeologiczne najstarszej części nekropolii.',
    category: 'Nagrobki · Archeologia',
    place: 'Raszków',
    country: 'Mołdawia',
    year: TODO,
    cover: raszkow(1, 'Widok z drona na odsłonięte nagrobki na cmentarzu w Raszkowie'),
    facts: [
      { label: 'Miejsce', value: 'Raszków, Mołdawia (Naddniestrze)' },
      { label: 'Finansowanie', value: 'Ministerstwo Kultury i Dziedzictwa Narodowego' },
      { label: 'Nadzór', value: 'prof. dr hab. Janusz Smaza' },
      { label: 'Badania archeologiczne', value: 'Fundacja MOSTY' },
      { label: 'Rok', value: TODO },
    ],
    sections: [
      {
        heading: 'Konserwacja nagrobków',
        paragraphs: [
          'Pracownia prowadziła prace przy XIX-wiecznych polskich nagrobkach na cmentarzu w Raszkowie. Prace sfinansowano ze środków Ministerstwa Kultury i Dziedzictwa Narodowego, a nadzór sprawował prof. dr hab. Janusz Smaza.',
          `Szczegółowy zakres prac konserwatorskich: ${TODO}`,
        ],
      },
      {
        heading: 'Badania archeologiczne z Fundacją MOSTY',
        paragraphs: [
          'Radosław Tusznio był jednym z dwóch polskich ekspertów, obok archeologa dr. Szymona Lenarczyka, czuwających nad wolontariatem archeologicznym Fundacji MOSTY w ramach zadania „Badania archeologiczne na terenie cmentarza w Raszkowie w Mołdawii”.',
          'W edycji wzięło udział 15 wolontariuszy: pięciu z Polski i dziesięciu z Mołdawii (Naddniestrza). Kontynuowano prace rozpoczęte w 2025 roku w najstarszej części nekropolii. Po szkoleniu wolontariusze wytyczali obszar badań, ręcznie eksplorowali kolejne warstwy ziemi, dokumentowali teren i zabezpieczali odsłaniane elementy dawnej architektury nagrobnej.',
        ],
      },
    ],
    gallery: [
      raszkow(1, 'Widok z drona na odsłonięte nagrobki w najstarszej części cmentarza'),
      raszkow(2, 'Wolontariusze podczas prac ziemnych przy nagrobkach'),
      raszkow(3, 'Wytyczony wykop z odsłoniętym kamiennym obramowaniem grobu', 600),
      raszkow(4, 'Cmentarz w Raszkowie widziany z drona'),
      raszkow(5, 'Prace terenowe wśród zieleni cmentarza'),
      raszkow(6, 'Wytyczony obszar badań obok zachowanych nagrobków', 600),
      raszkow(7, 'Ręczna eksploracja warstw ziemi na terenie nekropolii', 600),
    ],
  },
  {
    slug: 'ptolemais-zegar-sloneczny',
    title: 'Zegar słoneczny z Ptolemais',
    lead: 'Rekonstrukcja starożytnego zegara słonecznego dla misji archeologicznej Uniwersytetu Warszawskiego.',
    category: 'Rekonstrukcja archeologiczna',
    place: 'Ptolemais',
    country: 'Libia',
    year: TODO,
    cover: {
      name: 'ptolemais-02',
      alt: 'Radosław Tusznio wykuwa w wapieniu replikę zegara słonecznego',
      width: 1417,
      height: 797,
      large: true,
    },
    facts: [
      { label: 'Miejsce', value: 'Ptolemais, Libia' },
      { label: 'Dla', value: 'Misja archeologiczna Uniwersytetu Warszawskiego w Ptolemais' },
      { label: 'Materiał', value: 'lokalny wapień' },
      { label: 'Rok', value: TODO },
    ],
    sections: [
      {
        heading: 'Replika kuta dawnymi technikami',
        paragraphs: [
          'Dla misji archeologicznej Uniwersytetu Warszawskiego Radosław Tusznio wykuwał w miejscowym wapieniu replikę zegara słonecznego, który misja odkryła w sezonie 2010. Pracował technikami rzeźbiarskimi stosowanymi w starożytności.',
          'Rekonstrukcja jest częścią szerszego projektu konserwatorsko-archeologicznego poświęconego temu odkryciu. W projekcie uczestniczył jako konserwator z Międzyuczelnianego Instytutu Konserwacji i Restauracji Dzieł Sztuki.',
        ],
      },
    ],
    gallery: [
      { name: 'ptolemais-01', alt: 'Konserwator przy kamiennym elemencie repliki zegara', width: 1417, height: 815, large: true },
      { name: 'ptolemais-02', alt: 'Ręczne kucie wapienia przy użyciu tradycyjnych narzędzi', width: 1417, height: 797, large: true },
      { name: 'ptolemais-03', alt: 'Zbliżenie na dłuto i młotek podczas obróbki kamienia', width: 1417, height: 797, large: true },
    ],
    credit: `Fot. Polska Misja Archeologiczna w Ptolemais. Zgoda na publikację: ${TODO}`,
  },
  {
    slug: 'nagrobek-obelisk',
    title: 'Nagrobek w formie obelisku',
    lead: 'Konserwacja kamiennego nagrobka. Stan przed pracami i po ich zakończeniu.',
    category: 'Konserwacja nagrobka',
    place: TODO,
    country: TODO,
    year: TODO,
    cover: {
      name: 'obelisk-po',
      alt: 'Kamienny nagrobek w formie obelisku po konserwacji',
      width: 1536,
      height: 2048,
      large: true,
    },
    facts: [
      { label: 'Miejsce', value: TODO },
      { label: 'Zleceniodawca', value: TODO },
      { label: 'Zakres prac', value: TODO },
      { label: 'Rok', value: TODO },
    ],
    sections: [
      {
        heading: 'Przed i po',
        paragraphs: [`Opis obiektu i przeprowadzonych prac: ${TODO}`],
      },
    ],
    gallery: [],
    beforeAfter: {
      before: { name: 'obelisk-przed', alt: 'Nagrobek przed konserwacją', width: 1532, height: 2048, large: true },
      after: { name: 'obelisk-po', alt: 'Nagrobek po konserwacji', width: 1536, height: 2048, large: true },
    },
  },
];
