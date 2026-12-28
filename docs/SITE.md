# Evidence site source

The site has two kinds of content and treats them differently.

**Prose is authored.** The doctrine, the boundary statement, and what evidence must show are written by
hand and reviewed like any other copy.

**The release index is generated.** Everything between the generated markers in `site/index.html` is a
deterministic allowlisted projection of `registry/official.json` and `registry/community.json`:

```bash
python tools/render_site.py
```

`tests/test_site.py` fails if the checked-in page differs from that projection, so the page cannot claim
a release the registries do not carry — nor keep claiming there are none once they do.

That distinction is the point. Before this, the page asserted "there are no official KhelSutra quality
releases yet" as hand-typed prose sitting next to the data. The first registry entry would have made the
sentence false, and nothing would have noticed. It is now rendered *from* the registry, so an empty
registry is why the page says the registry is empty.

## What the renderer refuses

| Refused | Why |
|---|---|
| a release reference carrying a field outside the allowlist | a field nobody allowlisted is a field nobody reviewed |
| a `digest` object carrying anything but `algorithm` and `value` | the same rule, one level down |
| any projected value that fails the public-safety scan | the site is a publication surface like any other |
| a registry that fails `EvidenceRegistryV1` or declares the wrong `registry` | official and community separation is structural, not filename-deep |

Registry values are HTML-escaped, so a release id or media type containing markup renders as text rather
than becoming part of the page.

## The release data digest

The generated block ends with the SHA-256 of the canonical projection it rendered — sorted keys, no
insignificant whitespace. A reader can recompute it from the registries and confirm the page shows
exactly that data and nothing else. It moves when the registry data moves, and only then.

It is a digest of the *release data*, not of the repository. Binding the deployed page to a source
revision belongs with the source-driven deployment path tracked as KE-7b.

## Recording setup

The [Khel Vision recording guide](https://marketing.khelvision.com/capture) holds the full visitor guidance.
The Evidence Library embeds the same WebP files used by the [KhelSutra capture checklist](https://khelsutra.guru/capture).
Keep those public image URLs stable so a replacement there updates the library without a separate asset upload.

## Current publication state

The page is publicly reachable at [evidence.khelsutra.guru](https://evidence.khelsutra.guru/)
through a manually deployed Cloudflare Pages project. The custom domain and TLS are active. The Pages
project is not connected to this repository, so a source change or merge does **not** update the live
page automatically. KE-7b remains open until publication is source-driven and the deployed revision
can be verified. Compare the live page with a reviewed source revision before calling any copy change
published.

## Report sources

Use the fixed paths in `site/_redirects` with `#results` to land at the comparison.
These Pages rewrites keep one canonical document. Group successful HTML entries by
request path in Cloudflare. Exclude `/qa` and automated tests. Use `/qa#results` for
manual checks. PDF links carry a single public source label or the QA exclusion.
The label identifies the link used, even if someone shares it elsewhere. It cannot
establish a unique visitor or a read. Keep the plain PDF URL available without scripts.

Use these paths on the Evidence Library host. Append `#results` to open the scores.
The two columns distinguish the link used, even when both show the same video.

| December 2026 Short | Organic | Reserved for ads |
|---|---|---|
| Badminton · ptemSYbbWjQ | /yt-badminton1 | /ad-badminton1 |
| Table tennis · ugaUAHYHiTU | /yt-tt1 | /ad-tt1 |
| Pickleball · u4X-HPG5TV0 | /yt-pickleball1 | /ad-pickleball1 |

Keep each path attached to that video. Add future paths to the marketing Worker
allowlist before publishing the matching rewrites and script. Shared profile and
explainer links remain unattributed to any individual Short. Without JavaScript
the unlabelled download still works. For a live test append `?qa=1` before the fragment.
Run `node --test tests/report-links.test.mjs` to check the paths and PDF anchors.
