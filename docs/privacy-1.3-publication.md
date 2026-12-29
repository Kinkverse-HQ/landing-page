# Privacy policy 1.3 — publication handoff

Scope approved by Valentin on 9 December 2026: [Odoo 3068, message 151359](https://odoo.unstaticlabs.com/odoo/project.task/3068).

Only the EN/FR privacy text changes. No change to eligibility, learning, consent collection or the Wizard is included.

## Audience measurement and session recordings

Added on 28 December 2026. The text used to say that sessions are not recorded and that analytics wait for an opt-in. Neither was true: PostHog and Sentry record part of the visits, and the measurement starts with the page. The owner chose to describe what happens and to keep the recordings.

## Member notice

None for this version. The product owner decided it on 29 December 2026.

## Still open

The Article 6/9 basis, recorded eligibility/consent coverage, DPIA and lineage/model retention remain separate open work in Odoo 3068 / Kinkverse issue 804. This text does not resolve them.

## Sources read on 9 December

- Published EN privacy policy, section 8 and section 12; current main EN/FR sources.
- Zenodo API record 18625249: Aella (Knowing Less), Big Kink Survey representative subsample, 12 February 2026, license cc-by-4.0; https://doi.org/10.5281/zenodo.18625249 .
- https://creativecommons.org/licenses/by/4.0/ : credit, license link, changes and no endorsement.
- Kinkverse-HQ/kv-datascience main: docs/science/attribution.md and docs/science/data.md for our stated adaptations.

## Independent reading

The second reader checked 16 claims and could not verify the implementation claims from its accessible sources. Elio then read `kv-datascience/science/data.py`: adult age filtering and item exclusions are explicit; the current loader validates already-recoded values rather than recoding them. The copy therefore drops the recoding claim. Merged kv-datascience PR 42 documents and tests support of one; Odoo 3068 records the owner’s approval and the production-review evidence. The no-new-processing sentence is narrowed to what a text update does not itself authorize, without asserting a new production audit. No global legal compliance conclusion is claimed.
