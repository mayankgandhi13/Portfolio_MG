# Mayank Gandhi — Portfolio

Personal portfolio site for Mayank Gandhi, bioinformatics engineer and computational biologist.

**Live site:** https://mayank-gandhi.vercel.app

## Tech stack

- React 19 and Vite
- Plain CSS (`src/index.css`) with light and dark themes; no UI or animation libraries
- Figures (UMAP scatter, career branches, periodic table) are hand-written SVG and CSS grid in React
- Tool icons from [Devicon](https://devicon.dev) via the jsDelivr CDN, with monogram fallbacks
- Matomo analytics (`index.html`)
- Deployed on Vercel

## Sections

Each section is a component in `src/components/`, with its content kept as data arrays at the top of the file.

| Section | Component | Content |
| --- | --- | --- |
| Hero | `Hero.jsx` | Intro, plus Figure 1: the toolkit drawn as a UMAP, one cluster per domain |
| About | `About.jsx` | Background and current work |
| Experience | `Experience.jsx`, `Branches.jsx`, `Timeline.jsx` | Earlier roles as branches feeding the latest one, then role cards |
| Projects | `Projects.jsx`, `Icon.jsx` | Filterable project carousel with stats and workflow steps |
| Skills | `Skills.jsx` | Periodic table of skills, grouped into s, d, p and f blocks |
| Involvement | `Involvement.jsx` | Leadership and student organizations |
| Education | `Education.jsx`, `Certs.jsx` | Degrees, coursework, certifications and awards |
| Contact | `Contact.jsx` | Email, LinkedIn, GitHub, ORCID, Substack, resume and CV |

The resume and CV PDFs are served from `public/` (`MayankGandhi-Resume.pdf`, `MayankGandhi-CV.pdf`).

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # production build in dist/
npm run preview  # serve the build
npm run lint     # ESLint
```

## Deploy

Hosted on Vercel, which runs `npm run build` and serves `dist/`.

## Contact

- Email: gandhi.may@northeastern.edu
- LinkedIn: [linkedin.com/in/mayankgandhi0713](https://linkedin.com/in/mayankgandhi0713)
- GitHub: [github.com/mayankgandhi13](https://github.com/mayankgandhi13)
- ORCID: [0009-0000-3448-9308](https://orcid.org/0009-0000-3448-9308)
