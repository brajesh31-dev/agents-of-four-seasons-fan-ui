# Distribution and original-code boundaries

## Baseline and intended separation

The baseline repository contains the complete illustrated source gallery: 25 chapter folders, 26 HTML pages including the gallery, 26 WebP images and source metadata. Root source package name is @brajesh31-dev/agents-of-four-seasons-fan-ui. Individual source manifests use @brajesh31-dev/fourseasons-<slug>. In the baseline, the files allowlists deliberately include source artwork and the legacy offline verifier expects it.

Those full-source manifests are **not** approved code-only distribution artifacts. No public npm submission, public package availability, public release or registry access is implied by their existence. Actual npm staging is deferred; do not run registry login, upload, publish or external distribution procedures based on this document.

## Candidate code-only artifacts

A separately reviewed distribution may include original runtime JS/CSS, truthful source-derived type-only contracts, applicable licenses, and code-focused documentation. Inspect each exact path for franchise-specific content and provenance. The first almanac runtime uses named seasonal characters, so its eligibility must be reviewed independently rather than inferred from the other chapters. Any unverified rights-sensitive runtime or content must remain source-only until reviewed.

Exclude from code-only archives:

- Existing fan-inspired WebP art and any copied or unverified illustration, character depiction, official asset or media.
- Source gallery HTML/CSS/JS that embeds or depends on gallery art, display texts or unreviewed franchise content.
- Any component markup or metadata containing unreviewed fan artwork, character identifiers or third-party branding.
- Secrets, credentials, logs, temporary browser artifacts, registry configuration and generated screenshots.
- Any new dependency or path that is not explicitly reviewed and included in the allowlist.

Do not copy the full-source folders recursively into a distributable archive. Separate copyright scope from technical package contents. The original-code MIT grant does not establish rights to franchise-related material.

## Validation of a prepared archive

When a maintainer has approved an exact code-only artifact for local preparation:

1. Record the source commit, approved component scope, manifest identities and path allowlist.
2. Inspect every archive entry, verify absence of artwork and unapproved file types or content, and compare original code bytes to the reviewed source.
3. Install only from the local archive into a clean temporary consumer directory with scripts disabled and offline operation. Never resolve an unresolved package from an unauthorized substitute registry.
4. Verify installed runtime and documentation paths and test local interactions against separate authorized fixture markup/assets. Confirm installed JS/CSS bytes match the reviewed archive; never silently fall back to source runtime for a package claim.
5. Record exact artifact digest, version and verified outcomes; stop if any file is out-of-scope. Clean temporary files after verification.

A package name alone does not mean it is available. Once an actual approved archive path exists, a local install may use `npm install --offline --ignore-scripts /path/to/reviewed-archive.tgz`. This is a conditional local usage example, not an executable archive location or instruction to publish.

## Registry and release gates

Do not infer permission from source manifest names or local pack success. npm submissions are deferred. GitHub package/release distribution, if separately approved, must use code-only verified artifacts and actual visibility checks. Do not alter protections or publish outside the approved scope. Source gallery Pages may include already authorized source references; that artifact is separate from the original-code registry archive.

See [NOTICE](../NOTICE.md), [RELEASE](RELEASE.md) and [TESTING](TESTING.md).


## Audited local original-code preparation

The independent code-only roster is in [source-audit.json](../tools/source-audit.json). The 24 eligible controls have original JS/CSS with no required media URL; the Season Leaf Almanac runtime stays source-only because it depends on a fan-inspired image and named franchise characters. The original source-gallery manifests are private, and no gallery HTML, artwork or illustrative media is copied into the new archives.

Build and verify (local, offline archive installs; no registry submission):

```sh
node tools/build-seasons-code-packages.mjs --source . --output /tmp/seasons-code-only
node tools/verify-seasons-code-packages.mjs --source . --output /tmp/seasons-code-only
```

The three variants produce 75 archive files (24 controls and umbrella per destination): GitHub Packages under `@brajesh31-dev`, prepared public npm organization `@brajesh31-dev` and personal `@brajesh31`. The verification tests every installed JS/CSS byte, the actual exports and reproducible evidence. Component selector declarations stay in the source documentation. Packages contain original runtime JS/CSS plus the applicable license and generated consumer instructions; they are not custom elements, React components or standalone illustrated demos. The user deferred all public npm submissions and no reservation claim is made.

## Verified release and package evidence

The code-only release from exact source target `976dae63a5f7a62dca01bea87cd4ec2d3f603695` is live in GitHub Packages. All 25 public packages and 25 individually named prereleases (24 controls and umbrella) have been verified together with 75 release attachment hashes and sizes. The [exact inventory](STAGING-INVENTORY.md) records the package names, archive digests, source/installed test counts and 50 prepared public npm archives that have **not** been submitted. Direct CDN testing remains deferred. The original 25-control gallery and its fan-inspired artwork are separate from the code-only distribution.
