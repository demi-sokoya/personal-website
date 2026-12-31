# Impeccable design changes: handoff summary

A summary of the adire redesign of the Demi Sokoya portfolio and the rules it was built to. Hand this to another project to carry the same design thinking over. The full detail lives in `DESIGN.md` (human-readable) and `.impeccable/design.json` (machine-readable). The brief is `.impeccable/surfaces/src-app-tsx.md`. Audience and voice are in `PRODUCT.md`.

## 1. What changed

The redesign replaced a cream-ground, italic-serif, rust-accent portfolio. An AI-design-tell audit flagged that look, and none of its vocabulary carries over. The new world is adire eleko, Yoruba resist-dyed indigo cloth.

| Area | Before | After |
|---|---|---|
| Ground | Cream | Deep indigo (`#141b3d`), with undyed cloth (`#eef0f5`) as the one second field |
| Accent | Rust | Turmeric (`#f2b437`), primary actions only |
| Type | Italic DM Serif display | Archivo Variable at 112% width over Atkinson Hyperlegible Next, both self-hosted |
| Hero | Old headline | "I design interfaces, then build them myself." plus a mirrored adire pattern field |
| Section seams | None | Strips of the same mirrored pattern (first drawn as a cloth grid, then replaced) |
| Projects | Identical cards, chips | A lead entry and mirrored entries, screenshots shown whole, facts in ruled ledgers |
| Header and other sections | Icon tile, eyebrow labels, hover lifts, frosted header | All removed; Resume, Listening and Contact rebuilt on the same system |
| Fixes | Nav links pointed at ids that did not exist; em dashes in title, meta and data | Both fixed |
| Extras | | Favicon and apple-touch icon built from the same tile; OG card; standalone pattern study page |

## 2. The criteria: when something must change

A change is warranted when something breaks one of these rules. They are the checklist to hold another project's UI against.

**Colour**
- **One Warm Thread.** The accent colour is allowed on primary actions, the focus ring on the dark field and the skip link. It is not allowed on headings, links, hover states, icons or decoration.
- **Two Fields.** A section sits on one of two grounds. Text colours switch with the field and are never mixed across pairs.

**Type**
- **Sixteen Floor.** No running text below 16px. The root inherits the browser default so user preferences scale everything.
- **No Eyebrow.** No small uppercase or tracked label above a heading.
- **Wide Display.** Every heading uses the display face at 112% width with negative tracking and balanced wrapping.

**Surface and shape**
- **Dyed Not Lifted.** No drop shadows or blur. Separate surfaces with tone and 1px hairlines.
- **Square everything.** No border radius, except a 2px softening on the focus outline. Irregularity lives in the drawn motifs, never in the type or layout.
- **No chips, pills or tag badges.** Use a ruled ledger (definition list with hairline rows).
- **Screenshots shown whole.** No crop, no frame chrome, on a strip of the second field, named by host beneath.

**Pattern**
- **One Tile.** Every pattern surface uses the same mirrored tile at one size. To fit a layout, change the tile count (keep it even). Never redraw the tile or add other motifs.

**Links and interaction**
- **Hover** is shown by thickening the underline (1px to 3px), not by changing colour.
- **Focus** outline is 2px with a 3px offset, and switches to the darker indigo on the light field.
- **Reduced motion** is honoured; the pattern field is static.

**Accessibility floor.** WCAG 2.2 AA: text contrast at least 4.5:1, everything keyboard reachable, user font size respected.

**Content honesty** (from `PRODUCT.md`). No invented testimonials, client logos, metrics or artwork. Unfinished work shows as an honest gap ("Next project: in progress"), not filler.

## 3. What is portable and what is project-specific

Carry over:
- The method: a named thesis ("the starch resist, the build is the dye"), an own-world palette, a short list of named rules, and an explicit Do's and Don'ts list.
- The rules in section 2, adapted to the new project's palette.
- The three-file shape: design doc, JSON sidecar, per-surface brief.

Specific to this site:
- The adire tile, its hand-drawn geometry and its mirroring logic (`src/components/AdirePattern.tsx`, `resist.ts`).
- The palette values, the Lagos and hiring-manager context, and the voice.

## 4. Changes after the Impeccable work (not part of it)

Made later on two branches, so another project may want to know about them:
- `next-tailwind` and `next-chakra` rebuild the site on Next.js with Tailwind v4 and Chakra UI v3.
- Both add a colour mode toggle at the top right of the header. Dark remains the default and the designed look. Light mode is a negative of the design (cloth ground, indigo as the second field, indigo lines on cloth for the pattern). It is not described in `DESIGN.md` yet.
- `PRODUCT.md` still lists Vite in its stack, and the surface brief still points at `src/App.tsx`. Update both on the Next.js branches.
- An unmerged `fix/site-review` branch holds separate accessibility and performance fixes (header visible while focused, native popover mobile menu, decorative patterns hidden from screen readers, screenshot dimensions, build-time prerender). Those are not in either rebuild yet.
