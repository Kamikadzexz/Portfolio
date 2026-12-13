export const resolveAsset = (relativePath) => {
  if (relativePath.startsWith('http')) return relativePath;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export const PORTFOLIO_CATEGORIES = [
  {
    id: 'moto',
    tag: 'Motoryzacja',
    title: 'Nocny przejazd',
    subtitle:
      'Sesje klasycznej i współczesnej motoryzacji, dynamiczne ujęcia typu rolling-shot oraz detale wycięte światłem w nocy.',
    cover: 'img/motoryzacja/10.jpg',
    coverAlt: 'Motoryzacja nocą',
    exif: 'Sony A6400 · 50mm · f/1.8 · 1/80s · ISO 640',
    count: 20,
    nextCategory: 'night',
  },
  {
    id: 'night',
    tag: 'Nocne Miasto',
    title: 'Geometria światła',
    subtitle:
      'Surowa architektura, odbicia neonów, ulice i głęboki kontrast przestrzeni miejskich.',
    cover: 'img/street/10.jpg',
    coverAlt: 'Nocne kadry miejskie',
    exif: 'Sony A6400 · 24mm · f/2.8 · 1/60s · ISO 800',
    count: 10,
    nextCategory: 'portrait',
  },
  {
    id: 'portrait',
    tag: 'Portret Vintage',
    title: 'Kontrast & Flash',
    subtitle:
      'Klimatyczne portrety charakteru realizowane z wykorzystaniem klasycznego błysku Soligor 30 DA oraz nocnego światła zastanego.',
    cover: 'img/portrety/1.jpg',
    coverAlt: 'Portret z błyskiem vintage',
    exif: 'Sony A6400 · Soligor 30 DA · f/4.0 · 1/160s · ISO 100',
    count: 10,
    nextCategory: 'moto',
  },
];

export const GALLERY_PHOTOS = {
  moto: [
    { src: 'img/motoryzacja/1.jpg', alt: 'Motoryzacja 01', gear: '50mm', exif: '01/20 · Sony A6400 · 50mm · f/1.8 · 1/80s · ISO 640' },
    { src: 'img/motoryzacja/2.jpg', alt: 'Motoryzacja 02', gear: '35mm', exif: '02/20 · Sony A6400 · 35mm · f/1.8 · 1/160s · ISO 400' },
    { src: 'img/motoryzacja/3.jpg', alt: 'Motoryzacja 03', gear: '35mm', exif: '03/20 · Sony A6400 · 35mm · f/2.0 · 1/125s · ISO 320' },
    { src: 'img/motoryzacja/4.jpg', alt: 'Motoryzacja 04', gear: '50mm', exif: '04/20 · Sony A6400 · 50mm · f/2.2 · 1/200s · ISO 200' },
    { src: 'img/motoryzacja/5.jpg', alt: 'Motoryzacja 05', gear: '24mm', exif: '05/20 · Sony A6400 · 24mm · f/2.8 · 1/60s · ISO 800' },
    { src: 'img/motoryzacja/6.jpg', alt: 'Motoryzacja 06', gear: '35mm', exif: '06/20 · Sony A6400 · 35mm · f/1.8 · 1/100s · ISO 500' },
    { src: 'img/motoryzacja/7.jpg', alt: 'Motoryzacja 07', gear: '50mm', exif: '07/20 · Sony A6400 · 50mm · f/1.8 · 1/250s · ISO 160' },
    { src: 'img/motoryzacja/8.jpg', alt: 'Motoryzacja 08', gear: '35mm', exif: '08/20 · Sony A6400 · 35mm · f/2.5 · 1/80s · ISO 400' },
    { src: 'img/motoryzacja/9.jpg', alt: 'Motoryzacja 09', gear: '50mm', exif: '09/20 · Sony A6400 · 50mm · f/2.0 · 1/160s · ISO 640' },
    { src: 'img/motoryzacja/10.jpg', alt: 'Motoryzacja 10', gear: '35mm', exif: '10/20 · Sony A6400 · 35mm · f/1.8 · 1/60s · ISO 800' },
    { src: 'img/motoryzacja/11.jpg', alt: 'Motoryzacja 11', gear: '24mm', exif: '11/20 · Sony A6400 · 24mm · f/2.8 · 1/125s · ISO 400' },
    { src: 'img/motoryzacja/12.jpg', alt: 'Motoryzacja 12', gear: '50mm', exif: '12/20 · Sony A6400 · 50mm · f/1.8 · 1/200s · ISO 320' },
    { src: 'img/motoryzacja/13.jpg', alt: 'Motoryzacja 13', gear: '35mm', exif: '13/20 · Sony A6400 · 35mm · f/2.2 · 1/100s · ISO 500' },
    { src: 'img/motoryzacja/14.jpg', alt: 'Motoryzacja 14', gear: '50mm', exif: '14/20 · Sony A6400 · 50mm · f/1.8 · 1/80s · ISO 640' },
    { src: 'img/motoryzacja/15.jpg', alt: 'Motoryzacja 15', gear: '35mm', exif: '15/20 · Sony A6400 · 35mm · f/2.0 · 1/125s · ISO 400' },
    { src: 'img/motoryzacja/16.jpg', alt: 'Motoryzacja 16', gear: '35mm', exif: '16/20 · Sony A6400 · 35mm · f/1.8 · 1/160s · ISO 250' },
    { src: 'img/motoryzacja/17.jpg', alt: 'Motoryzacja 17', gear: '50mm', exif: '17/20 · Sony A6400 · 50mm · f/2.0 · 1/60s · ISO 800' },
    { src: 'img/motoryzacja/18.jpg', alt: 'Motoryzacja 18', gear: '24mm', exif: '18/20 · Sony A6400 · 24mm · f/2.8 · 1/100s · ISO 400' },
    { src: 'img/motoryzacja/19.jpg', alt: 'Motoryzacja 19', gear: '35mm', exif: '19/20 · Sony A6400 · 35mm · f/1.8 · 1/80s · ISO 640' },
    { src: 'img/motoryzacja/20.jpg', alt: 'Motoryzacja 20', gear: 'Soligor 30 DA', exif: '20/20 · Sony A6400 · Soligor 30 DA · f/4.0 · 1/160s · ISO 200' },
  ],
  night: [
    { src: 'img/street/1.jpg', alt: 'Nocne Miasto 01', gear: '24mm', exif: '01/10 · Sony A6400 · 24mm · f/2.8 · 1/60s · ISO 800' },
    { src: 'img/street/2.jpg', alt: 'Nocne Miasto 02', gear: '35mm', exif: '02/10 · Sony A6400 · 35mm · f/1.8 · 1/80s · ISO 640' },
    { src: 'img/street/3.jpg', alt: 'Nocne Miasto 03', gear: '24mm', exif: '03/10 · Sony A6400 · 24mm · f/4.0 · 1/40s · ISO 1000' },
    { src: 'img/street/4.jpg', alt: 'Nocne Miasto 04', gear: '50mm', exif: '04/10 · Sony A6400 · 50mm · f/1.8 · 1/100s · ISO 800' },
    { src: 'img/street/5.jpg', alt: 'Nocne Miasto 05', gear: '35mm', exif: '05/10 · Sony A6400 · 35mm · f/2.0 · 1/60s · ISO 640' },
    { src: 'img/street/6.jpg', alt: 'Nocne Miasto 06', gear: '35mm', exif: '06/10 · Sony A6400 · 35mm · f/1.8 · 1/50s · ISO 1250' },
    { src: 'img/street/7.jpg', alt: 'Nocne Miasto 07', gear: '24mm', exif: '07/10 · Sony A6400 · 24mm · f/2.8 · 1/80s · ISO 800' },
    { src: 'img/street/8.jpg', alt: 'Nocne Miasto 08', gear: '50mm', exif: '08/10 · Sony A6400 · 50mm · f/2.2 · 1/60s · ISO 640' },
    { src: 'img/street/9.jpg', alt: 'Nocne Miasto 09', gear: '35mm', exif: '09/10 · Sony A6400 · 35mm · f/1.8 · 1/100s · ISO 500' },
    { src: 'img/street/10.jpg', alt: 'Nocne Miasto 10', gear: '24mm', exif: '10/10 · Sony A6400 · 24mm · f/2.8 · 1/60s · ISO 800' },
  ],
  portrait: [
    { src: 'img/portrety/1.jpg', alt: 'Portret Vintage 01', gear: 'Soligor 30 DA', exif: '01/10 · Sony A6400 · Soligor 30 DA · f/4.0 · 1/160s · ISO 100' },
    { src: 'img/portrety/2.jpg', alt: 'Portret Vintage 02', gear: '50mm', exif: '02/10 · Sony A6400 · 50mm · f/2.8 · 1/160s · ISO 160' },
    { src: 'img/portrety/3.jpg', alt: 'Portret Vintage 03', gear: 'Soligor 30 DA', exif: '03/10 · Sony A6400 · Soligor 30 DA · f/5.6 · 1/160s · ISO 100' },
    { src: 'img/portrety/4.jpg', alt: 'Portret Vintage 04', gear: '35mm', exif: '04/10 · Sony A6400 · 35mm · f/2.0 · 1/125s · ISO 400' },
    { src: 'img/portrety/5.jpg', alt: 'Portret Vintage 05', gear: 'Soligor 30 DA', exif: '05/10 · Sony A6400 · Soligor 30 DA · f/4.0 · 1/160s · ISO 125' },
    { src: 'img/portrety/6.jpg', alt: 'Portret Vintage 06', gear: '50mm', exif: '06/10 · Sony A6400 · 50mm · f/1.8 · 1/200s · ISO 200' },
    { src: 'img/portrety/7.jpg', alt: 'Portret Vintage 07', gear: 'Soligor 30 DA', exif: '07/10 · Sony A6400 · Soligor 30 DA · f/4.5 · 1/160s · ISO 100' },
    { src: 'img/portrety/8.jpg', alt: 'Portret Vintage 08', gear: '35mm', exif: '08/10 · Sony A6400 · 35mm · f/2.2 · 1/100s · ISO 320' },
    { src: 'img/portrety/9.jpg', alt: 'Portret Vintage 09', gear: 'Soligor 30 DA', exif: '09/10 · Sony A6400 · Soligor 30 DA · f/4.0 · 1/160s · ISO 160' },
    { src: 'img/portrety/10.jpg', alt: 'Portret Vintage 10', gear: '50mm', exif: '10/10 · Sony A6400 · 50mm · f/1.8 · 1/125s · ISO 400' },
  ],
};

export const WORKSHOP_ITEMS = [
  {
    icon: 'BODY // APS-C',
    title: 'Sony A6400',
    description:
      'Szybki hybrydowy autofokus i szeroki zakres tonalny matrycy pozwalają na pracę w trudnych warunkach nocnych oraz dynamicznych ujęciach typu rolling-shot.',
  },
  {
    icon: 'LIGHT // VINTAGE',
    title: 'Błysk Soligor 30 DA',
    description:
      'Klasyczny palnik o zweryfikowanym, bezpiecznym napięciu wyzwalania daje charakterystyczne, surowe światło niedostępne we współczesnych filtrach mobilnych.',
  },
  {
    icon: 'POST // RAW',
    title: 'Autorski Color Grading',
    description:
      'Pełna obróbka 14-bitowych plików RAW z naciskiem na głębokie czernie, separację ciepłych tonów i naturalne ziarno dopasowane do klimatu sesji.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Jak wygląda przygotowanie auta do sesji motoryzacyjnej?',
    answer:
      'Przed sesją warto dokładnie umyć nadwozie, felgi oraz szyby. Lokalizację (industrialną, parking wielopoziomowy lub trasę pod zdjęcia w ruchu) dobieramy wspólnie pod kolor i charakter samochodu.',
  },
  {
    question: 'Ile gotowych zdjęć otrzymuję i jaki jest czas oczekiwania?',
    answer:
      'W zależności od wybranego pakietu przekazuję od 10 do 25 starannie wyselekcjonowanych i poddanych autorskiej obróbce zdjęć w pełnej rozdzielczości oraz w wersji pod social media. Czas realizacji wynosi zazwyczaj do 7 dni roboczych.',
  },
  {
    question: 'Czy realizujesz sesje poza Lublinem?',
    answer:
      'Tak, działam głównie na terenie Lublina i województwa lubelskiego, ale przy większych projektach możliwy jest dojazd w dowolne miejsce po wcześniejszym ustaleniu szczegółów.',
  },
];