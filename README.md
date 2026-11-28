# Personal portfolio (Next.js)

My personal portfolio website, built with **Next.js** (App Router), **TypeScript** and **Tailwind CSS**. It introduces me, lists my projects and work, and has a contact form.

**Live:** https://portfolio-ayal.vercel.app/

## Sections

- **Hero** with photo and intro
- **About**
- **Projects**: cards for each project with description, tech and link (data lives in `src/app/component/projects.js`)
- **Contact**: form that sends messages straight to my inbox with EmailJS
- Navbar and footer

## Tech

Next.js · React · TypeScript · Tailwind CSS · EmailJS · Heroicons / React Icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To make the contact form work, set your EmailJS service ID, template ID and public key in `src/app/component/contact.tsx`.

## Updating projects

Add or edit an entry in `src/app/component/projects.js`:

```js
{
  name: "Project name",
  description: "What it does",
  link: "https://github.com/Ayalwm/...",
  language: "Tech used",
  image: "/image/your-screenshot.png",
}
```

## Build

```bash
npm run build && npm start
```
