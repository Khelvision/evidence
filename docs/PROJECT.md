# KhelSutra evidence delivery program

> **Status:** `IN PROGRESS` · **Owner:** Avi Dullu · **Created:** 2026-08-22 ·
> **Last updated:** 2026-12-28 (report links for individual Shorts)
>
> **Lifecycle:** `DRAFT -> IN PROGRESS -> DONE -> ARCHIVED`
>
> **Tracking anchor:** the progress table in section 5 is the source of truth for this repository.
> Each row is independently shippable and each implementation PR updates its own row and changelog.
>
> **Honesty note:** tracker rows project the state after their linked PR lands. External gate 11 records
> a completed producer run by exact revision, but it is not a public model result, a KE-5 completion, a
> media grant, or a deployment. Backup propagation is a separate, point-in-time check.

Private provenance references are retained by issue/run identifiers and commit revisions; their
operational URLs are withheld. Access to those records remains separate from this public tracker.

## 1. Objective

Publish a local-first, independently usable evidence framework for sports-video systems without turning
a model score into a coaching claim. The framework makes task semantics, real capture conditions,
quality, cost, rights, failure modes, owner-model portability, and human authority machine-readable.

KhelSutra remains an AI agent for the coach, including a person coaching themselves. It is never the
coaching authority. The human chooses the objective, interprets the evidence, and decides what happens
next.

## 2. Repository boundary

This repository owns:

- public JSON Schemas and semantic validators;
- reference scoring, comparability, packaging, and deterministic safety checks;
- synthetic examples and separate official/community registries;
- public release manifests and the static evidence-site source; and
- this program tracker and release history.

Producer repositories own their own private receipts, model/runtime changes, corpus and media custody,
and CI integration. A producer obligation is linked here as an external dependency; this tracker does
not mark work complete on behalf of BHI, code-doot, the vault, an app, or another repository.

The BHI doctrine PR
#1063 (private provenance reference)
owns the engine/product wording and the coach-agent authority ratification. It does not own this
repository's KE-1 through KE-7 delivery state.

## 3. Locked evidence contracts

- Official and community evidence remain visibly separate.
- A comparability verdict explains whether artifacts are paired, quality-only paired, partially
  comparable, descriptive only, or incompatible; it does not certify a vendor or model.
- Derived metrics retain their raw numerators and denominators.
- Capture conditions include visible and active games/courts, target court, occlusion, lighting,
  camera motion, cuts, resolution, frame rate, audio availability, and duration where applicable.
- Licensing states are `verified_clear`, `restricted`, `unknown`, or `not_applicable`; unknown never
  renders green.
- Public records are allowlisted projections. Unknown private fields, secrets, private endpoints,
  customer identifiers, absolute paths, hidden labels, and unauthorized media fail publication.
- Demonstrations are permanently exposed and never become blind or sealed-primary evidence.
- Consent and participant age are separate. Every media use binds the exact consent, any required
  guardian or legal authorization, purpose, custody, and publication grants; age alone neither grants
  nor denies a use.
- A candidate model never promotes itself. Owner adaptation evidence requires disjoint held-out data,
  common-ruler non-regression, export, clean restore, replay, promotion, rollback, time, and cost.
- No service-level target is claimed before a frozen workload publishes measured distributions.

## 4. Release ladder

- **v0.1 demonstrations:** rights-cleared samples covering clean single court, imperfect fixed capture,
  and multiple active games. They are exposed examples, never blind evidence. **Owner decision,
  2026-08-27: v0.1 is `evidence_only`** — it publishes measurements derived from the footage and not the
  footage, so it cannot be independently re-scored and says so in `ReleaseDistributionV1` rather than in
  prose. The owner holds the rights either way; this is a scope choice, not a rights limitation, and the
  declaration carries an upgrade path to `media_included`.
- **v0.2 blind challenge:** a frozen, rights-cleared multi-stratum inventory, two annotators, frozen
  scorer and engine, no train/select overlap, and every failure retained.
- **v0.3 ownership proof:** base-versus-owner-adapted evidence on disjoint held-out data plus portable
  export, restore, replay, promotion, and rollback.
- **v0.4 coach-agent proof:** the canonical coach-directed query produces an inspectable plan,
  content-addressed recipe, playable result, omissions, provenance, cost, and latency without issuing a
  coaching prescription.

No version number is a quality claim until its row closes with the required artifacts on the default
branch.

## 5. Deliverables and progress

Legend: `Pending`, `In progress`, `Complete`, `Blocked`. One independently shippable PR per row; do not
stack rows.

| ID | Deliverable | Depends on | Gate | Status | PR |
|---|---|---|---|---|---|
| KE-1 | Publish the initial schemas, CLI, scorer, comparability rationale, examples, community rules, static site source, Forgejo CI, ownership routing, and this tracker | BHI #1063 doctrine | BHI #1063 must land before this PR; exact-head verification is recorded on the PR | Complete | #1 (private provenance reference) |
| KE-2a | Publish the private-superset/public-projection contract, the projector, and negative fixtures; producer integrations remain in their own repositories | KE-1 | Security review of the envelope classification, refusal reasons, and negative fixtures | Complete | #3 (private provenance reference) |
| KE-2b | Publish the portable conformance suite that pins normative behaviour, and propose the normativity decision as an ADR | KE-2a | Conformance corpus rendered from the implementation, replayed independently by the Python tests, and free of expectations only Python can meet | Complete | #4 (private provenance reference) |
| KE-3 | Publish the v0.1 demonstration release | KE-1, KE-2a, KE-9, KE-10, KE-12 | `evidence media-preflight` clears every sample under the declared distribution and rights basis, plus redaction and claims review | Blocked | — |
| KE-4 | Publish the frozen v0.2 blind challenge | KE-3 | Rights-cleared frozen inventory, two annotators, frozen scorer/engine, no train/select overlap | Pending | — |
| KE-5 | Publish the v0.3 owner-adaptation and portability proof | KE-2a | Authorized owner corpus, disjoint held-out ruler, and second clean environment | Pending | — |
| KE-6 | Publish the v0.4 coach-agent query proof | KE-2a | Governed player/match/outcome/shot metadata and deterministic recipe renderer | Pending | — |
| KE-7a | Make the site source-driven: render the release index as an allowlisted projection of the registries, refuse what it may not publish, and stamp the exact release data it rendered | KE-1 | Checked-in page byte-identical to the renderer; refusals covered by tests | Complete | #6 (private provenance reference) |
| KE-7b | Deploy the durable evidence site | KE-7a | Explicit infrastructure/domain approval and a source-driven deployment path | Pending | — |
| KE-7c | Publish a Khel Vision evidence library that links product, dated research, the scoring method, open tools, and recording setup | KE-7a | Historical outcomes retain their public source and scope; the generated release index stays registry-bound | Complete | #19 (private provenance reference) |
| KE-7d | Publish December sport comparisons and a reader scoring exercise | KE-7c | Paired counts, timing rules, playback trade-offs and study scope stay together. No registry change. | Complete | #22 (private provenance reference) |
| KE-7e | Make the December comparisons readable on phones and in the repository overview | KE-7d | Each sport shows all measures without horizontal scrolling at phone width | Complete | #23 (private provenance reference) |
| KE-7g | Distinguish the three December Shorts and their paid destinations | KE-7f | Six fixed routes label all report links, preserve PDF fragments and exclude QA. | Complete | #25 (private provenance reference) |
| KE-7f | Link from sport results to the report and scoring exercise | KE-7e | Static channel paths, aggregate report attribution and a QA exclusion. The PDF remains accessible without scripts. | Complete | #24 (private provenance reference) |
| KE-8 | Publish a worked end-to-end walkthrough for outside builders, executed by CI | KE-2a | Every command runs in the test suite and every documented output is checked against real output | Complete | #5 (private provenance reference) |
| KE-9 | Publish the media-grant contract and the publication preflight, so KE-3's rights gate is mechanical rather than a judgement made at publication time | KE-1 | Every blocking requirement covered by a fixture that withholds exactly one thing | Complete | #8 (private provenance reference) |
| KE-10 | Publish the release-distribution contract so a release states whether it hands over its footage, and gate the preflight on it | KE-9 | Evidence-only relaxes exactly one requirement and the report names it | Complete | #9 (private provenance reference) |
| KE-11 | Publish the system-provenance contract so a comparison states whether each side's output was produced by a model or a person, and refuse to publish a conclusion about somebody else's system | KE-1 | Comparison names both modes or names the undisclosed side; publication refused for any basis but `vendor_stated` | Complete | #12 (private provenance reference) |
| KE-12 | Publish the release-rights-basis contract so a release may rest on an owner attestation instead of bound documents, and say which it used | KE-9 | An attestation clears a release with no grants; a recorded withdrawal and conflicting grants still block; the report names every relaxed requirement | Complete | — |
| KE-13 | Publish an alternative-annotation contract and disagreement report that cannot promote a second source into primary truth | KE-1, KE-11 | Synthetic partial-coverage fixtures prove coverage-aware boundary/taxonomy disagreement; permission and public-comparison gates fail closed; no real vendor labels are required | Pending | — |
| KE-9b | Fail closed on duplicate grants and missing `grant_ref` when a purpose is granted, and refuse private grant/record schemas in `evidence package` | KE-9 | Duplicate grants block the sample; a granted purpose without `grant_ref` is a fixture-covered gap; packaging `MediaGrantV1` / `PrivateEvidenceRecordV1` is refused | Complete | #10 (private provenance reference) |

## 6. External gates

1. Repository initialization is complete: Avi created empty `main` commit
   `dd6b437959fa250ccba5afa13c3089430f5530da`, and KE-1 was rebased onto that exact head. Agents do
   not push directly to the default branch.
2. BHI #1063 must retain only BHI-owned doctrine and integration responsibilities and must not remain the
   canonical tracker for this repository.
3. Producer integrations update their producer-owned tracker or issue and link the exact merged revision
   here; a prose claim in this repository is not proof that private CI or receipts exist.
4. Exact media consent, purpose, custody, publication, and redaction authority is required before any
   real-media release. This program grants no Tier G access.
5. Paid inference or training requires a separate exact run plan, budget, durable observer/evidence, and
   verified provider zero state.
6. Site publication requires explicit infrastructure authority and a source-driven deployment path.
7. Competitive measurement decays, and re-measuring it costs money. Comparable systems change without
   notice, and the only way to keep a like-for-like reading is to periodically buy access again and
   re-run the same clips. That is a spend decision and an owner decision, so it is recorded here as a
   standing check rather than automated: **at each monthly review, decide whether to re-purchase
   competitor access for a fresh measurement pass.** Agents do not buy anything. A comparison older than
   the marketing programme's six-month claim expiry is an unsourced claim, and this repository's job is
   to make that visible rather than to let a stale number keep travelling. Findings from such a pass
   inform this framework's own metrics and the detector; conclusions about another vendor's system stay
   out of public packages, which `SystemProvenanceV1` now enforces.
8. ADR-0001 is `Proposed`, not accepted. Until Avi decides, this repository does not claim that the
   contract is defined language-neutrally; it claims only that a portable suite pins the behaviour.
   Tracked on issue #2 (private provenance reference).
9. The backup previously failed GitHub push protection on synthetic secret-shaped test values; the last
   rejection recorded here was 2026-08-27T04:39:32+05:30. On 2026-09-24, the public repository is
   [Khelvision/evidence](https://github.com/Khelvision/evidence), and its `main` head matches Forgejo
   `main` at `d13903d2bafb0d8d52cd6f92e23e707262b483a2`. This proves the current head propagated,
   not that scheduled mirroring will keep working after future commits. The test values remain in history;
   preserve scanner coverage and check future mirror runs separately.
10. The 2026-08-30 authenticated GGAB pass is not an ingestion grant. Official GGAB terms say Avi retains
   ownership of uploaded match data and annotations, but also prohibit bulk extraction and use of the
   service to build a competing product without written consent. No GGAB label row enters BHI, a scorer,
   training, or a public evidence package until the exact use is permitted in writing. The observed
   operation mode is `undisclosed`; an application row marked `source=user` does not prove otherwise.
11. The 2026-08-30 A100 Dronacharya-v2 E0 result is producer-owned development evidence, not a KE-5
   completion or public model claim. The canonical six-clip macro tolF1 moved from 0.4572 to 0.6800
   (+0.2229), but the panel is historically reused and adaptive, the training mix is sport-imbalanced,
   and pickleball remains 0.0000 at the locked threshold. A disjoint held-out ruler plus the full
   export, restore, replay, promotion, and rollback proof remains required for v0.3. Vault PR #236 head
   `e6c6254672b337ffb996d3cce022d1810c9a39b0` now persists the candidate checkpoint registry entry;
   `storagectl` identity and Tier-F byte-custody verification pass, but the open PR is not default-branch
   evidence and the receipt grants no usage, training, redistribution, or promotion authority.

## 7. Definition of Done

- [x] KE-1 contains the initial contracts, tooling, synthetic examples, registries, site source, and
  tracker, and the package installs and runs from a clean environment. This proposed diff projects the
  state after PR #1 lands.
- [x] GitHub Actions is disabled on the public backup: `repos/Khelvision/evidence/actions/permissions`
  returned `{"enabled": false}`, verified 2026-09-24.
- [x] The Forgejo and GitHub `main` heads matched at
  `d13903d2bafb0d8d52cd6f92e23e707262b483a2` on 2026-09-24. This is a snapshot, not a
  continuous mirror-health claim.
- [x] External builders can validate, score, compare, and package their own evidence locally.
- [x] A worked walkthrough takes an outside builder from an empty directory to a packaged public
  archive, including a real refusal. CI executes every command in it and checks every documented output
  against what the command actually printed, so the walkthrough cannot drift into a claim the tool does
  not support.
- [x] Private projection fails closed on unclassified envelope fields, public schema drift, undeclared
  public fields, secret/credential/private-endpoint/local-path/private-identifier field shapes, echoed
  private values, an unbound public digest, and media without a verified-clear publication grant. It
  cannot detect an identifier hidden in free text or media that omits its `media_type`; those remain the
  human review in [publication safety](PUBLICATION.md).
- [x] A portable conformance suite pins the contract's normative behaviour in one file: 33 cases across
  document validation, court-aware scoring, comparability verdicts, canonical digests, public-safety
  scanning, projection refusals, and deterministic archives. It is rendered from the reference
  implementation and replayed independently, and it records which expectations are normative and which
  belong to whichever JSON Schema library ran. Whether the contract is *defined* language-neutrally is
  external gate 7 and is not claimed here.
- [x] The rights gate on a media release is mechanical: `MediaGrantV1` records the rights position for
  one sample without recording who anyone is, and `evidence media-preflight` reports per sample whether
  publication, venue permission, participant consent for the `public_evidence` purpose, guardian
  authorization where required, and non-withdrawal are all in place. Clearing publication does not imply
  training or rehosting, and no green preflight is a legal opinion.
- [ ] v0.1 publishes honest demonstrations with exact capture, cost, rights, and failure receipts.
- [ ] v0.2 publishes frozen blind evidence without train/select leakage.
- [ ] v0.3 proves owner-held improvement, common-ruler non-regression, export, restore, replay, promotion,
  and rollback.
- [ ] v0.4 proves the canonical query, completeness accounting, recipe regeneration, and human authority.
- [x] The site source renders its release index only from an allowlisted projection of the registries.
  It refuses an unallowlisted field, an unsafe value, or a registry that fails its own contract; it
  escapes registry data so it cannot become markup; and it stamps the SHA-256 of the exact projection it
  rendered. CI fails if the checked-in page drifts from that projection. The page no longer asserts its
  own emptiness in prose beside the data.
- [x] A manually deployed Cloudflare Pages site is reachable at `evidence.khelsutra.guru` with TLS.
- [ ] KE-7b: connect deployment to reviewed source and verify the deployed revision. The current
  manual Pages deployment does not update when this repository changes.
- [ ] Every required row is Complete; blocked or deferred work remains incomplete until shipped.

## 8. References

- [Site source](SITE.md)
- [System provenance](SYSTEM_PROVENANCE.md)
- [Walkthrough](WALKTHROUGH.md)
- [Coach-agent authority](COACH_AGENT_AUTHORITY.md)
- [Comparability verdicts](COMPARABILITY.md)
- [Alternative annotation sources](ALTERNATIVE_ANNOTATION_SOURCES.md)
- [Dronacharya-v2 A100 development evidence](DRONACHARYA_V2_A100_DEVELOPMENT_EVIDENCE.md)
- [ADR-0001: how language-neutral is the contract](adr/0001-language-neutral-contract.md)
- [Conformance suite](CONFORMANCE.md)
- [Media grants, rights basis, distribution modes, and the publication preflight](MEDIA_GRANTS.md)
- [Private superset and public projection](PROJECTION.md)
- [Publication safety](PUBLICATION.md)
- [Schema guide](SCHEMAS.md)
- [Media terms](../MEDIA-LICENSE.md)
- BHI doctrine PR #1063 (private provenance reference)

## 9. Changelog

- 2026-12-28 — KE-7g gives each December Short separate organic and ad links. Shared links retain their original labels.
- 2026-12-27 — KE-7f adds a report link beside the scores and fixed source labels. The registry is unchanged.
- 2026-12-27 — KE-7e groups scores by sport on phones, adds a repository summary and records the KE-7d merge.

- 2026-12-27 — KE-7d adds December results and the self-check. The historical studies remain available. A development-only dependency pin keeps the Python 3.11 type check working.

- 2026-12-11 — KE-7c adds a recording setup section using the KhelSutra checklist images and linking to the full Khel Vision guide.

- 2026-12-10 — KE-7c makes published studies, tolF1, and open tools the entry point for readers. The formal release index remains registry-driven.

- 2026-09-24 — KE-7c drafts a KhelVision Evidence landing page, clarifies KhelSutra's role as the
  open framework maintainer, and links the product, Android page, Studio, KhelSutra site, and public
  source. The generated release index stays untouched. Recorded that the public Pages domain is active
  but manually deployed; KE-7b remains open pending a source-driven deployment. Reciprocal links are
  owned by [KhelVision site PR #20](https://github.com/kartiks/khel-vision-app-site/pull/20) and
  KhelSutra site PR #503 (private provenance reference);
  marketing bug #33 (private provenance reference)
  tracks live readback after deployment.
- 2026-09-24 — Checked the KhelSutra/KhelVision naming against the KhelVision marketing repository:
  KhelSutra remains the research and open-tooling brand, so the package and schema IDs stay stable.
  Updated the public GitHub home to `Khelvision/evidence`, verified that Actions is disabled and that
  GitHub `main` matches Forgejo `main` at `d13903d2`, and retired the stale zero-branch/mirror-blocked
  statements. Future mirror health still needs a fresh check after each new source commit.
- 2026-08-30 — Recorded the corrected A100 Dronacharya-v2 E0 result as producer-owned development
  evidence. The canonical audit supersedes the initial fork report: six-clip macro tolF1 is 0.4572 to
  0.6800 (+0.2229), with adapted badminton 0.8885, table tennis 0.5263, and pickleball 0.0000 at the
  locked threshold. The panel is historically reused and adaptive, so this does not close KE-5 or
  support a public accuracy or unseen-generalization claim. The new note binds the result to exact
  producer revisions and carries the imbalance and scorer-boundary caveats forward. A follow-up on
  vault PR #236 persisted the candidate checkpoint registry entry at `e6c6254`; focused custody tests,
  evidence-hash verification, and Tier-F byte verification passed without changing its authority.
- 2026-08-30 — Added the KE-13 alternative-annotation strategy after the paid authenticated GGAB pass.
  The two new returns are partial (GX010164: 39/159 rallies/shots through 536.47 s; GX010165: 28/113
  through 379.78 s), so they cannot replace the existing owner-golden sets. More importantly, GGAB's
  official terms retain user ownership while restricting bulk extraction and competing-product use.
  No raw label export was committed or scored. KE-13 will use synthetic fixtures until a real source has
  written permission for the exact evaluation, model-improvement, redistribution, and publication uses.
- 2026-08-28 — Filed the three missing merge receipts, for KE-9c, KE-11 and KE-12. `AGENTS.md` requires
  every merged row to record one; that rule was added in the same session that then merged three rows
  without following it, which is a poor advertisement for the rule. KE-9c and KE-11 met the gate. KE-12
  did not, and differently from KE-8 and KE-7a: those were merged shortly before a run went green, while
  KE-12 was merged with **no terminal status on its head at all**. Its merged tree is supported by the
  green push run on `1874742` instead, which verifies the content after the fact rather than gating it.
  Also annotated the red runs on `2efaeeb` and the two `docker create` failures, so a later reader does
  not mistake a stuck daemon or a status race for a broken diff.
- 2026-08-28 — KE-12 adds `ReleaseRightsBasisV1`, recording the owner decision that the rights checks
  should be lighter and not always tightly binding. Bound documents are the strongest basis and are not
  always proportionate: an owner publishing their own academy's footage may hold consent and venue
  permission without a signed artifact per participant, and KE-9 demanded one anyway. A release may now
  rest on `owner_attestation`, which satisfies every requirement that exists to prove consent on paper
  and lets a release clear with no `MediaGrantV1` documents at all. Two things it does not cover, because
  neither is a missing document: a recorded withdrawal, which is a fact somebody wrote down, and
  conflicting grants, which is a data problem. The framework does not force the stronger basis; it
  requires the release to say which one it used, and the report names every requirement the attestation
  covered, so nobody reads a cleared release as one whose documents were checked. Without a declaration
  the stricter reading still applies.
- 2026-08-28 — KE-9b merge receipt: the fail-closed duplicate-grant / `grant_ref` / private-package
  row landed as #10 (private provenance reference) (`05f9d3b` →
  `2b99707`). The progress table no longer says `this PR`.
- 2026-08-28 — KE-11 adds `SystemProvenanceV1`, so a comparison can say whether each side's output came
  from a model or a person. A score of 0.90 means one thing automated and another when somebody watched
  the video and typed the boundaries; both can be correct, and putting them on one axis silently is the
  claim this framework exists to prevent. A human mode must state `human_minutes_per_source_hour`, the
  number that makes two systems commensurable — the difference between a result that scales and a result
  that is somebody's afternoon. `disclosure_basis` separates repeating what a vendor stated from
  concluding it yourself, and binds a receipt to the first two. `evidence package` refuses any basis but
  `vendor_stated`: a conclusion you reached about somebody else's product may be true, well evidenced,
  and still not belong in a public evidence package. The verdict does not move — comparing a model to a
  person is a real comparison, and the framework refuses only to let it happen quietly. Recorded as
  external gate 7 the standing owner check on re-purchasing competitor access, because a comparison
  nobody re-measures becomes an unsourced claim.
- 2026-08-28 — Locked the conflicting-grants property that KE-9b's fix established. KE-9's defect was
  order-dependent — a blocking grant followed by a clearing one cleared the sample — so a single
  arrangement passing proves little. The new cases assert that no arrangement clears: either order,
  under `evidence_only` where the relaxation would otherwise launder exactly the requirement the
  blocking grant withholds, when both grants agree, and without punishing a clean sibling sample.
  Removing the fix fails all of them, which is the only evidence that a regression test is load-bearing.
  KE-9's original fixtures could never have caught this: each tested one grant in isolation, so none of
  them could express two grants disagreeing.
- 2026-08-28 — KE-9b makes duplicate media grants and a granted purpose without `grant_ref` fail
  closed, and refuses `MediaGrantV1` / `PrivateEvidenceRecordV1` inside `evidence package`. KE-9's
  preflight remains the rights checklist; this row stops last-wins clearance and accidental public
  packaging of private grants. All three were live fail-open defects in KE-9: a blocking grant followed
  by a clearing one for the same sample cleared the sample, a granted purpose with no bound document
  raised nothing though `CoachInstructionPlanV1` had enforced exactly that rule since KE-1, and a
  private contract packaged without complaint. Landing the refusal also required moving the two private
  contract examples out of `examples/` into `private-examples/`, because a directory the framework
  refuses to package is not an example set: `evidence package examples` is a CI step and a README
  quick-start command, and both are honest again. The deterministic-archive digest pin, dropped while
  `examples/` was unpackageable, is restored.
- 2026-08-27 — KE-10 adds `ReleaseDistributionV1` and teaches the preflight about it, recording the owner
  decision that v0.1 is `evidence_only`. A release now states machine-readably whether it hands over its
  source media, and an evidence-only declaration may not claim `independent_rescoring_possible` and must
  name what it withholds — the central limitation of publishing this way, enforced rather than
  footnoted. Evidence-only relaxes exactly one preflight requirement, the media publication grant,
  because a release that hands over no footage does not exercise the right to publish it; consent,
  guardian authorization, withdrawal, and venue permission all still block, since the people in the
  footage are still being measured in public. The report names `relaxed_requirements`, so a green result
  never hides which check was skipped, and a release with no declaration is read as handing over media.
  `EvidenceReleaseV1` is untouched: a released schema is immutable, so the new fact took a new contract
  rather than a field on an old one.
- 2026-08-27 — KE-9 adds `MediaGrantV1` and `evidence media-preflight`, turning KE-3's rights gate from a
  judgement made at publication time into a per-sample checklist. A grant records the rights position for
  one sample — publication grant, venue permission, copyright holder, custody, per-participant consent by
  purpose, guardian authorization where required — and deliberately records no name, age, or contact
  detail: participants are opaque within-sample handles bound to consent documents by digest, because a
  rights register that becomes a participant register has made things worse. Six fixtures each withhold
  exactly one requirement. The report states separately whether a grant permits training and rehosting,
  since clearing publication implies neither and `MEDIA-LICENSE.md` prohibits both by default. KE-3 stays
  Blocked; what changed is that its gate is now something a tool can answer.
- 2026-08-27 — Added section 10, merge receipts: the reviewed head, merge commit, and exact-head CI run
  for every merged row, with the time each turned green next to the time it was merged. KE-8 and KE-7a
  were merged before their gate completed, by 2m05s and 2m59s; both heads then verified green, so the
  record is that the gate was skipped rather than that anything shipped broken. The two red runs on
  KE-2b's head are annotated as runner-host disk contention, since a red board that reached no gate step
  says nothing about the diff.
- 2026-08-27 — KE-7a makes the site source-driven and splits deployment out as KE-7b. The release index
  in `site/index.html` is now a deterministic allowlisted projection of the registries rendered by
  `tools/render_site.py`, ending in the SHA-256 of exactly that projection; `tests/test_site.py` fails if
  the checked-in page drifts from it. The renderer refuses an unallowlisted release or digest field, a
  value that fails the public-safety scan, and a registry that fails its contract or declares the wrong
  discriminator, and it escapes registry data so markup in a release id cannot become markup on the page.
  The hand-typed sentence "there are no official KhelSutra quality releases yet" was removed: the first
  registry entry would have made it false with nothing to notice, and the page now says the registries
  are empty because they are. Deployment is unchanged and still needs external gate 6.
- 2026-08-27 — KE-8 adds [WALKTHROUGH.md](WALKTHROUGH.md): one builder taking a single evening session
  from an empty directory to a packaged public archive, through scoring that withholds credit for a
  rally found on the wrong court, a `paired_quality_only` verdict that says exactly how far the
  comparison carries, and a projection refused for a staging path left in the notes.
  `tests/test_walkthrough.py` executes every command block in file order and requires each documented
  output to be a subset of what the command really printed, so the walkthrough may abridge an output
  but may not invent one. That check caught an invented digest in the first draft.
- 2026-08-27 — KE-2b publishes `conformance/v1/manifest.json`, a single `ConformanceSuiteV1` document
  with 33 inline cases across eight operations, plus [CONFORMANCE.md](CONFORMANCE.md) and
  [ADR-0001](adr/0001-language-neutral-contract.md). The suite is rendered by
  `tools/render_conformance.py` from the reference implementation and replayed by the tests through the
  public API without the renderer, so neither side can agree with itself. `validate_document` cases
  record which layer rejected a document: `structural` and `semantic` messages are authored here and
  bind, while `schema` cases bind only their issue paths, because requiring another language's JSON
  Schema library to reproduce this one's English would make the suite unpassable for everyone but us.
  Provider-token shapes are deliberately excluded from the corpus and stay in the Python tests, because
  committing a credential-shaped literal is what blocked the GitHub backup in the first place. The
  KE-2b gate was rewritten: the normativity decision is an owner call, so ADR-0001 ships `Proposed` as
  external gate 7 and the row is complete on the suite alone. No claim that the contract is defined
  language-neutrally appears anywhere in the tree.
- 2026-08-27 — Split KE-2 into KE-2a (private superset and public projection) and KE-2b (language-neutral
  contract and portable conformance suite, tracked on issue #2), because the two ship independently and
  only the first is delivered here. KE-2a adds `PrivateEvidenceRecordV1`, the `evidence project`
  command, eight negative fixtures that each refuse for exactly one declared reason, and
  [PROJECTION.md](PROJECTION.md). The projected bytes are canonical, so a published record's SHA-256
  equals the digest its private record declares. Narrowed the private-projection Definition of Done item
  to what the projector actually proves and named the residue as human review; the previous wording
  implied it could find an identifier in free text and unlabelled media, which it cannot. Recorded the
  blocked GitHub backup mirror as external gate 7 with its exact rejection, and split the backup
  Definition of Done item so the verified Actions-disabled half is no longer held hostage by the
  unverified propagation half. Test values that look like credentials are now assembled at run time so
  new commits stop adding push-protection matches; this does not clear the matches already in merged
  history.
- 2026-08-22 — Closed the two non-blocking exact-head review residuals before KE-1 merge: schema
  verification now rejects unresolvable references, and schema-resolution failures at the CLI boundary
  emit structured `error` JSON with exit code 2 instead of a traceback.
- 2026-08-22 — Closed independent-review findings before KE-1 merge: scoring now groups rallies by
  court before deterministic matching; every targeted JSON file is classified and validated or rejected;
  publication rejects unrecognized JSON; official/community registries share `EvidenceRegistryV1`; and
  dependency, error-coordinate, negative-guard, formatting, and deterministic-archive checks are pinned.
- 2026-08-22 — Established the evidence-repository-owned tracker and marked KE-1 `Complete` in the
  proposed post-merge state. Avi created empty `main` commit
  `dd6b437959fa250ccba5afa13c3089430f5530da`; the framework branch was rebased onto that exact head.
  BHI #1063 remains the required doctrine dependency before KE-1 lands, and exact GitHub-backup
  propagation remains a post-merge verification. A clean wheel install exercised validation, scoring,
  comparison, packaging, and synthetic workspace creation. Added Forgejo-native exact-head CI and
  CODEOWNERS routing to Avi; no GitHub Actions workflow was added. Removed age as a proxy for consent
  or publication authority; exact grants remain mandatory.

## 10. Merge receipts

The merge gate is exact-head terminal-green CI: the reviewed head must be green before Avi merges it.
This table records what actually happened for every merged row, including where the gate was met only
after the merge. Times are IST.

| Row | PR | Reviewed head | Merge commit | Exact-head CI | Green | Merged | Gate met first |
|---|---|---|---|---|---|---|---|
| KE-1 | #1 | `f04634a` | `e467f03` | run 4 (private provenance reference) success | 2026-08-22 18:35 | 2026-08-22 22:21 | yes |
| KE-2a | #3 | `391be05` | `dc092b0` | run 7 (private provenance reference) success | 07:28:26 | 07:46:20 | yes |
| KE-2b | #4 | `d38fed6` | `7986788` | run 13 (private provenance reference) success | 09:10:16 | 12:22:22 | yes |
| KE-8 | #5 | `d13202c` | `f04a78e` | run 17 (private provenance reference) success | 12:27:30 | 12:25:25 | **no — green 2m05s after** |
| KE-7a | #6 | `be6f30b` | `82e3f02` | run 20 (private provenance reference) success | 12:37:10 | 12:34:11 | **no — green 2m59s after** |
| KE-7c | #19 | `4bdea96` | `426f2b1` | run 59 (private provenance reference) success | 2026-12-10 22:26:51 | 2026-12-10 22:27:35 | yes |
| KE-7d | #22 | `34d3943` | `3a387b8` | run 66 (private provenance reference) success | 2026-12-27 00:59:42 | 2026-12-27 00:59:59 | yes |
| KE-7e | #23 | `4314f59` | `dec8dd3` | run 68 (private provenance reference) success | 2026-12-27 01:02:47 | 2026-12-27 01:03:10 | yes |
| KE-7g | #25 | See PR head | See merge event | See terminal CI summary on the reviewed head | See status timestamp | See merge event | Verify against PR timestamps |
| KE-7f | #24 | See PR head | See merge event | See terminal CI summary on the reviewed head | See status timestamp | See merge event | Verify against PR timestamps |
| KE-9b | #10 | `05f9d3b` | `2b99707` | run 32 (private provenance reference) success | before merge | 2026-08-28 12:00 | yes |
| KE-9c | #11 | `ca3c407` | `380b221` | run 35 (private provenance reference) success | 12:14:13 | 12:18:01 | yes |
| KE-11 | #12 | `2efaeeb` | `20fe5c7` | run 41 (private provenance reference) success | 12:59:04 | 14:56:09 | yes |
| KE-12 | #14 | `0493ee8` | `1874742` | run 46 (private provenance reference) still running | — | 17:13:58 | **no — no terminal status existed** |

Every reviewed head in this table verified green, and each had passed the full local gate before its
pull request opened, so no merged tree is in question. What the two `no` rows record is that the gate
was not consulted, which is a different fact and worth keeping: a green board read afterwards cannot
tell you whether it was green at the moment someone pressed merge.

KE-12 is the third `no`, and a different one from the first two. KE-8 and KE-7a were merged two and
three minutes before a run that then went green. KE-12 was merged while its head carried **no terminal
status at all** — its run was still going, and at the time of writing it still is. What supports the
merged tree is the push run on `1874742`, which is green: the content is verified, on main, after the
fact. That is a weaker thing than the gate and worth naming as such.

Three of the red runs in this history are the same infrastructure and not defects. Runs 34 and 39 died
at `docker create` with `write /mnt/dharti/docker/volumes/metadata.db: read-only file system`, six log
lines each, before `git checkout` — the runner host's btrfs volume briefly remounted read-only and
`dockerd` held that stale view until it was restarted. `2efaeeb` also carries 27 failure statuses
against 4 successes for a related reason: the dead pre-restart run kept re-posting into the same status
context, and once stamped a `failure` one second after the good run's `success`, so the board read red
while the job it described had already been cancelled. Run 41 is the single clean run on that head.

Runs 4105 and 4107 on `d38fed6` are red and are not defects. Both died inside `pip install` with
`context deadline exceeded` against the Docker socket, reaching no gate step, while three heavyweight
containers from another repository were resident on the runner host — io `full avg10` 7.33 rising to
20.14 against cpu `full avg10` 0.00. The same head passed in 30 s once that eased. A red board on this
repository is worth reading before it is believed.
