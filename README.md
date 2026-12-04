# iCreate Studios

Website for **iCreate Studios** (@icreat8e), a clothing brand manufacturer in Ojuelegba, Lagos, with production in Nigeria and China.

Next.js 16 · React 19 · plain CSS · Lenis smooth scroll.

```bash
npm install
npm run dev
```

## Where things live

- `src/content/site.ts` holds all copy and data: contact details, services, the design vault, the process steps and the numbers. Edit this file to update the site.
- `public/vault/` has the design-vault mockups, `public/shoot/` the lookbook photos and `public/video/` the looping clips and their poster frames.
- Images are served as pre-compressed WebP with the Next image optimizer turned off (`images.unoptimized` in `next.config.ts`). Compress new images before adding them.

## Sections

00 Hero · 01 Services · 02 Mockup first · 03 Design vault · 04 Process · 05 We made it · 06 Studio · 07 Start your brand (the form writes a WhatsApp message to the studio).
