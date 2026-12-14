# Sahil Tamboli — React portfolio

Personal portfolio built with React, JavaScript, Vite, Tailwind CSS, Lenis, Lucide and React Icons.

## Start locally

Install Node.js 24 LTS with npm from https://nodejs.org/. Extract the archive and open the Sahil-React folder in VS Code. In the terminal next to package.json, run

```sh
npm ci
npm run dev
```

Open the Local address that Vite prints (usually http://localhost:5173/). Stop with Ctrl+C. No backend or API keys are required.

## Project layout

- src/main.jsx mounts React and imports the global styles.
- src/App.jsx assembles the page.
- src/sections contains Hero, Work, About and Contact.
- src/components contains Navigation, Moon, Timeline and the projects folder with project cards, desktop mockups and dialog.
- src/hooks/usePortfolioMotion.js handles smooth scrolling, reveal effects and the cursor.
- src/data/profile.js contains your contact details and Resume links.
- src/data/projects.js holds project details and source URLs. Keep the existing IDs to preserve the associated previews.
- src/assets holds images, the display font and its license.
- src/styles contains global and moon styles.
- public/Sahil-Tamboli.pdf is the original CV. The navigation Resume link uses Google Drive.

## Production

Run npm run build to generate dist, then npm run preview to serve it locally. Vite uses relative asset paths so the site can also run under a repository subdirectory.

## GitHub

Create an empty private repository and upload the contents of the extracted folder with package.json at the repository root. Alternatively, run these commands in the extracted folder after replacing YOUR-REPOSITORY-URL with the HTTPS URL of the empty repository.

```sh
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin YOUR-REPOSITORY-URL
git push -u origin main
```

The included .gitignore excludes installed packages and generated builds. Review your phone number in the CV and the linked Google Drive Resume before making the repository or site public.
