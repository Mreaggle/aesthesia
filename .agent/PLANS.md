# Aesthesia — Executable Plan

This ExecPlan is the living implementation record for the canonical repository.

## Objective

Publish the international home of Aesthesia: five complete books of _The Aesthesiad_, the complete structured pantheon and relationships, English canon with foundational Brazilian Portuguese localization, an accessible static Astro site, art assets or explicit fallbacks, automated validation, and GitHub Pages publication.

## Workstreams

- [x] Read workspace instructions and image-generation workflow.
- [x] Establish the writable `aesthesia/` Git repository and canonical directory structure.
- [x] Configure Astro, strict TypeScript, schemas, linting, formatting, testing, PWA, print/export, and deployment.
- [x] Write and validate Books I–V (prologue, 8–12 cantos, epilogue, at least 6,000 English words each).
- [x] Build the complete pantheon, individual pages, graph, chronology, messengers, twelve rites, glossary, and institutional texts.
- [x] Complete English public content and required pt-BR localization.
- [x] Save the art style bible and final prompts for every deity, book, and requested scene.
- [x] Generate and correct Aesthesia, Psyche, and Eros, freeze the 12th–14th-century master direction, and complete every requested image below the USD 7 threshold.
- [x] Implement the home, reader, encyclopedia, manuscript-style graph, chronology, gallery, glossary, rites, search, reading settings, RSS, sitemap, offline support, and accessible responsive navigation.
- [x] Add governance, contribution, security, conduct, dual licenses, templates, CI, and Pages workflow.
- [x] Run prohibited-language audit, data validations, lint, typecheck, unit tests, Playwright, link checks, and production build.
- [x] Commit and publish `Mreaggle/aesthesia` with the `The First Illumination` release after remote authentication became valid.

## Acceptance Checks

- Every deity has complete metadata, a route, links, alt text, prompt, and either a generated WebP or an unmistakably labeled fallback.
- Every relationship endpoint exists and uses an allowed type.
- Every book carries continuous narrative and all requested literary and metadata elements.
- Public prose contains none of the prohibited methodological framings or health promises.
- English is complete; pt-BR includes interface, official names, glossary, summaries, and institutional pages.
- The site needs no backend or secret and remains keyboard-accessible, printable, responsive, and reduced-motion aware.

## Progress Log

- 2026-08-04: Loaded local RTK and image-generation rules.
- 2026-08-04: Root `.git` was an empty read-only mount; created the actual repository at `/home/aesthesis/aesthesia`.
- 2026-08-04: GitHub credentials were present but invalid. Remote publication remains pending a final authenticated attempt.
- 2026-08-04: Parallel work began for Books I–II, Books III–V, and pantheon/localization/art-prompt data.
- 2026-08-04: Completed five books, 61 deities (including the Six Foundations), 85 relations, 18 chronology events, 12 rites, and foundational pt-BR localization.
- 2026-08-04: User refined the art direction. Repainted the validation trio, froze authentic Romanesque/early Gothic manuscript illumination, and generated all 71 final images in PNG and WebP.
- 2026-08-04: Migrated the implementation to Astro 7 and Node 22. Production dependency audit reports zero vulnerabilities.

## Verification Log

- 2026-08-04: Formatting and ESLint passed.
- 2026-08-04: Astro strict type/content check passed with zero errors and zero warnings.
- 2026-08-04: Pantheon, relationship, translation, book, generated-art, alt-text, and prohibited-language validators passed.
- 2026-08-04: Vitest passed all 3 data/canon tests.
- 2026-08-04: Production build generated 77 static pages and the link audit passed.
- 2026-08-04: Playwright passed all 4 desktop/mobile navigation and localization tests.
- 2026-08-04: npm production and complete dependency audits reported zero vulnerabilities.

## Publication Log

- 2026-08-04: Created the public `Mreaggle/aesthesia` repository and pushed three organized implementation commits.
- 2026-08-04: Configured the requested description and repository topics.
- 2026-08-04: Public CI completed successfully.
- 2026-08-04: Enabled GitHub Pages through Actions; build and deployment completed successfully at `https://mreaggle.github.io/aesthesia/`.
- 2026-08-04: Prepared the `The First Illumination` release from the verified final tree.

## Localization Continuation

- [x] Diagnose the PT-BR selector as a landing-only route with English global navigation.
- [x] Make the shared layout locale-aware and preserve the equivalent route when switching languages.
- [x] Add localized book index and reader routes while identifying the authoritative English text.
- [x] Add complete PT-BR pantheon routes and translated entity metadata.
- [x] Add localized routes for rites, chronology, gallery, glossary, messengers, about, and contributions.
- [x] Extend translation validators and Playwright coverage.
- [x] Re-run formatting, type checks, tests, build, and link audit.
- [x] Deploy the localization correction and verify the public routes.

### Localization Verification

- 2026-08-04: Added 75 localized routes, bringing the static build from 77 to 152 pages.
- 2026-08-04: Verified 61 aligned PT-BR pantheon records, 12 localized rites, and 18 localized chronology events.
- 2026-08-04: ESLint, Prettier, Astro check, all four unit tests, production build, and internal-link audit passed.
- 2026-08-04: All six Playwright cases passed on desktop and mobile, including route-preserving language switching.
- 2026-08-04: CI and GitHub Pages deployment passed for commit `240dddc`; the localized deity route returned HTTP 200 with Portuguese content.

## Canonical Renaming: Anthrax

- [x] Audit every occurrence and asset using the former name and slug.
- [x] Replace the divine name with Anthrax across canon, data, translations, exports, and metadata.
- [x] Rename the canonical slug, portrait assets, and saved art prompt to `anthrax`.
- [x] Add regression validation requiring the canonical Anthrax record.
- [x] Re-run the complete verification suite.
- [x] Publish the canonical correction and verify both language routes.

### Anthrax Verification

- 2026-08-04: Confirmed zero occurrences of the superseded name in the working tree.
- 2026-08-04: Verified 61 entities and 85 relationship edges after changing the canonical slug to `anthrax`.
- 2026-08-04: Formatting, lint, Astro check, four unit tests, 152-page build, link audit, and six desktop/mobile Playwright tests passed.
- 2026-08-04: CI and Pages deployment passed for `d607892`; both Anthrax routes returned HTTP 200, while the superseded route returned HTTP 404.
