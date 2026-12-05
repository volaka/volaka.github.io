# Personal website: design

## Intent

A personal "digital space" for Hasan Can Volaka at https://volaka.github.io/. It shows experience, projects and contact details. Engineers come first and recruiters second. Blog posts may come later.

## Goals

- An engineer landing on the page sees what Hasan builds and gets a distinctive, SRE-flavoured identity.
- A recruiter can still find the current role, experience and contact links in plain words, without decoding the theme.
- Adding a blog later is a small, additive change.

## Non-goals (first version)

- Blog, CMS, contact form, analytics, light theme, translations, custom domain, downloadable CV.

## Anti-goals

- Anything that identifies the current employer.
- Publishing the phone number or either source CV.
- Invented metrics, such as fake uptime percentages or incident counts.
- A theme so heavy that plain information is hard to read.

## Constraints

- The repository and the site are both public.
- Current role is shown only as "Senior Site Reliability Engineer, confidential company": no name, industry, location of the company, stack or start date.
- Contact is email (hasancanvolaka@gmail.com), https://www.linkedin.com/in/hasancanvolaka and https://github.com/volaka. No phone number.
- No certifications.
- Project sites already live at `/macos-homebrew-plugin/` and `/notekeeper/`. This site must not create routes with those names.
- GitHub Pages currently serves the root of `master` directly.

## Approaches

| Approach | Trade-off | Outcome |
|---|---|---|
| Astro, deployed by GitHub Actions | npm dependencies to maintain; components fit the design; Markdown blog later | **Picked by Hasan** |
| Hugo | Single binary; custom design is clumsier in Go templates | Not picked |
| Plain HTML/CSS/JS | No build; blog would likely force a rework | Not picked |

Visual direction: of three mockups (editorial, status page, sidebar), Hasan picked the **status page**.

## The page

One page, top to bottom:

1. **Header:** status badge ("All systems operational"), name, "Senior Site Reliability Engineer · Barcelona", email, LinkedIn and GitHub links.
2. **About:** two or three plain sentences: data platforms and reliability, community building, interests (volleyball, piano, learning guitar, video games, futurism). Rewritten from the LinkedIn summary without its marketing tone.
3. **Services (projects):** one card each with a one-line description, tech, and links.
   - BrewNotifier: Swift. Repo `volaka/macos-homebrew-plugin`, docs `/macos-homebrew-plugin/`, `brew install volaka/tap/brewnotifier`.
   - Notekeeper: Tauri, React, TipTap. Repo `volaka/notekeeper`, docs `/notekeeper/`, `brew install volaka/tap/notekeeper`.
   - MenuStats: Swift. Repo `volaka/macos-stats-utility`.
4. **Deploy history (experience):** newest first, years only, with a few highlights and tech tags.
   - Now: Senior Site Reliability Engineer, confidential company (no highlights or tags)
   - 2026: Senior Site Reliability Engineer, Kleinanzeigen (data platform: Airflow, Astronomer, Terraform, Databricks, Grafana, AWS)
   - 2021–2026: Senior DevOps Engineer, Adevinta (self-service platform for 100+ AWS accounts and EKS clusters, custom Airflow Kubernetes operator, TPM for the big data product, GitOps)
   - 2021: Platform Engineer, Getir
   - 2018–2021: Developer Advocate, then Client Developer Advocate, IBM (technical focal for microservices in MEA, Red Hat Blitz Day across six countries, keynotes)
   - 2016–2018: Co-Founder, Uniwall
   - 2016: Software Developer, eBrandValue
   - 2015–2016: Software Research Engineer, Cardtek Group
5. **Community:** 100+ meetups, keynotes, TV appearances on futurism, Young Futurists (member to president, 2013–2018), Futurists Association supervisory board (2018–2020).
6. **Research and education:** publication "Towards Continuous Authentication on Mobile Phones using Deep Learning Models"; MSc (2016–2019) and BSc (2011–2016) in Computer Engineering, Galatasaray University; Erasmus at Grenoble INP (2014–2015).
7. **Footer:** spoken languages (Turkish native, English professional, French and Spanish conversational) and the contact links again.

Source of truth where documents disagree: the LinkedIn export (newer than the CV).

## Look

Dark background, thin bordered cards, green status accents, as in mockup B. Monospace for headings, labels and dates; a readable sans-serif for longer text. Section labels carry both the theme and the plain word, e.g. "services // projects". Single column that works from 360px wide. Text meets WCAG AA contrast and all links work by keyboard.

## Build and publish

- Astro, static output, TypeScript. No client-side JavaScript unless a feature needs it.
- Experience and projects live in typed data files, separate from the components.
- System fonts and local assets only; no third-party requests.
- Node version pinned in the repo so local tooling (mise) and CI agree.
- A GitHub Actions workflow builds and deploys to Pages on push to `master`.
- Publishing needs the Pages source switched from "branch" to "GitHub Actions", and a push. Both are confirmed with Hasan first.
- The old `index.html` is replaced.

## Done when

- The production build succeeds from a clean checkout.
- The built output contains no phone number or certification.
- The page has been checked at phone and desktop widths.
- After publishing, https://volaka.github.io/ and both project documentation sites load.

## Left to the builder

Exact spacing, colours, copy polish, favicon, page metadata and social preview text, component structure.
