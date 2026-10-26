import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, ssr: { noExternal: ['gsap'] } })
try {
  const { default: FilmRoutes } = await vite.ssrLoadModule('/src/components/FilmRoutes.jsx')
  const content = await vite.ssrLoadModule('/src/lib/content.js')
  globalThis.window = { matchMedia: () => ({ matches: true }) }
  const render = route => renderToStaticMarkup(React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(FilmRoutes)))
  const home = render('/')
  assert.match(home, /THE PEOPLE/)
  assert.doesNotMatch(home, /FRAGMENTS<br/)
  for (const partner of content.partners) assert.ok(home.includes(`aria-label="Explore ${partner.name}"`))
  assert.match(home, /href="\/partners"/)
  assert.match(home, /class="partner-marquee-track"/)
  assert.match(home, /aria-label="Pause partner logos"/)
  assert.equal((home.match(/class="character-card /g) || []).length, 3)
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
  console.log('PASS: homepage preservation, five looping partner identities, independent marquee controls, partners route and sponsor groups, fictional disclosure, behind-the-scenes chapters, original assets, accessible secrets, return navigation, 404, static-host fallback.')
} finally {
  await vite.close()
}
