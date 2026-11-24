import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, ssr: { noExternal: ['gsap'] } })
try {
  const { default: FilmRoutes } = await vite.ssrLoadModule('/src/components/FilmRoutes.jsx')
  const content = await vite.ssrLoadModule('/src/lib/content.js')
  const adaptation = await vite.ssrLoadModule('/src/lib/trecaSmena.js')
  globalThis.window = { matchMedia: () => ({ matches: true }) }
  const render = route => renderToStaticMarkup(React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(FilmRoutes)))
  const home = render('/')
  assert.match(home, /THE PEOPLE/)
  assert.doesNotMatch(home, /FRAGMENTS<br/)
  for (const partner of content.partners) assert.ok(home.includes(`aria-label="Explore ${partner.name}"`))
  assert.match(home, /href="\/partners"/)
  assert.match(home, /class="partner-marquee-track"/)
  assert.match(home, /aria-label="Pause partner logos"/)
  assert.equal((home.match(/class="character-card /g) || []).length, 2)
  assert.match(home, /aria-label="Treća smena"/)
  assert.match(home, /Duga <em>noć\.<\/em>/)
  assert.match(home, /OVDE SVE POSTAJE/)
  assert.match(home, /ČUDNIJE I ČUDNIJE/)
  assert.match(home, /Sara Ljubić kao/)
  assert.match(home, /Svetomir Simić kao/)
  assert.match(home, /MAJKL DŽEKSON<br\/>/)
  assert.match(home, /class="release-date" data-reveal="true">2027<\/p>/)
  const hero = home.match(/<section class="hero"[\s\S]*?<\/section>/)[0]
  assert.doesNotMatch(hero, /A PSYCHOLOGICAL THRILLER/)
  const synopsis = home.match(/<div class="film-synopsis"[\s\S]*?<\/div>/)[0]
  for (const paragraph of adaptation.film.synopsis) assert.ok(synopsis.includes(paragraph))
  assert.doesNotMatch(synopsis, /Ethan|Blackwell/)
  for (const image of [adaptation.film.hero, adaptation.film.story, ...adaptation.characters]) {
    assert.ok(home.includes(image.src))
    for (const candidate of image.srcSet.split(', ')) await access(`public${candidate.split(' ')[0]}`)
  }
  for (const section of ['story', 'characters', 'gallery', 'trailer', 'release']) assert.match(home, new RegExp(`id="${section}"`))
  assert.match(home, /href="\/behind-the-scenes"/)
  assert.match(home, /class="title-gap"/)
  assert.match(home, /Discover how the story was made/)
  assert.doesNotMatch(home, /class="intro"/)
  const behind = render('/behind-the-scenes')
  for (const section of ['making', 'on-set', 'director', 'secrets', 'continue-title']) assert.match(behind, new RegExp(`id="${section}"`))
  assert.match(behind, /Every frame has a story/)
  assert.equal((behind.match(/class="gallery-frame gallery-frame-/g) || []).length, 4)
  assert.equal((behind.match(/aria-expanded="false"/g) || []).length, 5)
  assert.match(behind, /RETURN TO THE DARK/)
  assert.match(behind, /href="\/"/)
  const partners = render('/partners')
  for (const section of ['partners-page-title', 'main-sponsors', 'supporting-partners', 'partners-thanks-title']) assert.match(partners, new RegExp(`id="${section}"`))
  assert.equal((partners.match(/class="sponsor-card sponsor-card--full"/g) || []).length, 5)
  assert.match(partners, /fictional placeholders/)
  assert.match(partners, /RETURN TO HOMEPAGE/)
  assert.match(partners, /href="\/"/)
  for (const frame of content.frames) assert.ok(behind.includes(frame.image.replaceAll('&', '&amp;')), `Original asset preserved: ${frame.title}`)
  assert.match(render('/missing-frame'), /404 \/ A MISSING FRAME/)
  assert.match(await readFile('public/_redirects', 'utf8'), /\/\* \/index.html 200/)
  console.log('PASS: Treća smena supplied copy and images, two cast members, year-only release display, preserved partners and production journal, demo trailer, original gallery assets, accessible secrets, navigation, 404, static-host fallback.')
} finally {
  await vite.close()
}
