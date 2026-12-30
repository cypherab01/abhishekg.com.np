# Design: abhishekg.com.np

Read before changing any page. The public site and the dashboard share one set of tokens; the dashboard has its own section below.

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
- Gives up: tinted bands, scroll effects.

## Tokens
Source of truth: `:root`, `.dark` and `.site-field` in `app/globals.css`.
- Type: Google Sans Flex, already in the project. Headlines at 78% width, weight 700; text at normal width, `max-w-[54ch]` (about 70 real characters in this font).
- Color: white ground, blue-black ink, marigold. Actions are ink. Full ink is for headings, names and actions; reading text uses the second level. Marigold is a ground, never text or a link.
- `.site-field` holds the marigold: first screen and contact on the site, new messages and sign-in in the dashboard. It keeps dark ink in both themes.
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

## Dashboard (`app/admin`)
- Person: the owner alone, now and then. Main job: change public text and see that it is live; read and answer messages. Fear: breaking the live site, or not knowing what is public.
- Overview lists the site's parts in the order visitors meet them, with what each shows now. New messages come first. No statistics tiles.
- Marigold means "you are here" or "new", always together with a word. Nothing else is marigold.
- Plain ruled tables and sections, no cards. Body text 16px, helper text 14px, fields 48px tall.
- Forms: title column on the left (`Section`), sections in the order visitors read them, and a save bar that stays in view (`SaveBar`). In a narrow column use `Section stacked`.
- Pages are capped at 1160px. One that needs the whole window puts `data-wide` on an element inside it; only the resume page does, for its preview.
- On a phone: one bar with a Menu button. Table columns fold into the first one.
- Deleting always asks first and names the item.

## Open
- Cover images should be under about 500 KB. The city hall cover is 5 MB and can time out in Next's image optimiser.
- Project pages do not say who else worked on the project.
- WhatWear, Baraabar, Six Sense and Inside Abhishek have no screenshots.
