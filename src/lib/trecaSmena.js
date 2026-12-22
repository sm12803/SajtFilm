const still = (name, widths = [640, 1280, 1920]) => ({
  src: `/images/treca-smena/${name}-1920.webp`,
  srcSet: widths.map(width => `/images/treca-smena/${name}-${width}.webp ${width}w`).join(', '),
})

export const film = {
  title: 'TREĆA SMENA',
  tagline: 'Duga noć.',
  year: '2027',
  hero: still('hero', [640, 1280, 1920, 2560]),
  story: still('story'),
  trailer: still('ulica'),
  logo: '/images/treca-smena/logo.webp',
  titleLogo: '/images/treca-smena/naslov.webp',
  poster: '/images/treca-smena/poternica.webp',
  studioLogo: '/images/treca-smena/cdc.webp',
  authors: 'Film Ognjena Randjelovića i Djordja Mihajlovića',
  director: 'Ognjen Randjelović',
  music: 'Vuk Jovanović',
  genre: 'Crna komedija apsurda',
  synopsis: [
    'Sava je umorna muzičarka koja pokušava da pronađe svoje mesto u svetu u kojem se snovi polako pretvaraju u svakodnevnu rutinu. Jedne noći, sasvim neočekivano, upoznaje čoveka koji tvrdi da je Majkl Džekson. Ono što počinje kao neobičan susret ubrzo prerasta u niz sve bizarnijih događaja koji Savu uvlače u skriveni svet naizgled nemogućih pojava.',
    'U noćnom Nišu, daleko od očiju javnosti, legende svetske muzike žive u ilegali, skrivajući se od misterioznog Parlamenta: organizacije koja nastoji da kontroliše umetnost, kulturu i samu kreativnost. Dok se granica između stvarnosti i apsurda sve više gubi, Sava se suočava sa pitanjem kome može da veruje, ali i sa sopstvenim shvatanjem uspeha, slobode i života.',
    'Treća smena je nadrealna crna komedija o umetnosti, slavi i ljudima koji pokušavaju da pobegnu od sveta koji ih je stvorio. U gradu koji nikada sasvim ne spava, možda je najteže ostati budan… ili normalan.',
  ],
}

export const characters = [
  {
    name: 'SAVA',
    actor: 'Sara Ljubić',
    role: 'MUZIČARKA',
    ...still('sava'),
    alt: 'Sara Ljubić kao Sava, pored prozora u plavo-žutom svetlu',
    description: 'Sava je mlada muzičarka koja se nalazi na raskršću između neostvarenih ambicija i svakodnevne rutine. Cinična, povučena i pomalo izgubljena, želi da njen život bude nešto više, ali više nije sigurna kako do toga da dođe. Kada upozna čoveka koji tvrdi da je Majkl Džekson, biva uvučena u niz nadrealnih događaja koji će je naterati da preispita sopstvenu predstavu o uspehu, slobodi i životu.',
  },
  {
    name: 'MAJKL DŽEKSON',
    actor: 'Svetomir Simić',
    role: 'MAJKL',
    ...still('majkl'),
    alt: 'Svetomir Simić kao Majkl Džekson, sa šeširom i šarenom jaknom',
    description: 'Majkl je misteriozni čovek koji tvrdi da je Majkl Džekson, svetska muzička ikona primorana da živi u ilegali. Neobičan, ekscentričan i obavijen velom tajne, pokušava da se odupre sistemu koji želi da kontroliše umetnost i kreativnost. Iza njegove neobične pojave krije se čovek koji se bori za slobodu, ali i za očuvanje onoga što ga čini umetnikom. Mada je verovatno samo lud.',
  },
]

export const partners = [
  { name: 'Gradska opština Medijana Niš', mark: 'medijana' },
  { name: 'Pizza Fabrika', mark: 'pizza-fabrika' },
  { name: 'Vemax Pharma', mark: 'vemax' },
  { name: 'Niš Ekspres', mark: 'nis-ekspres' },
].map(partner => ({ ...partner, src: `/images/treca-smena/${partner.mark}.webp` }))
