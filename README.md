# Him C. — Portfolio

A minimalist, dark-mode personal portfolio built with React (Vite) + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Editing content

All content lives in one file: **`src/data/portfolioData.js`**

- `profile` — name, role, bio, location, avatar, email
- `socials` — GitHub, Email, MakerWorld links
- `projects` — add, remove, or reorder projects. Set `image` (e.g. `"/projects/hc-soundbox.jpg"`, with the file in `public/projects/`) and/or `demoUrl` to show a preview/demo link; leave them `null` for a text-first row.
- `skillGroups` — grouped skill lists

Components under `src/components/` render dynamically from that data — no layout or styling changes are needed to update text, links, or projects.

## Structure

```text
src/
  data/portfolioData.js
  components/
    Sidebar.jsx      sticky identity/nav column (collapses to a header on mobile)
    About.jsx
    ProjectList.jsx / ProjectCard.jsx
    Skills.jsx
    Contact.jsx
    SocialLinks.jsx
    SectionHeading.jsx
  App.jsx            composition only
```
