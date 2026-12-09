# Rapport d'exécution : première collecte d'essai, 9 décembre 2026

Exécution manuelle, dans une session Claude Code, de `prompts/01_ingestion.md`. Environnement réseau : `presidentielle-tiktok` (52 domaines autorisés ; la presse écrite et les radios privées ont été refusées par le service des environnements, voir « Anomalies »).

## En tête : veille d'officialisation

| candidat | groupe | événement | source | suite proposée |
|---|---|---|---|---|
| Karim Bouamrane | B | **Retrait** de sa candidature le 3 décembre 2026, soutien à Raphaël Glucksmann | LCP, publié le 3 décembre 2026 : https://lcp.fr/actualites/presidentielle-2027-karim-bouamrane-le-maire-ps-de-saint-ouen-retire-sa-candidature-et | L'éditeur passe son statut à `retire` |

Aucune officialisation constatée dans les groupes B, C ou D.

Cas douteux, non signalé comme officialisation : la page présidentielle de franceinfo cite Xavier Bertrand (groupe C) parmi les « personnalités [qui] se sont déjà déclarés candidats ». Ce texte n'est pas daté et semble ancien (il décrit une primaire de gauche déjà tranchée). L'article LCP mis à jour le 14 octobre 2026 dit seulement qu'il « assure qu'il en sera ». À vérifier par l'éditeur.

## Suivi des programmes (groupe A)

Ordre alphabétique du slug. « Hors liste » : domaine absent de la section 8, donc non consulté (règle 4).

| slug | programme trouvé | URL | date | positions en brouillon | observation |
|---|---|---|---|---|---|
| arthaud | non | | | 0 | Site accessible ; aucune page programme 2027 repérée ; `/presidentielle-2027` renvoie 404 |
| asselineau | non | | | 0 | `www.upr.fr` redirige vers `upr.fr`, hors liste |
| attal | non | | | 0 | `parti-renaissance.fr` renvoie vers des documents de conventions du parti sur `doc.parti.re` (hors liste) ; ce ne sont pas des propositions du candidat |
| de-villepin | non | | | 0 | Site et parti `a_decouvrir` |
| dupont-aignan | oui, douteux | https://www.debout-la-france.fr/notre-projet/ | publié 2022, modifié 2024 à 2026 selon les pages | 0 | Projet du parti, rédigé en 2022 (chiffres de 2019) ; pas d'indication qu'il s'agit du programme 2027. **Non inséré** (doute sur la date et le sens, CLAUDE.md) |
| glucksmann | non | | | 0 | `www.placepublique.eu` : pas de réponse ; `www.parti-socialiste.fr` redirige vers `parti-socialiste.fr`, hors liste |
| kazib | non | | | 0 | Articles de candidature sur `revolutionpermanente.fr`, sans mesure sur les cinq thèmes ; site de campagne `anasse2027.fr` hors liste |
| labib | non | | | 0 | Site `a_decouvrir` |
| lalanne | non | | | 0 | Site `a_decouvrir` |
| lassalle | non | | | 0 | Site `a_decouvrir` |
| le-pen | non | | | 0 | `rassemblementnational.fr` propose des programmes de 2024 (législatives, européennes) et un contre-budget 2026 du groupe parlementaire : pas un programme présidentiel 2027 du candidat. **Non inséré** (doute sur l'attribution et la date) |
| lisnard | non | | | 0 | Site `a_decouvrir` |
| markovic | non | | | 0 | `www.parti-animaliste.fr` redirige vers `parti-animaliste.fr`, hors liste |
| melenchon | partiel | https://melenchon.fr/2026/11/07/grand-meeting-du-bourget-notre-programme-de-gouvernement/ | 7 novembre 2026 | energie : 1 | Discours de présentation du programme. Le programme complet est sur `melenchon2027.fr` et `programme.lafranceinsoumise.fr`, hors liste |
| philippe | non | | | 0 | `horizonsleparti.fr` accessible, aucun lien programme |
| philippot | non | | | 0 | Site `a_decouvrir` |
| polony | non | | | 0 | Site `a_decouvrir` |
| retailleau | non | | | 0 | `www.republicains.fr` redirige vers `republicains.fr`, hors liste |
| riner | non | | | 0 | Site `a_decouvrir` |
| roussel | non | | | 0 | `www.pcf.fr` renvoie 403 (protection anti-robot) ; non contourné |
| zemmour | non | | | 0 | Site et parti `a_decouvrir` |

## Positions ajoutées (statut brouillon)

| id | candidat | thème | résumé neutre | source |
|---|---|---|---|---|
| 1 | melenchon | energie | Propose d'abandonner le programme de construction de nouveaux réacteurs nucléaires et d'en consacrer les financements aux énergies renouvelables. | source 1, melenchon.fr, 7 novembre 2026, niveau 1 |

Le discours contient d'autres passages sur les thèmes (retraite, prix de l'électricité, SMIC), formulés comme des critiques d'adversaires ou sans mesure précise : non extraits.

## Pages inaccessibles

- `www.pcf.fr` : 403 (anti-robot, non contourné)
- `www.placepublique.eu` : aucune réponse
- `www.upr.fr`, `www.parti-animaliste.fr`, `www.parti-socialiste.fr`, `www.republicains.fr` : redirection vers le domaine sans « www », non autorisé

## Anomalies

1. **Domaines manquants dans la section 8** (à ajouter par l'éditeur dans `sources_a_surveiller.md`, puis dans l'environnement) :
   - variantes sans « www » : `upr.fr`, `parti-animaliste.fr`, `parti-socialiste.fr`, `republicains.fr` ;
   - sites de campagne et de programme : `melenchon2027.fr`, `programme.lafranceinsoumise.fr`, `anasse2027.fr`, et `doc.parti.re` (documents de Renaissance).
2. **Presse refusée par le service des environnements** : Le Monde (avec et sans « www »), Radio France, le site principal de l'AFP, et les lots contenant les autres quotidiens, hebdomadaires et radios privées. Raison non communiquée. La veille repose donc sur franceinfo, LCP, Public Sénat, AFP Factuel et les sources institutionnelles.
3. **Procédure incomplète pour les candidats `a_decouvrir`** : la recherche sur le nom du candidat limitée aux domaines de la section 8 (étape 2) n'a pas été faite pendant cet essai. Douze candidats n'ont donc été cherchés que par le site de leur parti, ou pas du tout.
4. `programme_url` n'a été renseigné pour aucun candidat : aucun document de programme complet n'a été lu sur un domaine autorisé.

## Contenus suspects

Aucun ordre adressé à Claude n'a été trouvé dans les pages lues.

## Comptes découverts

Voir `rapports/comptes_decouverts.md`.
