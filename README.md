# Axiom — Next.js

Axiom consulting website rebuilt from the supplied `axiom-rokovnik` export using Next.js App Router, React and TypeScript. Includes the original scroll-controlled notebook sequence, editorial gallery, local fonts and responsive layout.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. Production: `npm run build` followed by `npm start`.

## Languages

- `/` — Serbian (default)
- `/en` — English
- `/de` — German
- `/sr` permanently redirects to `/`

All copy, navigation labels and metadata are in `src/lib/content.ts`. Language links preserve the current section anchor. Each page renders its language on the server and declares its HTML language, canonical URL and alternate languages.

## Structure

- `src/components/site.tsx`: server-rendered sections.
- `src/components/hero.tsx`: scroll animation, mobile menu, reduced-motion support.
- `src/components/language-switcher.tsx`: language navigation.
- `src/app/globals.css`: original Axiom visual styling and responsive adaptations.
- `public/template-frames/consulting`: original 200 WebP animation frames.
- `public/template-images`: original editorial gallery.
- `public/fonts`: locally served original fonts; no external font service required.

The contact address, email and phone are those from the supplied Axiom site. The contact button opens the visitor’s email application; it does not submit an appointment or send email automatically. Update contact details in `src/lib/content.ts` before publishing if needed.

The previous DJC site is archived at `output/backup/djc-projects-before-axiom.zip` and is no longer served.

Validation: `npm run typecheck` and `npm run build`.
