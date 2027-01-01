# Akash Sharma

My portfolio: hardware and software projects, with a UART signal trace you can type into.

Live: <https://akash-sharma-dev.vercel.app/>

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # UART framing
npm run lint
npm run build
```

## Change the content

- Projects: `src/data/projects.js`. Add an entry to `building` to show a "Currently building" note.
- Project pictures: `public/projects/`.
- Experience, tools and certificates: `src/components/About.jsx`.
- Resume: replace `public/resume.pdf`.

Built with React, Vite and Tailwind CSS. MIT licensed.
