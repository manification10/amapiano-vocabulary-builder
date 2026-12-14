# Amapiano Vocabulary Builder: MVP Design

Status: draft for review
Author: Ananya Paul
Date: 2026-12-13

## 1. Summary

Amapiano Vocabulary Builder is a video-first dictionary of Amapiano steps and vocabulary. Each entry is a term (a step, move, or scene word) that gathers clips from multiple creators, plus optional timestamped breakdowns of those clips so a learner can see exactly which moment matters.

The content comes primarily from TikTok because that is where the steps are demonstrated, named, and remixed first. The product is a curation layer on top of those videos: it does not rehost or download them, it credits the creators, and it makes the knowledge searchable and teachable.

The project uses the standard genre spelling "Amapiano" throughout. Common variants and misspellings stay as search aliases, not alternate brand names.

## 2. Problem and insight

Someone sees a dance on TikTok and wants to learn it. They can find dozens of clips, but:

- The clip is 15 to 60 seconds, often a loop, with no explanation.
- The same step has different names and spellings across creators.
- The useful moment is a few seconds inside the clip, not the whole clip.
- No single source shows the step from enough angles, tempos, or people to actually learn it.
- Searching "amapiano dance" returns a flood of unrelated or low-quality results.

The insight: the vocabulary is created and negotiated on TikTok, but no one maintains the dictionary. A small, curated, timestamped index is more useful than another feed.

## 3. Target users

Primary:

- Beginner and intermediate dancers who want to learn a specific step.
- Fans who hear a step name and want to know what it means.
- Dancers preparing for a social, class, or competition who need a quick reference.

Secondary:

- Creators who want a canonical link for a step they popularized.
- Teachers and choreographers building lessons.
- Writers and researchers documenting Amapiano culture.

MVP is for readers, not contributors. Contribution becomes a first-class flow after the content model proves itself.

## 4. Product principles

1. Video first. Every entry must earn its place with clips, not just a definition.
2. Multiple voices. A published step needs demonstrations from at least two creators, so the entry is not one person's style.
3. Show the exact moment. Timestamps and clips are the differentiator, not long prose.
4. Credit is non-negotiable. Creator handle and a link to the original are part of every video card.
5. Embed, never rehost. No downloaded videos, no re-uploads, no stripped watermarks.
6. Low-friction curation. Adding a video should take one command and a few fields.
7. Mobile first. Most traffic will arrive from a phone, often from a link in a bio or a chat.
8. Honest uncertainty. Definitions are descriptive, sourced from clips, and easy to correct.

## 5. Core concepts and terminology

- Term: canonical dictionary entry. Examples: a dance step, a style, a production element, a scene word. Each term has one canonical slug and any number of aliases.
- Video: a public TikTok clip. Stored as a URL plus cached metadata (creator, caption, thumbnail, duration).
- Clip: a range inside a video that demonstrates a term. A video can have many clips and can demonstrate many terms.
- Breakdown: the ordered set of clips for a term, plus optional written walkthrough notes. This is the "eventually" feature; the data model supports it from day one, the UI ships in M2.
- Creator: the TikTok account that posted a video. Deduplicated by handle.
- Focus: what a clip teaches, for example footwork, arms, full body, variation, partner interaction, styling, transition, or a music cue.

Terms are typed by category:

- dance-step (the default, e.g. a named move)
- style (a subgenre or regional flavor)
- production (e.g. log drum, shaker patterns, chord voicing)
- slang (scene vocabulary)
- culture (history, places, scenes)

## 6. Data model

Content lives in the repository as versioned files. Git is the database for the MVP: review happens in pull requests, the build validates every reference, and the whole dictionary can be rebuilt from source.

### 6.1 Term

File: `src/content/terms/<slug>.md`

```yaml
---
name: Bhenga
aliases: [bhenga dance]
category: dance-step
status: published        # draft | published
difficulty: 2            # 1 to 5, with a rubric in CONTRIBUTING.md
summary: One sentence definition.
origin: Optional region or scene note.
tags: [footwork, challenge]
related: [bacardi]
sources:
  - label: Source title
    publisher: Publisher
    date: 2026-12-13
    url: https://example.com/source
videos:
  - label: Short video label
    platform: tiktok
    url: https://www.tiktok.com/@creator/video/7234567890123456789
    creator: "@creator"
    note: Optional context or caveat.
---
Longer notes, caveats, and history in Markdown.
```

Rules:

- `slug` comes from the filename and never changes once published. Aliases cover renames.
- `summary` is at most 200 characters.
- A published entry needs at least one credible source. Phase 1 seed entries use three.
- `videos` is optional in Phase 1 and holds links only. Phase 2 moves video records into the separate collection below.
- Phase 1 seed dance-steps aim for at least two links from different creators. Phase 2 enforces active-video coverage.
- Difficulty rubric is defined once, so 2 means the same thing across entries.

### 6.2 Video

File: `src/content/videos/<platform>-<videoId>.yml`

```yaml
---
platform: tiktok
url: https://www.tiktok.com/@creator/video/7234567890123456789
videoId: "7234567890123456789"
creator: "@creator"
creatorName: Creator display name
caption: Original caption, trimmed.
postedAt: 2026-11-02
durationSec: 27
thumbnail: https://...   # cached oEmbed thumbnail
terms: [bhenga]
status: active           # active | unavailable | removed
clips:
  - start: 3
    end: 9
    term: bhenga
    focus: footwork
    note: Weight stays low, right foot leads.
---
Optional curation notes, not shown publicly.
```

Rules:

- `videoId` is unique across the repository.
- `url` must parse to the same video id and a public TikTok video URL.
- Each clip has `0 <= start < end <= durationSec`.
- Every `terms` and `clips[].term` value must reference an existing term slug.
- A video can be attached to several terms, but each clip teaches one term.
- Overlapping clips are allowed, but validation warns when they overlap without a distinct focus.

### 6.3 Creator (M2)

File: `src/content/creators/<handle>.yml`

```yaml
---
handle: "@creator"
displayName: Creator display name
profileUrl: https://www.tiktok.com/@creator
region: Optional
notes: Optional
---
```

Until M2, creator data is denormalized into videos. Deduplicating creators later makes "browse by creator" and attribution pages clean.

### 6.4 Why separate term and video files

A video can demonstrate several steps, and a step needs videos from several people. Nesting videos inside terms would duplicate the same TikTok record and let the copies drift. Separate files with explicit references keep one canonical video record and make validation possible.

## 7. Content pipeline from TikTok

### 7.1 Constraints

- There is no general-purpose, keyless TikTok search API. Scraping search results is brittle and against the platform's terms.
- Discovery therefore uses public web search, creator profiles, and links people share. The agent may assemble a candidate list, but a human curates the final set and verifies every URL before it enters the repo.
- TikTok oEmbed (`https://www.tiktok.com/oembed?url=<video-url>`) is public and keyless. In practice it may return only the embed HTML, not the author, title, or thumbnail. Treat every metadata field as best effort and require manual confirmation before publishing.
- The official Display API requires app registration and user authorization. It is not worth it for an MVP.
- Videos get deleted, made private, or region locked. Metadata must be cached and the UI must degrade gracefully.
- Downloading and rehosting videos is not acceptable for this product.

### 7.2 Curation flow (M1)

1. Discovery: find a candidate through web search, a creator profile, a shared link, or a tip. Copy the share URL.
2. Runs `npm run curate -- <url>`.
3. The script fetches oEmbed metadata, derives `videoId`, and writes a draft YAML file with `status: draft`.
4. Curator fills in `terms`, timestamps, focus, and notes in the editor.
5. Curator runs `npm run validate` and opens a pull request.
6. CI runs the same validation plus a production build. A human review checks attribution, definition quality, and duplicate terms. Merge publishes on the next deploy.

The script never downloads media. It only stores URL and metadata. If oEmbed fails, the curator can create the YAML by hand.

### 7.3 Breakdowns (M2)

Breakdown data is the `clips` array plus optional walkthrough prose. A clip is a human annotation: "0:03 to 0:09, footwork, weight low, right foot leads." The MVP ships the data and displays timestamp chips. M2 adds the dedicated breakdown view.

AI assistance is allowed for drafting metadata (caption cleanup, suggested tags, transliteration), but not for inventing steps or timestamps. A human confirms every clip.

### 7.4 Keeping it going

- A weekly curation session: add 5 to 10 videos, promote drafts that now have enough coverage.
- A "needs video" list: published terms with fewer than two creators, and draft terms with no clips.
- A submission issue template so viewers can paste a link without learning the repo.
- Later: a reviewer role and a lightweight submission form that opens a PR on the contributor's behalf.

## 8. Delivery phases and current scope

The project ships in phases. The current build is Phase 1 only.

### Phase 1: glossary (current build)

- Terms with aliases, category, short definition, origin, notes, and cited sources.
- Static pages, search and category filters, and an about page.
- 10 to 15 sourced seed entries, with verified video links where available. Links only; no embeds yet.
- Build-time schema validation, CI build checks, and PR-based contributions.

### Later phases

- Phase 2: video-backed entries, creator credit, clip timestamps, breakdown view, curation CLI.
- Phase 3: momentum and origin profiles, lineage, and cross-training bridges. See `docs/requirements/momentum-and-origin.md`.
- Phase 4: submissions, review roles, takedown workflow, learning paths, and recommendations.

### In scope for the full MVP

- Static, mobile-first site with home, term pages, category and tag browse, creator browse (M2), about, and search.
- 20 to 30 curated entries at launch, mostly dance steps plus a five-term production and slang glossary, each with at least one video, and the top 10 with at least two creators.
- TikTok embeds behind a click-to-load facade, with thumbnail, creator, caption, and original link.
- Timestamp chips per video, with clip focus and notes.
- Build-time validation and a working contribution flow via pull requests.
- Attribution and takedown policy.

### Out of scope for the MVP

- User accounts, voting, comments, and saved lists.
- Automated TikTok search or bulk scraping.
- Hosting or transcoding video.
- AI pose analysis or automatic clip detection.
- Native mobile apps.
- Multi-platform ingestion. The schema keeps a `platform` field so YouTube or Instagram can be added later.
- Monetization.

## 9. Architecture and stack

Proposed stack: Astro, TypeScript, a small hand-written CSS layer, Astro content collections with Zod schemas, and a static build. Tailwind is deferred until the component surface justifies it.

Why:

- The content is the product, and Astro is content-first: Markdown and YAML in, fast static HTML out, minimal JavaScript.
- SEO and share cards matter for a dictionary. Static pages with real content beat a client-rendered SPA.
- No backend is needed for reading, so hosting is cheap and simple.
- Zod gives one schema for both authoring and CI validation.
- Search starts as a client-side filter over a small build-time index. A static search index such as Pagefind can replace it when the glossary grows.
- The interactive parts (video facade, clip chips, filters) are small islands, not the whole app.

Rejected alternatives:

- Next.js: more moving parts and a server we do not need yet. Revisit if moderation, accounts, or a submission API arrive.
- Plain React SPA: simplest to start, worst for sharing, SEO, and cold-start performance.
- A database-backed CMS: solves a scale problem we do not have, and hides content from review.

Proposed layout:

```
src/
  content/
    terms/
    videos/
    creators/        # M2
  components/
  layouts/
  pages/
    index.astro
    terms/[slug].astro
    browse/[category].astro
    tags/[tag].astro
  lib/
    schema.ts
    tiktok.ts
scripts/
  curate.ts
  validate.ts
docs/
  design.md
```

Data flow is build-time: content files are validated, term pages query related videos and clips, Pagefind indexes the output, and the deploy uploads static files. No runtime database, no server secrets.

Deploy target: GitHub Pages, as a project site at `https://manification10.github.io/amapiano-vocabulary-builder/`. The Astro config uses that base path, and all internal links must be relative or prefixed with `import.meta.env.BASE_URL`. A custom domain can replace it later without changing the build.

## 10. UX flows

### Term page

1. Name, aliases, one-line summary, category, difficulty, tags.
2. Video grid, ordered by curation score. Each card shows thumbnail, creator, caption, and clip chips.
3. Clicking a clip chip expands the note and scrolls to the embedded video.
4. Optional walkthrough section with numbered notes.
5. Related terms and "seen in these styles" links.

### Home

Search, featured terms, recently added, and category shortcuts. Mobile: one column, sticky search, large tap targets.

### Browse

Category pages, tag pages, and creator pages. Each is a filtered list of terms, not a raw video feed.

### Video card behavior

TikTok's official embed is used after an explicit click on the thumbnail. Before that, no third-party requests are made. The original link is always visible, and a broken embed falls back to the thumbnail plus link.

Note: TikTok embeds do not expose a reliable seek-to-timestamp API. M1 shows timestamp chips and notes next to the embed; the viewer scrubs manually. M2 can investigate a custom preview for curation use only, but the public site will not rehost video. This limitation is stated in the UI rather than hidden.

## 11. Validation and contribution

`npm run validate` checks:

- Schema conformance for every term, video, and creator file.
- Unique term slugs and unique video ids.
- TikTok URL shape and id consistency.
- Clip ranges within duration and `start < end`.
- All term references resolve.
- Aliases are unique across terms.
- Published dance-steps have at least two creators with active videos.
- Required attribution fields are present.
- No binary media files are committed.

CI runs validate, build, and a link check on the generated site. `main` is protected: pull request, passing checks, one review.

Contribution docs:

- `CONTRIBUTING.md`: add a term, add a video, add a breakdown, style and tone.
- Pull request template: checklist for attribution, link, timestamps, and accuracy.
- `CONTENT_POLICY.md`: embedding, credit, takedown, minors, respectful language, and no rehosting.

## 12. Rights, attribution, and safety

- Only public videos are embedded, through the official embed. Rights stay with the creator.
- Every card shows the creator handle, a link to the original, and the original caption where useful.
- No downloads, no re-uploads, no watermark removal, no audio extraction.
- Takedown: a public issue template and a policy page. Removals are honored promptly; the video record is marked removed and the term page degrades to other clips.
- Minors appear in much dance content. The site embeds public posts without commentary about individuals and honors removal requests without argument.
- No personal data collection beyond privacy-friendly aggregate analytics, if any.
- Tone: descriptive and respectful. No "authenticity" policing and no dunking on creators.

## 13. Milestones

M0: design (this PR)

- Design doc reviewed and merged.

M1: foundation

- Astro scaffold, schemas, validation script.
- Home, term page, category and tag browse, search, about.
- 3 seed terms with at least 2 videos each, 10 videos total, embeds and clip chips.
- Deploy preview and production deploy.
- Done when the build passes, the site is usable on a phone, and a second person can add a term by following CONTRIBUTING.md.

M2: breakdowns and curation

- Dedicated breakdown view with clip timeline and focus filters.
- `curate` CLI with oEmbed lookup and draft generation.
- Creator pages and privacy-friendly analytics.
- 15 more terms; published terms reach two creators.
- Done when adding a video takes one command plus editing a few fields.

M3: community

- Issue-based submissions, PR template, review checklist.
- Takedown workflow and policy page.
- "Needs video" dashboard generated at build time.
- Done when a stranger can submit a working link without help.

M4: learning

- Learning paths by difficulty and style.
- "Learn next" recommendations from related terms.
- Optional second platform if the audience asks for it.

## 14. Success metrics

- 20 to 30 published terms in the first month, with 60 percent having two or more creators.
- 60 percent of videos have at least one clip annotation.
- Search returns the right term for its name and common misspellings.
- Mobile largest contentful paint under 2.5 seconds on a mid-range phone.
- Curation cycle: a new video can go from link to merged PR in under 15 minutes.
- Qualitative: a beginner can learn a step from one term page without leaving the site.

## 15. Risks and mitigations

- Videos disappear or region lock. Cache metadata, mark unavailable, keep at least two creators per published step, and show the original link.
- Rights and platform terms. Embed only, credit visibly, publish a takedown policy, and never rehost.
- Curation bottleneck. One-command drafts, templates, weekly batches, and later issue submissions. Do not automate judgment.
- Taxonomy drift and duplicate names. Canonical slugs, aliases, a review step, and a "merge terms" note in CONTRIBUTING.md.
- Definition accuracy. Multiple creators per term, show sources, invite corrections, and avoid claims the clips do not support.
- Scope creep into a social app. Milestones and non-goals are explicit. Accounts and feeds are not MVP.
- Spelling drift in search. Keep common misspellings as aliases in search and content metadata; canonical names use the standard genre spelling.
- TikTok embed fragility. Click-to-load facade, thumbnail fallback, original link, and a periodic availability check.

## 16. Decisions

Resolved on 2026-12-13:

1. Launch vocabulary: dance steps plus a five-term production and slang glossary.
2. Audience: beginner dancers first, with definitions a fan can still understand.
3. Seed content: the agent researches candidate terms and videos through public web search, verifies each source and video URL, and presents a shortlist. A human approves before anything is published.
4. Stack: Astro 5 static site with TypeScript and a small hand-written CSS layer. Tailwind is deferred.
5. Deploy: GitHub Pages as a project site, with a custom domain as a later option.
6. Name and spelling: Amapiano Vocabulary Builder; use the standard genre spelling everywhere, with common misspellings as search aliases.
7. Repo visibility: public from day one.
8. Immediate build: glossary only. Terms, definitions, sources, and verified video links ship first; embeds, breakdowns, momentum profiles, and origin profiles are phased.

Still open:

- Custom domain timing and name.
- Who besides the owner reviews content PRs.

## 17. Appendix: candidate seed terms to verify

These are research leads, not definitions. Each must be confirmed with credible sources before publishing. Video links are added where verified.

Phase 1 published seeds:

- Dance steps and challenges: Pouncing Cat, Mnike, Bhebha, Kilimanjaro, Tshwala Bam.
- Styles and scene words: Amapiano, Bacardi (Bacardi ya Pitori), sgija (a subgenre, not a step), yanos.
- Production vocabulary: log drum.
- Common mix-up: Bhenga is a Gqom dance from Durban, not Amapiano. It is published as a culture entry so learners do not mislabel it.

Remaining candidates: Dakiwe, Zekethe, soulful, tech, groove, shaker, piano chords, bassline.

The first curation session should confirm spelling, aliases, sources, and which clips actually teach the move. Anything ambiguous stays in draft. The glossary phase ships definitions, sources, and video links first; embeds, clips, and momentum profiles come later.
