# Privacy policy 1.3 — publication handoff

Scope approved by Valentin on 9 December 2026: [Odoo 3068, message 151359](https://odoo.unstaticlabs.com/odoo/project.task/3068).

Only the EN/FR privacy text changes. No change to eligibility, learning, retention, consent collection or the Wizard is included. PR 17 was already merged when checked; this correction starts from current main.

## Notice copy (prepared, not sent)

### English

We are correcting our privacy policy’s description of recommendation learning. It previously said that a shared-model entry needed at least five contributors. There is no such minimum: an entry supported by one member can be included. Version 1.3 also credits Aella’s Big Kink Survey and describes our adaptations. This text update does not itself authorize new processing or provide retroactive consent. Your existing choices and rights remain applicable. Read the updated policy at https://kinkverse.org/legal/en/kinkverse-privacy/ . Questions or withdrawal requests: hello@kinkverse.org.

### Français

Nous corrigeons la description de l’apprentissage des recommandations dans notre politique de confidentialité. Elle indiquait qu’un élément du modèle partagé devait concerner au moins cinq personnes. Aucun tel minimum ne s’applique : un élément présent chez un seul membre peut être inclus. La version 1.3 crédite également le Big Kink Survey d’Aella et décrit nos adaptations. Cette mise à jour du texte n’autorise pas à elle seule de nouveaux traitements et ne vaut pas consentement rétroactif. Vos choix et droits existants restent applicables. Politique mise à jour : https://kinkverse.org/legal/fr/kinkverse-confidentialite/ . Questions ou demandes de retrait : hello@kinkverse.org.

## Before publishing

The existing FR policy promises advance notice of a material change; the EN policy requires bringing it to members’ attention. A changelog in the file is not proof of member notification. The product owner must choose and deliver the member notice before the changed policy takes effect; record its audience, channel and delivery evidence in Odoo 3068. Set the version date to the actual publication date if it is later than 9 December. Merge to main deploys GitHub Pages; no merge or deployment has been performed by Elio.

The Article 6/9 basis, recorded eligibility/consent coverage, DPIA and lineage/model retention remain separate open work in Odoo 3068 / Kinkverse issue 804. This copy correction does not resolve them.

## Sources read on 9 December

- Published EN privacy policy, section 8 and section 12; current main EN/FR sources.
- Zenodo API record 18625249: Aella (Knowing Less), Big Kink Survey representative subsample, 12 February 2026, license cc-by-4.0; https://doi.org/10.5281/zenodo.18625249 .
- https://creativecommons.org/licenses/by/4.0/ : credit, license link, changes and no endorsement.
- Kinkverse-HQ/kv-datascience main: docs/science/attribution.md and docs/science/data.md for our stated adaptations.

## Independent reading

The second reader checked 16 claims and could not verify the implementation claims from its accessible sources. Elio then read `kv-datascience/science/data.py`: adult age filtering and item exclusions are explicit; the current loader validates already-recoded values rather than recoding them. The copy therefore drops the recoding claim. Merged kv-datascience PR 42 documents and tests support of one; Odoo 3068 records the owner’s approval and the production-review evidence. The no-new-processing sentence is narrowed to what a text update does not itself authorize, without asserting a new production audit. No global legal compliance conclusion is claimed.
