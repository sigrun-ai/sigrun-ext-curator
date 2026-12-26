## [0.7.3] - 2026-12-26

### Changed

- The settings schema keeps its `x-sigrun-*` keywords: they are merged into pi-schema's `Annotations` interface, so the schema reads exactly as its JSON does with no cast, and `Static<>` still describes the settings object.
- Every schema is built with pi-schema instead of TypeBox. pi-durable 1.5.0 dropped TypeBox for its own library, and 1.12.0's tool and published-hook contracts are typed through `JsonSchema` and validated with pi-schema's `compile`, so the host no longer carries a compatible TypeBox copy. No behaviour change: objects stay open, and the emitted JSON Schema keeps the same shape apart from pi-schema's own rendering of a literal union (`{ enum }` where TypeBox wrote an `anyOf` of consts). `typebox` is no longer a dependency.

## [0.7.2] - 2026-12-26

### Changed

- pi-durable 1.12.0, pi-ai 1.12.0 and chord 1.12.0, with the declared peers moved to `~1.12.0` and the dev pins to `1.12.0` — the shape a 1.12.0 host requires, since its loader quarantines an extension whose declared peer excludes the running host and treats pi-durable as an EXACT host module.
- The dev toolchain moves with the family: TypeScript 7.1.2 and vitest 5.1.2.

## [0.7.1] - 2026-12-13

### Fixed
- The fake host in the tests satisfies the host contract core 0.23.0
  added (`spillHints`), so the typecheck passes again. No runtime change.

## [0.7.0] - 2026-11-24

### Changed

- pi-durable 1.6.0 (and the chord 1.6.0 it pulls in). chord moved `Context`,
  `Draft`, `JsonValue` and `copyJson` off its root into
  `@earendil-works/chord/context`, `/delta` and `/json`, so imports point
  there; a tool's `execute()` may now return a `ToolPark` instead of a
  result, so callers that annotate or read a result handle the union.
  The declared `@earendil-works/*` peers are raised to `~1.6.0`, which is
  what makes this release installable under a 1.6.0 host.

## [0.6.4] - 2026-11-19

### Fixed
- A digest whose watched view showed no turns at all (an empty first
  frame) was dropped as "no owner-authored turns", discarding its queued
  hints; it now stays queued for the next pass.
- An owner turn carrying only attachments (no typed text) no longer reads
  as "no owner-authored turns": the digest names the attachments and the
  review runs, so the hints queued with it are not dropped.

## [0.6.3] - 2026-11-17

### Fixed
- Loop 2 drops queued digests with no owner-authored turns and clears their
  hints. Cron/job inputs have no human author, so retrying them could never
  produce a digest. Recurring jobs are re-queued normally after each run.

### Changed

- The `@sigrun/shared` peer becomes an open floor (`>=0.20.0`) instead of a
  version-line chain (decisions C5); 0.20.0 is the first published line
  carrying `typedText`/`entryAttachments`/`isUserInput`, `accessOf`, and the
  blocks/notices/views surface this extension imports. `check-manifest`
  enforces the same floor. No runtime change.

## [0.6.2] - 2026-11-15
- The @sigrun/shared peer gains the 0.20.2 line (companion to
  sigrun-core 0.20.2, second re-cut of 0.20.0). No runtime change.

## [0.6.1] - 2026-11-15
- The @sigrun/shared peer gains the 0.20.1 line (companion to
  sigrun-core 0.20.1, the re-cut of 0.20.0). No runtime change.

## [0.6.0] - 2026-11-15
- Recognise `sigrun.user` input entries (attachments recorded on the
  entry): digests classify them as user turns via the shared
  `isUserInput` helper, and a user turn contributes its typed text —
  not inline attachment bodies — to the review input.
- Peer floors: `@sigrun/shared` gains 0.20.0, `@sigrun/sigrun`
  >= 0.20.0 (companion to sigrun-core 0.20.0).

## [0.5.1] - 2026-11-15
- The curator's settings become SYSTEM-wide with per-user overrides
  (`x-sigrun-overridable` on every key): the My Settings page shows the
  same five keys with a "Use system setting" checkbox; existing per-user
  files keep working as overrides. `readSettings` resolves the declared
  handle's `effective(user)`. Requires sigrun >=0.19.1 (the 0.19.0 tag
  was cut against an uncommitted tree and never published).

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0] - 2026-11-11

### Added
- The idle-model setting declares the chat model kind, and every curator
  setting now has a title for generated settings forms.

## [0.3.5] - 2026-11-08
- CI: grant actions: read to the release workflow (the release-test skip lookup). No code change.

## [0.3.4] - 2026-11-08

### Changed

- Clicking a review in the change feed opens the review page instead of
  undoing it; undo is an explicit **Undo review** button in a callout with a
  confirm. The review page lists the review's changes (learned-store rows
  open the skill in core Skills; overlay rows explain they open from Skills),
  shows the undone state with a pointer back to Skills, and a deep link older
  than the recent changes keeps its undo. `undoReview` now requires the
  `review` view param (the notice's Undo action is unchanged). The restore
  path requires sigrun core with the Skills restore fix (core 0.11.2).

## [0.3.3] - 2026-11-07

## [0.4.0] - 2026-11-09

### Changed

- Settings are declared as a JSON Schema (user schema) via
  `host.settings.declare` and rendered as generated forms on the extension's
  settings page; the hand-written settings parser is gone. Raises the
  `@sigrun/sigrun` peer floor to the settings-rework core.
- peer pi-durable/pi-ai/chord ~1.5.0 (requires sigrun 0.11.0).

## [0.3.2] - 2026-11-06

### Added
- `curator-tick` now carries a description ("The curator's idle pass: every 15 minutes it reviews
  learned skills and memory for each user."), shown as its subtitle in the Jobs view (requires
  sigrun core with `JobSpec.description`).

### Fixed
- `test/fake-host.ts` implements the host members core 0.9.0 added (`jobs.activeRun`/`isJobRun`,
  `models.complete`, `declineInteraction`, `decisions.*`) — the release typecheck's 2 documented
  pre-existing errors, which first blocked a release here (the v0.3.1 tag burned on them; 0.3.1
  never reached npm).
- Loop-2 digest reviews: served targets' read tools join the digest
  allow list (the same merge loop 1's fork reviews made), so a digest
  review of the knowledge target can call `knowledge_find` and the
  find-before-creating de-dup guidance is achievable on that path.

## [0.3.0] - 2026-11-04
### Changed

- The post-review "Learned: …" notice moved from the conversation's
  ambient record to sigrun's core per-user notices: `notify` posts one
  keyed notice (`review:<reviewId>`) through `host.notices.post` with
  an **Undo** extension action (the new `noticeActions.undoReview`
  factory handler, behind a confirm prompt) and a **Review** navigate
  action to the curator view. The view's undo now clears the notice by
  key; the per-user notices ledger file is gone (core's notice store
  owns durability). The `curator.notice` ambient kind stays declared
  while the tick's one-time sweep clears pre-move ambient notices
  (marker `notices-migrated.json` per user).

## [0.2.0] - 2026-11-03
### Changed

- The curator view follows core Skills: the learned-skills and overlays
  sections are gone (the core `core/skills` view owns them), replaced by
  a "Skills" page action that navigates to the Skills tab. The view keeps
  the review feed, the pause switch, and the memory targets.
- The feed is git-backed: entry ids are commit SHAs, `actor` includes
  `outside` (rendered "outside sigrun"), undo groups key on the newest
  commit of a review, and a deep-linked `review` param filters the feed
  (paging up to three feed pages to find older reviews). Undo resolves
  the group sha back to the review id before dispatching; a failing undo
  is a named action error, never a thrown action.

## [0.1.1] - 2026-11-03
### Fixed
- Curator questions about your skill notes now open their own conversation
  instead of landing in your latest one; unanswered questions no longer
  accumulate. Questions asked before this version stay answerable where they
  were asked.
- A review in flight is no longer cancelled by a re-rendered conversation
  view; only genuinely new activity on the parent aborts it.

## [0.1.0] - 2026-11-02
### Added
- Scaffold: the `createCurator` factory (the loader contract) declaring the
  `curator` extension, the `curator-tick` job over the `curator.tick` task,
  the `/learn` command, the `curator.notice` ambient kind, the
  `curator.overlay-question` interaction kind, the curator view surface, and
  per-user settings (`enabled`, `paused`, `idleModel`, `threshold`,
  `dailyRuns`) read with defaults.
- Loop 2: the idle maintenance pass — the `curator.tick` task running one
  resumable pass fragment per fired tick (a durable per-user step cursor
  under a 5-minute self-deadline), the eligibility gate (quiet user, no
  full pass in 24h, first-run grace), and the deterministic steps:
  archiving skills unused for 30 days (pinned and job-referenced spared)
  and reaping overlays orphaned for 30 days; overlay drift detection
  queues changed upstreams for re-check.
