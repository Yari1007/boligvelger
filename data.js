// Eksempeldata for Lia Hageby. Priser er i millioner kroner.
// balkong er i kvm (0 = ingen balkong), felleskost er kroner per måned
// foran = hvor mange som står foran i køen og vil ha samme bolig
const boliger = [
  { id: "1A", etasje: 1, rom: 2, kvm: 48, pris: 3.25, markedspris: 3.80, sol: "Morgen", utsikt: "Gårdsrom", foran: 1, interesserte: 5, balkong: 0, felleskost: 2900, innflytting: "Høsten 2028" },
  { id: "1B", etasje: 1, rom: 3, kvm: 66, pris: 4.10, markedspris: 4.85, sol: "Ettermiddag", utsikt: "Lekeplass", foran: 0, interesserte: 3, balkong: 6, felleskost: 3700, innflytting: "Høsten 2028" },
  { id: "2A", etasje: 2, rom: 2, kvm: 50, pris: 3.40, markedspris: 4.00, sol: "Morgen", utsikt: "Gårdsrom", foran: 2, interesserte: 6, balkong: 4, felleskost: 3000, innflytting: "Høsten 2028" },
  { id: "2C", etasje: 2, rom: 4, kvm: 82, pris: 5.30, markedspris: 6.20, sol: "Hele dagen", utsikt: "Skogen", foran: 4, interesserte: 9, balkong: 9, felleskost: 4600, innflytting: "Høsten 2028" },
  { id: "3B", etasje: 3, rom: 3, kvm: 68, pris: 4.40, markedspris: 5.20, sol: "Kveld", utsikt: "Mot vest", foran: 1, interesserte: 8, balkong: 6, felleskost: 3800, innflytting: "Høsten 2028" },
  { id: "3C", etasje: 3, rom: 2, kvm: 52, pris: 3.60, markedspris: 4.25, sol: "Morgen", utsikt: "Gate", foran: 0, interesserte: 2, balkong: 0, felleskost: 3100, innflytting: "Høsten 2028" },
  { id: "4A", etasje: 4, rom: 3, kvm: 70, pris: 4.75, markedspris: 5.60, sol: "Kveld", utsikt: "Fjorden", foran: 6, interesserte: 14, balkong: 8, felleskost: 3900, innflytting: "Høsten 2028" },
  { id: "4B", etasje: 4, rom: 3, kvm: 68, pris: 4.60, markedspris: 5.45, sol: "Kveld", utsikt: "Mot vest", foran: 3, interesserte: 12, balkong: 6, felleskost: 3800, innflytting: "Høsten 2028" },
  { id: "5A", etasje: 5, rom: 4, kvm: 90, pris: 6.20, markedspris: 7.40, sol: "Hele dagen", utsikt: "Fjorden", foran: 9, interesserte: 15, balkong: 12, felleskost: 5000, innflytting: "Høsten 2028" }
];


// Bygget har 5 etasjer og plass til 3 vinduer per etasje
const etasjer = [5, 4, 3, 2, 1];
const vinduerPerEtasje = 3;

// Bilder på boligkortet. Lenke og lisens står i bilder/kilder.md
const bilder = [
  { fil: "bilder/stue.jpg", alt: "Stue med hvit sofa og store vinduer", fotograf: "Spacejoy", side: "Unsplash" },
  { fil: "bilder/kjokken.jpg", alt: "Kjøkken med hvite og brune skap", fotograf: "Maria Orlova", side: "Unsplash" },
  { fil: "bilder/soverom.jpg", alt: "Soverom med hvitt sengetøy", fotograf: "Point3D Commercial Imaging Ltd.", side: "Unsplash" },
  { fil: "bilder/bad.jpg", alt: "Bad med vask, toalett og badekar", fotograf: "Point3D Commercial Imaging Ltd.", side: "Unsplash" },
  { fil: "bilder/balkong.jpg", alt: "Balkong med to stoler og et lite bord", fotograf: "Elina Upmane", side: "Unsplash" },
  { fil: "bilder/utsikt.jpg", alt: "Utsikt over byen", fotograf: "Marek Lumi", side: "Unsplash" }
];

// Utsiktsbilde for 1. og 2. etasje, så bildet passer etasjen
const utsiktLav = { fil: "bilder/utsikt-lav.jpg", alt: "Utsikt fra lav etasje mot en bakgård", fotograf: "Note Thanun", side: "Unsplash" };
