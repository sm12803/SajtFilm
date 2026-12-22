import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, ssr: { noExternal: ['gsap'] } })
try {
  const { default: FilmRoutes } = await vite.ssrLoadModule('/src/components/FilmRoutes.jsx')
  const adaptation = await vite.ssrLoadModule('/src/lib/trecaSmena.js')
  globalThis.window = { location: { origin: 'http://localhost' }, matchMedia: () => ({ matches: true }) }
  const render = (route) =>
    renderToStaticMarkup(
      React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(FilmRoutes)),
    )
  const home = render('/')
  const { film, characters, partners } = adaptation
  const checkPage = (markup) => {
    assert.doesNotMatch(
      markup,
      /After Dark|Adrian Cross|Nocturne|TearsOfSteel|<video|Unsplash|fictional|Watch trailer/i,
    )
  }
  checkPage(home)
  for (const section of ['story', 'characters', 'gallery', 'trailer', 'release']) {
    assert.ok(home.includes(`id="${section}"`))
  }
  const storyVisual = home.match(/<div class="story-visual"[^>]*>[\s\S]*?<img\b[^>]*>/)?.[0]
  assert.ok(storyVisual?.includes(film.story.src), 'Expected the film still in the story frame')
  assert.match(storyVisual, /loading="eager"/)
  assert.doesNotMatch(storyVisual, /data-(mask|parallax)\b/, 'Keep the photo fixed within the story frame')
  for (const copy of [
    film.authors,
    film.director,
    film.music,
    film.genre,
    ...film.synopsis,
    'ŠTA JE TVOJ LEGAT?',
    'nisu mrtvi, kriju se.',
    'Svi smo mi ludi ovde',
    'LEGAT I',
    'ZVEZDA',
    'OD DVOJE ŽIVIH, JEDAN MRTAV',
    'Niko nije onakav kakvim se čini',
    'LJUDI IZ SENKE',
    'Upoznajte ljude koji su pomogli da se Treća smena realizuje',
    'Radno vreme',
    'BTS filma Treća smena',
    'STIŽE',
    'TRAILER USKORO',
    'smena počinje',
    'ništa niste videli',
    'MAJKL DŽEKSON',
    'JE ŽIV',
    '2027 CDC STUDIO',
    'NOĆAS SE NIŠTA NIJE DOGODILO',
  ])
    assert.ok(home.includes(copy), copy)
  assert.match(home, /class="release-date" data-reveal="true">2027<\/p>/)
  assert.match(home, /class="partner-marquee-track"/)
  assert.match(home, /aria-label="Pauziraj traku partnera"/)
  assert.equal((home.match(/class="character-card /g) || []).length, 2)
  for (const character of characters) assert.ok(home.includes(character.actor))
  for (const image of [film.hero, film.story, film.trailer, ...characters]) {
    assert.ok(home.includes(image.src))
    for (const candidate of image.srcSet.split(', ')) await access(`public${candidate.split(' ')[0]}`)
  }
  for (const partner of partners) assert.ok(home.includes(`alt="${partner.name}"`))
  for (const path of [film.logo, film.titleLogo, film.studioLogo, ...partners.map((p) => p.src)]) {
    assert.ok(home.includes(path))
    await access('public' + path)
  }
  await access('public' + film.poster)
  for (const [path, title] of [
    ['/partners', 'Ljudi iz senke'],
    ['/behind-the-scenes', 'Radno vreme'],
  ]) {
    assert.ok(home.includes(`href="${path}"`))
    const page = render(path)
    checkPage(page)
    assert.ok(page.includes(title))
    assert.ok(page.includes(film.poster))
    assert.match(page, /href="\/"/)
    assert.doesNotMatch(page, /sponsor-card|gallery-frame|on-set/)
  }
  const missing = render('/missing-frame')
  checkPage(missing)
  assert.match(missing, /404/)
  assert.match(await readFile('public/_redirects', 'utf8'), /\/\* \/index.html 200/)
  console.log('PASS — Treća smena, partneri, poternica, najava, glumci, ekipa, navigacija i lokalni materijali.')
} finally {
  await vite.close()
}
