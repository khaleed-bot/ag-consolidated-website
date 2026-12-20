# A&G Branding Website

Next.js + Tailwind CSS website for A&G Consolidated Graphics Ltd.

## How to run

1. Open the folder in VS Code
2. Run: npm install
3. Run: npm run dev
4. Open: http://localhost:3000

## Where to edit

- Contact details, WhatsApp number and client list: `data/contact.js`
- Services, process steps and "why us" points: `data/services.js`
- Featured projects: `data/projects.js`
- Headline numbers: `data/stats.js`

The quote form opens WhatsApp with the visitor's request filled in, so it needs no server.

## Before launch

- Add real project photos/videos to the featured work cards
- Move or delete `public/IMG_7379.MOV` (144 MB). Everything in `public/` is deployed.
- Deploy (Vercel, Netlify or Railway) and point the domain at it
