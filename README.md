# Osama Maree, portfolio

Personal site built with Next.js 16, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Edit the content

Everything the site says is in `src/content/profile.ts`: the hero, the featured project, earlier projects, experience,
skills, education and links. Change that file and the page updates.

The colors are in `src/app/globals.css`: light values in `@theme`, dark values in the `prefers-color-scheme: dark` block.

- The CV behind every "Download CV" button is `public/Osama-Maree-CV.pdf`. Replace the file to update it.
- The featured project's screenshot is `src/assets/agent-egress-gateway.png`.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy

Push the repository to GitHub and import it in Vercel. No environment variables are needed.
