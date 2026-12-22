# Treća smena — plan rada za demo i završnu verziju

Radimo na lokalnoj grani `feature/treca-smena-poslednje-izmene`, otvorenoj sa `main` na `c4a2830`. Prvi cilj iz prepiske je demo za pregled u ponedeljak uveče. Tačan datum nije naveden. Do odobrenja završne verzije nema spajanja u `main`, slanja na udaljeni repozitorijum ni objave na javni sajt.

**Status demo verzije** — Ugrađeni su dostavljeni materijali i privremene stranice. Za naslove je dodat Fraunces, a za tekst Roboto Condensed. Pre objave još treba potvrditi fontove, špicu, redosled i prikaz logotipa i dopuniti sadržaj koji se čeka.

## 1. Priprema vizuelnog identiteta

Izvori su poruke i folder `dodatak/poslednje izmene/sajt/`. Brojevi strana u nastavku odnose se na `smernice za sajt 1.pdf`. Originali ostaju u folderu koji Git ignoriše. Za aplikaciju pripremiti samo optimizovane kopije.

- [x] Primeniti paletu iz `SMERNICE BRENDA.pdf` na uvod, sve tri stranice i prelaze. Osnova je noćnoplava `#0B1320`, akcenti svetloplavi `#ACBDCC`, uz belu `#FFFFFF` i crnu `#000000`. Isprobati diskretnu teksturu izgužvanog papira na ravnim površinama i proveriti čitljivost.
- [x] Predviđeni fontovi su Cooper BT Bold za naslove i Helvetica Now Condensed za ostali tekst. U paketu nema veb-fontova. Dok se ne dobiju fajlovi i potvrda za korišćenje na vebu, za demo koristiti privremenu zamenu sa podrškom za č, ć, š, ž i đ. Za naziv filma koristiti originalni znak.
- [x] Iz `LOGO FILMA` izvesti beli dvoredni znak za zaglavlje i podnožje (`copy 5`) i beli jednoredni za glavni naslov (`copy 6`). Dostupni su i crni par (`copy`, `copy 2`) i svetloplavi par (`copy 3`, `copy 4`). Sačuvati proporcije i detalje slova.
- [x] Iz `LOGO PRODUKCIJE` pripremiti beli simbol CDC za završne potpise. Oba PNG-a sadrže i puni naziv organizacije, dok je na str. 12 prikazan samo znak.
- [x] Iz `jos slika/Nenaslovljeni dizajn-2.pdf` izvesti celu poternicu „Traži se Majkl Džekson“. Ugrađena slika ima 3024 × 4032 px. Proveriti pretvaranje iz CMYK u sRGB, providne ivice i ceo gornji natpis, koji se u pojedinim pregledima PDF-a odseca.

## 2. Početna strana za demo

| Strane | Deo sajta | Izmene |
| --- | --- | --- |
| 1–4 | Uvod, zaglavlje i prvi ekran | Zameniti T/S i kucani naslov znakovima filma. Zadržati kadar, „Duga noć.“ i koordinate Niša. Uvesti „Priča“, „Likovi“, „Partneri“ u oba menija, „TRAILER USKORO“, „STIŽE 2027“ i „Film Ognjena Randjelovića i Djordja Mihajlovića“. |
| 4 | Ulaz iza scene | Postaviti „Radno vreme“ i „BTS filma Treća smena“. Omogućiti ulaz mišem, tastaturom i dodirom i kad naslov postane jedna slika. |
| 5–7 | Priča | Zadržati sinopsis i postojeći glavni naslov. Dodati „ŠTA JE TVOJ LEGAT?“ i tekst „nisu mrtvi, kriju se.“ na vezu ka likovima. Za režiju navesti Ognjena Randjelovića, za žanr „Crna komedija apsurda“. Citat „Svi smo mi ludi ovde“ ostaviti bez potpisa. |
| 8 | Likovi | Postaviti „LEGAT I ZVEZDA“, „OD DVOJE ŽIVIH, JEDAN MRTAV“ i „Niko nije onakav kakvim se čini“. Zadržati Savu i Majkla, opise, fotografije i kontrole. |
| 9 | Partneri | Postaviti „LJUDI IZ SENKE“ i „Upoznajte ljude koji su pomogli da se Treća smena realizuje“. Ukloniti crveni potpis, oznaku fiktivnih partnera i izmišljene logotipe. |
| 10 | Trejler | Za pozadinu koristiti noćnu ulicu iz `jos slika/Screenshot 2026-12-11 at 20.36.25.png`. Postaviti „TRAILER USKORO“, „smena počinje“ i „ništa niste videli“. Ukloniti demo video i kontrole za reprodukciju na svim mestima, uključujući podnožje. |
| 11 | Najava | Ostaviti „USKORO“, „MAJKL DŽEKSON JE ŽIV“ i godinu 2027. Ukloniti dodatne engleske poruke o bioskopima i tajnama. |
| 12 | Produkcija i podnožje | Dodati znak CDC, potpise ekipe, logo filma, „2027 CDC STUDIO“ i „NOĆAS SE NIŠTA NIJE DOGODILO“. Ukloniti oznaku „Experience in cinemas“. |

Za potpise pratiti str. 12. Film potpisuju Ognjen Randjelović i Djordje Mihajlović, priču i režiju Ognjen Randjelović, a muziku Vuk Jovanović. Pre finala proveriti sa ekipom pisanje „Randjelović“ i „Djordje“ prema špici. U tekstu partnera za demo je ispravljeno „koj“ u „koji“.

## 3. Partneri i stranice koje čekaju materijal

- [x] Na početnoj prikazati četiri dostavljena znaka iz `LOGO SPONZORA (nepotpuno)` — Gradska opština Medijana Niš, Pizza Fabrika, Vemax Pharma i Niš Ekspres. Redosled je privremen. Proveriti čitljivost grba od 300 × 274 px.
- [x] Isprobati jednobojne varijante u paleti filma gde znak ostaje prepoznatljiv i partner prihvata izmenu. U ostalim slučajevima zadržati izvorne boje. Sačuvati pomeranje trake, prevlačenje, pauzu i vezu ka partnerima.
- [x] Na `/partners` i `/behind-the-scenes` prikazati samo istu poternicu sa povratkom na film. Zadržati postojeće adrese, prelaze i povratak na prethodni položaj. Sakriti izmišljene firme, galeriju, intervjue i ostali sadržaj iz šablona.
- [ ] Posle dostave materijala zameniti poternicu na svakoj stranici zasebno. Za partnere sačekati preostale logotipe, redosled i kratke opise firmi. Za „Radno vreme“ sačekati fotografije ili snimke iza scene i prateće tekstove. Dok nema zvaničnog trejlera, ostaje najava.

## 4. Tehničke izmene, provera i odobrenje

1. Prilagoditi `HeroPortal.jsx` i `useCinematicMotion.js` jer sada mere razmak i animiraju pojedinačna slova. U `FilmRoutes.jsx` proveriti naslove kartica, prelazne slike i poruke za čitače ekrana. Uskladiti uvod, deljenje, informacije o filmu, 404 stranicu i jezik dokumenta sa srpskom latinicom.
2. Ažurirati `scripts/verify.mjs` koji sada očekuje pet fiktivnih sponzora, stare engleske naslove i galeriju. Proveriti stvarne logotipe, obe poternice i povratne veze. Proveriti da više nema demo videa ni oznaka „After Dark“. Pokrenuti `npm run lint` i `npm run verify`. Napraviti lokalnu verziju za pregled u posebnom folderu komandom `npm run build -- --outDir "$env:TEMP\treca-smena-demo"` u PowerShell-u.
3. Pregledati demo na telefonu, tabletu i računaru. Proveriti duge naslove, prikaz cele poternice, meni, navigaciju bez miša, smanjene animacije, direktno otvaranje obe adrese, osvežavanje i povratak na film. Pripremiti snimke ekrana za pregled bez javne objave.
4. Uneti komentare i dostupne dopune na istoj grani. Ponoviti provere i potvrditi šta eventualno ostaje privremeno. Tek po izričitom odobrenju završne verzije proveriti podešavanja hostinga i dogovoriti spajanje i objavu. U repozitorijumu nije vidljivo koja grana pokreće objavu.
