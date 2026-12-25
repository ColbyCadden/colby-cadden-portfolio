# Colby Cadden, portfolio

Source for [colbycadden.com](https://colbycadden.com). Built with Next.js, TypeScript and Tailwind CSS, deployed on Vercel.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| To change | Edit |
| --- | --- |
| Intro, education, experience | `src/data/content.ts` |
| Awards and certifications | `src/data/achievements.ts` |
| Project cards and their order | `src/data/projects.ts` |
| Project pages | `src/data/case-studies/` |
| Hackathons | `src/data/hackathons.ts` |
| Email, links, resume file | `src/data/site.ts` |
| Colours and type | `src/app/globals.css` |

## Add pictures

Put them in `public/images/projects/<project>/` and list them in the project's data file. Galleries show every picture at its real shape and open full screen. Picture sizes are read automatically each time you run `npm run dev` or `npm run build`.
