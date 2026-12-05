---
version: 1
slug: "coming-soon-index-html"
primary_target: "coming-soon/index.html"
related_targets: []
---

# Coming-soon page

Scope: standalone pre-launch page in `coming-soon/` (static HTML/CSS/JS). Visitor mode: Persuade.

Audience: parents/guardians and PSLE/JCE/BGCSE learners, equally; mostly on phones. Job: understand what Studacad will be and leave an email for launch news. Proof: the all-in-one mechanism only (tutors, video lessons, revision papers, quizzes in one account, one credit balance). No invented results, ratings or counts. Grades shown are a labelled sample with "target", never "result".

Unresolved: real launch date (placeholder 2027-01-11 08:00 CAT), contact address (placeholder hello@studacad.com), waitlist endpoint (mailto fallback until set).

## Direction contract

THESIS: The page is one learner progress report, the paper every Botswana family already reads. It refuses the dark countdown-over-glow template: no hero-over-cards, no glass.

OWN-WORLD: The app's incumbent world. White report sheet with 1px #d6dfeb rules on a #f3f7fd desk ground, navy #0d052f ink, pale-blue #dbeafe header and total bands, yellow #ffc43d only as a highlighter stroke on target grades. Manrope for headings and grades, DM Sans for body. Flat surfaces, no shadows. Navy pill button.

STORY: The visitor sees a report they recognise. The "Target" column and the "How" column say that Studacad brings tutors, video lessons, papers and quizzes together. The teacher's remark gives the countdown. The visitor signs on the guardian line with an email.

FIRST VIEWPORT: The report sheet runs the full content width from the top. The header band holds the logo, the report title and the learner/level/issued fields. A one-line hook is set as the report heading. The subject table shows three rows with Now, Target and How columns. On desktop, the remark and the signature form share the sheet's footer row. The signature field and Notify me button sit inside the first 900px.

FORM: report-card structure, position 6 of 7 on the ranked list (dealt lead). seed:f2ebd86aa74e4c9a

Signature interaction: on load, the yellow highlighter sweeps across each target grade, row by row (clip-path), then the remark's countdown ticks. Reduced motion shows everything already highlighted.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Build path for this round: code-led. The project default is comp, but this session had no image generation, so no comp could be made; the user was told and chose the layout from text previews. No `.impeccable/build/state.json` exists for that reason.

Overdrive (user-approved, after comparing three working prototypes): a three.js WebGL scene of brand-coloured study objects (book, pencil, coins, play tile, quiz tile, revision paper) sits behind the report card. The objects are scroll-locked to the card edges, drift away from the pointer on springs and bob idly, and the card leans toward the pointer. On phones three objects peek above the card. Without WebGL the page is unchanged, and reduced motion gets one still frame.
