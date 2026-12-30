# Design: abhishekg.com.np (public site)

Read before changing the public pages. Admin (`.admin-scope`) has its own look and is not covered here.

## Who and what
- Person: someone hiring or commissioning a developer, comparing several portfolios in open tabs.
- Main job: find out what Abhishek has really built, then get in touch. Deciding screen: a project page.
- Fear: hiring someone whose claims are vague. Answer: show the working product and say what he did.
- Assumed, not confirmed: hiring managers and clients matter more than blog readers.

## Direction
- Idea: lead with the engineering problems he solves, then show several products at equal size.
- Where it comes from: his systems hold money, stock, public records and secrets, where a wrong number matters. That is what sets him apart, not one client.
- The city website is one project among several. It must not lead the page or define him.
- Memorable thing: the marigold ground holding one large statement. Marigold (sayapatri) garlands mark openings and finished things in Nepal. Color only, no drawn flowers.
- It is: direct, warm, factual. It is not: corporate, decorated, slogan-led.
- Rejected: one large city website screenshot (made him look like "the website person"); a plain text index of projects (shows nothing of the work); a government notice board look (costume); product screenshots on the first view (pushed the problems section down and repeated the projects list).
- Gives up: the Google look, tinted bands, scroll effects.

## Tokens
Source of truth: `.site` and `.site-field` in `app/globals.css`.
- Type: Google Sans Flex, already in the project. Headlines at 78% width, weight 700; text at normal width, `max-w-[54ch]` (about 70 real characters in this font).
- Color: white ground, blue-black ink, marigold. Actions are ink. Full ink is for headings, names and actions; reading text uses the second level. Marigold is a ground, never text, a link or a state.
- `.site-field` holds the marigold: first screen and contact only. It keeps dark ink in both themes.
- Shape: 4px controls, 6px screenshots. No cards and no shadows.
- Motion: none beyond hover color.
- Theme: light and dark, following the system.

## Layout
- Homepage order: statement, problems solved, projects, experience, education, certificates, skills, writing, contact.
- Problems run full width. All sections after it use a title column on the left.

## Words
- Headings name the thing. No slogans.
- First-screen wording is in `lib/site-copy.ts`. Every claim must match the project records.
- The first screen talks about engineering scope and reach (weekly users). It does not list individual side projects; the projects section does that.
- Tech names stay out of headlines, intros and lists. On the site they appear only in the Skills section. The resume PDF still lists them per project.
- Never describe how the city's systems are secured, logged or administered. Results for the public are fine.
- Do not state the total number of projects.
- A project name is stored as "Name: description" and split at the colon.

## Open
- Cover images should be under about 500 KB. The city hall cover is 5 MB and can time out in Next's image optimiser.
- Project pages do not say who else worked on the project.
- WhatWear, Baraabar, Six Sense and Inside Abhishek have no screenshots.
