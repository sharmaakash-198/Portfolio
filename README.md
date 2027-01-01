# Akash Sharma

My portfolio, laid out as the inside of a chip: each block opens a part of the story.

Live: <https://akash-sharma-dev.vercel.app/>

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # project pictures and links
npm run lint
npm run build
```

## Change the content

- Projects: `src/data/projects.js`. Add an entry to `building` to show a "Currently building" note.
- Project pictures: `public/projects/`.
- About me: `src/components/About.jsx`. Tools and certificates: `src/components/Toolbox.jsx`.
- Resume: replace `public/resume.pdf`.

Built with React, Vite and Tailwind CSS. MIT licensed.
