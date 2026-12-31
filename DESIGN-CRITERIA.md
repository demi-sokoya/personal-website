# Design criteria: a website-agnostic handoff

How to decide what in a website's design must change, and how to write that decision down so the next person or tool can apply it. Nothing here depends on a stack, a brand or a palette. Anything in `<angle brackets>` is for the project to fill in.

## 1. How to use this

1. Work through section 2 to give the site a design identity and a set of named rules.
2. Write those rules into the document set in section 5.
3. Review the site against the checklist in section 4. Anything that fails a rule is a change; anything that passes is left alone.
4. Re-run the review whenever the stack, the theme or the content model changes (section 6).

## 2. The method

1. **Audit for tells.** List the choices that make the site look like every other site in its category: the default ground colour, the default display face, the stock accent, the identical card grid, the tag chips, the eyebrow labels above headings, the hover lift. Each tell found is a candidate change.
2. **Write a thesis.** One sentence that ties the design to the site's purpose. It should say what the design *is* and, in the same breath, what it refuses. Every later decision is judged against it.
3. **Choose an own-world.** Pick a concrete source (a craft, a material, a place, an instrument) and take the palette, type, structure and motif from it, instead of from a template. Keep the source specific; a vague mood will not settle arguments.
4. **Constrain the palette.** Fix a small number of grounds (usually two) and a single accent with a strict budget. Give every colour a role and a name.
5. **Pick one signature motif** and use it everywhere a decorative surface is needed, at one size. A site with several motifs has none.
6. **Name the rules.** Turn each constraint into a short named rule with a one-line test. Named rules can be cited in review ("this breaks the One Accent rule").
7. **Write the Don'ts** from the audit in step 1, so the old tells cannot creep back.
8. **Document it** (section 5), **review it**, and record the verdict.

## 3. The criteria: when something must change

Each category below states a rule shape, a test question and a place for the project's own value. A change is needed when the answer to a test question is "no".

### Project-defined rules (fill in once per site)

| Category | Rule shape | Test question | This project's value |
|---|---|---|---|
| Accent budget | The accent colour appears only in `<list of allowed uses>` | Is the accent used anywhere outside that list (headings, links, icons, decoration)? | `<value>` |
| Grounds | A section sits on exactly one of `<N>` grounds, and text colours switch with the ground | Does any section mix text colours from different grounds? | `<value>` |
| Type | `<display face>` for headings, `<body face>` for reading, one scale | Does any heading or paragraph use a face or size outside the scale? | `<value>` |
| Surface | Depth comes from `<tone / rules / elevation>`, never from `<excluded effects>` | Does any surface use an excluded effect? | `<value>` |
| Shape | Corners are `<radius policy>`; edges are `<straight / soft>` | Does any component break the shape policy? | `<value>` |
| Signature motif | One motif, one size; a layout changes the count, never the motif | Is there a second motif, or a resized motif? | `<value>` |
| Interaction | Hover, focus and active states are expressed by `<mechanism>` | Does any state change use a different mechanism (for example a colour swap)? | `<value>` |
| Structure | Facts are presented as `<ledger / table / list>`, not `<excluded patterns>` | Is information shown in an excluded pattern (chips, badges, cards)? | `<value>` |

### Universal rules (apply to every site)

- **Legibility floor.** Running text is at least 16px. The root font size inherits the browser default so user preferences scale everything.
- **Contrast.** Text meets at least 4.5:1 against its background, in every theme and on every ground. Large text meets at least 3:1.
- **Keyboard.** Every interactive element is reachable and operable by keyboard, has a visible focus indicator on every ground, and a skip link exists on long pages.
- **Motion.** Anything that moves respects the reduced-motion preference. Decorative motion is optional.
- **Decorative content is hidden from assistive tech.** Pure ornament carries no label and is not announced; meaningful graphics have a text alternative.
- **New-tab links** say that they open a new tab in text a screen reader can read.
- **Layout stability.** Images have intrinsic dimensions or reserved space.
- **Honest content.** No invented testimonials, logos, metrics or artwork. An unfinished slot is shown as an honest gap, not filler.
- **Anchors resolve.** Every in-page link points at an id that exists.
- **Voice.** Copy follows the written voice, and punctuation conventions are applied everywhere, including metadata and data files.

## 4. Review checklist

Run per page and per theme.

- [ ] Every tell found in the audit is gone.
- [ ] Each named rule's test question passes.
- [ ] Accent colour appears only where the accent rule allows.
- [ ] Every section's text and ground come from the same pair.
- [ ] No running text below 16px; contrast checked in every theme.
- [ ] Tab through the page: focus is visible on every ground.
- [ ] Reduced motion on: nothing moves that should not.
- [ ] Decorative elements hidden from screen readers; meaningful ones described.
- [ ] No excluded effects (shadows, blur, radius, chips and so on, per the Don'ts).
- [ ] The signature motif is one motif at one size.
- [ ] No invented content; gaps are marked as gaps.
- [ ] Build output matches the docs (stack, tokens and file paths named in the docs still exist).

## 5. The document set

Keep these four so a reader can learn the design without reading the code. Keep them in the repository.

1. **`PRODUCT.md`**: who the visitors are, what the site is for, positioning, voice, brand commitments, the evidence on hand, product principles, and the accessibility target. It names the stack, so update it when the stack changes.
2. **`DESIGN.md`**: the design system. Suggested sections: Overview (thesis, key characteristics), Colors (roles and names, with named rules), Typography (hierarchy table, named rules), Layout (grid, spacing, named rules), Elevation, Shapes, Components (each with its states), Do's and Don'ts.
3. **A machine-readable sidecar** (for example `design.json`): colours with roles and tonal ramps, type tokens, breakpoints and component markup, so tools can read the system without parsing prose.
4. **A per-surface brief** (one per page or major surface): scope, constraints, the thesis restated, the own-world, the visitor's story, the first viewport, the chosen form, and the finish requirements.

Write each rule once, in `DESIGN.md`, and have the other files point to it.

## 6. Keeping criteria true over time

- **Tokens before values.** Define colour, type and spacing as named tokens, and have components use the tokens. A theme (dark, light, high contrast) is then a second set of values for the same names and cannot break a rule by accident.
- **Document every theme.** If a site gains a theme, the design doc must say what each ground, accent and motif becomes in it. A theme that is not written down will drift.
- **Re-check contrast per theme** whenever token values change, and check that borders, plates and dividers still read on every ground.
- **A stack change is a docs change.** Migrating frameworks or styling systems changes file paths, token names and the stack line in the product doc. Update those in the same change.
- **Keep review fixes separate but linked.** Accessibility and performance fixes found in review live in their own change, and the docs should name any that are pending, so they are not lost when the codebase is rebuilt on another branch.
- **Open questions stay visible.** Record rules that are not yet decided (for example an unsupplied texture, or a pattern on a second ground) as "open, not yet rules".

## 7. Worked example (one site, for orientation only)

| Step | What one site chose |
|---|---|
| Tells found | Cream ground, italic serif display, rust accent, identical cards, chips, eyebrow labels, hover lifts, frosted header |
| Thesis | "The design is the starch resist, the build is the dye, and the pattern comes through intact." |
| Own-world | Adire eleko, resist-dyed indigo cloth |
| Grounds | Deep indigo and undyed cloth white |
| Accent budget | Turmeric on primary actions, the focus ring on the dark ground and the skip link only |
| Type | Wide grotesk display at 112% width over a hyperlegible body face |
| Surface | Flat; tone and hairline rules only, no shadows or blur |
| Shape | Square corners; irregularity only in the drawn motifs |
| Signature motif | One hand-drawn tile, mirrored across a grid, used as the hero field, section dividers and icon |
| Structure | Facts in ruled ledgers, not chips |
| Interaction | Hover thickens the underline; focus is a 2px outline |
