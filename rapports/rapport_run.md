# Rapport d'exécution : collecte n° 2, 10 décembre 2026

Exécution manuelle de `prompts/01_ingestion.md`, après l'ajout de 8 domaines à la section 8 (variantes sans « www » et sites de programme). Le rapport de la collecte n° 1 (9 décembre) reste consultable dans l'historique Git de ce fichier.

Première exécution complète de l'étape 2 : recherche par nom pour chaque candidat sans programme trouvé, avec la même requête pour tous (« <nom> programme présidentielle 2027 propositions »), en ne lisant que les résultats situés sur un domaine de la section 8.

## En tête : veille d'officialisation

| candidat | groupe | événement | source | suite proposée |
|---|---|---|---|---|
| Karim Bouamrane | B | Retrait le 3 décembre 2026, soutien à Raphaël Glucksmann (déjà signalé le 9 décembre) | LCP, 3 décembre 2026 | L'éditeur passe son statut à `retire` |

Aucune nouvelle officialisation dans les groupes B, C ou D. Les pages de veille (LCP, franceinfo) n'ont pas été relues depuis le 9 décembre.

## Suivi des programmes (groupe A)

« Hors liste » : domaine absent de la section 8, non consulté. Niveau : 1 = texte du candidat, 2 = presse de référence.

| slug | programme trouvé | source utilisée | positions en brouillon | observation |
|---|---|---|---|---|
| arthaud | non | | 0 | Rien sur le site, rien sur les domaines autorisés |
| asselineau | non | | 0 | `upr.fr/notre-programme` : « Notre programme présidentiel 2027 sera publié prochainement » |
| attal | non | | 0 | Documents de conventions du parti sur `doc.parti.re`, pas des propositions du candidat ; la seule source autorisée (Touteleurope) traite de l'Europe, hors des cinq thèmes |
| de-villepin | oui, via la presse | LCP, 28 août et 20 novembre 2026 (niveau 2) | retraites, fiscalite, immigration | Programme de 258 propositions publié le 20 novembre sur `lafrancehumaniste.fr`, hors liste |
| dupont-aignan | douteux | | 0 | Projet du parti daté de 2022 : non inséré (doute sur la date et le sens) |
| glucksmann | oui, via la presse | Public Sénat, 24 août 2026 (niveau 2) | retraites, fiscalite, immigration | Le site de Place publique semble être `place-publique.eu` (avec tiret), alors que la liste indique `placepublique.eu`, qui ne répond pas |
| kazib | oui | https://anasse2027.fr/programme (niveau 1, non daté) | retraites, logement, energie, immigration | Aucune mesure fiscale précise |
| labib | non | | 0 | Seulement des agrégateurs hors liste |
| lalanne | non | | 0 | Aucun résultat |
| lassalle | non | | 0 | Aucun résultat |
| le-pen | non | | 0 | Documents du RN de 2024 ; articles de Public Sénat sur « l'essentiel du programme » datant de 2022 : non insérés |
| lisnard | non | | 0 | Articles détaillés seulement sur des domaines hors liste ou refusés (Europe 1) |
| markovic | oui | https://parti-animaliste.fr/mira-markovic-2027 | 0 | Candidature monothématique (condition animale) : aucune position sur les cinq thèmes |
| melenchon | oui | https://melenchon2027.fr/programme/livre/ (niveau 1) | retraites, logement, energie, fiscalite, immigration | `programme_url` renseigné |
| philippe | oui, via la presse | Public Sénat, 18 novembre 2026 (niveau 2) | retraites, energie, fiscalite, immigration | « Volume 1 » du programme (142 propositions), texte officiel non trouvé sur un domaine autorisé |
| philippot | non | | 0 | Site `les-patriotes.fr` hors liste |
| polony | non | | 0 | Candidature annoncée sur France Inter le 14 octobre (selon la presse) ; aucun programme publié |
| retailleau | partiel | republicains.fr, 26 août 2026 (niveau 1, entretien) | fiscalite | La page « Nos propositions » est celle du parti, pas du candidat : non utilisée. L'article sur les retraites ne contient que des vidéos |
| riner | partiel, via la presse | LCP, 10 novembre 2026 (niveau 2) | retraites | Programme annoncé « prochainement » |
| roussel | non | | 0 | `www.pcf.fr` bloque les robots (403) ; l'article de Public Sénat sur ses « 180 propositions » date de 2022 : non inséré |
| zemmour | partiel, via la presse | Public Sénat, 18 septembre 2026 (niveau 2) | immigration | Aucun programme 2027 publié selon les sources consultées |

## Positions ajoutées (21, toutes en brouillon)

Total en base : 22 positions et 13 sources. Chaque `extrait_court` a été vérifié automatiquement : il figure mot pour mot dans le texte de la page et fait 200 caractères au plus.

| candidat | thème | résumé neutre | source |
|---|---|---|---|
| de-villepin | retraites | Propose de préparer une réforme des retraites par une commission d'experts et de citoyens, une conférence sociale et une convention citoyenne, puis un débat parlementaire et un référendum en avril 2028. | LCP, 20/11/2026 |
| de-villepin | fiscalite | Propose de supprimer toutes les niches fiscales et sociales, de ramener le système fiscal à neuf grands impôts et de refondre la CSG. | LCP, 28/08/2026 |
| de-villepin | immigration | Propose de fonder la politique migratoire sur un livre blanc de l'immigration, préparé avec des experts, les partenaires sociaux, une convention citoyenne et le Parlement, puis traduit dans une loi de programmation pluriannuelle. | LCP, 20/11/2026 |
| glucksmann | retraites | Propose des départs à la retraite plus précoces pour les carrières hachées et les métiers difficiles, et plus tardifs pour les personnes à l'espérance de vie en bonne santé plus longue. | Public Sénat, 24/08/2026 |
| glucksmann | fiscalite | Propose de taxer les 1 % des plus gros héritages pour financer une hausse du salaire net. | Public Sénat, 24/08/2026 |
| glucksmann | immigration | Propose une convention citoyenne sur l'immigration, dont les propositions seraient soumises au Parlement. | Public Sénat, 24/08/2026 |
| kazib | retraites | Propose la retraite à 60 ans, et à 55 ans pour les métiers pénibles, sans condition de durée de cotisation. | anasse2027.fr |
| kazib | logement | Propose d'exproprier les logements vides et de plafonner et geler les loyers. | anasse2027.fr |
| kazib | energie | Propose d'exproprier les entreprises de l'énergie, avec les autres secteurs stratégiques, et de les placer sous le contrôle de leurs salariés. | anasse2027.fr |
| kazib | immigration | Propose de régulariser tous les sans-papiers et d'instaurer la liberté de circulation et d'installation. | anasse2027.fr |
| melenchon | retraites | Propose d'abroger le report de l'âge de départ à 64 ans, puis de rétablir la retraite à 60 ans à taux plein avec 40 annuités de cotisation. | melenchon2027.fr |
| melenchon | logement | Propose de geler les loyers, puis d'étendre leur encadrement à tout le territoire, à la baisse dans les grandes villes. | melenchon2027.fr |
| melenchon | fiscalite | Propose un barème de l'impôt sur le revenu à 14 tranches, contre 5 actuellement. | melenchon2027.fr |
| melenchon | immigration | Propose de régulariser les travailleurs, les étudiants et les parents d'enfants scolarisés sans papiers. | melenchon2027.fr |
| philippe | retraites | Propose de porter l'âge de départ à la retraite à 65 ans et la durée de cotisation à 45 ans. | Public Sénat, 18/11/2026 |
| philippe | energie | Propose de construire 8 réacteurs nucléaires en plus des 6 déjà annoncés, soit 14 au total. | Public Sénat, 18/11/2026 |
| philippe | fiscalite | Propose de réduire les impôts de production de 50 milliards d'euros, financés par une baisse équivalente des aides aux entreprises. | Public Sénat, 18/11/2026 |
| philippe | immigration | Propose de diviser par deux le nombre de titres de séjour délivrés et un moratoire sur le regroupement familial. | Public Sénat, 18/11/2026 |
| retailleau | fiscalite | S'engage à baisser les impôts de succession. | republicains.fr, 26/08/2026 |
| riner | retraites | Propose de réformer les retraites en conservant la répartition, sans exclure une part de capitalisation. | LCP, 10/11/2026 |
| zemmour | immigration | Propose d'expulser les étrangers, y compris en situation régulière, après un an de chômage. | Public Sénat, 18/09/2026 |

## Complément : relance après ajout de 6 domaines

Domaines ajoutés (section 8 et environnement) : `lafrancehumaniste.fr`, `place-publique.eu`, `les-patriotes.fr`, `projet-socialiste.fr`, `letempsduprojet.fr`, et `glucks2027.fr` (site de campagne de Raphaël Glucksmann, trouvé sur `place-publique.eu`).

6 positions ajoutées, toutes de niveau 1 (texte du candidat). Total en base : **28 positions et 16 sources, pour 9 candidats**.

| candidat | thème | résumé neutre | source |
|---|---|---|---|
| de-villepin | logement | Propose une garantie locative universelle pour faciliter l'accès à la location dans le parc privé. | lafrancehumaniste.fr, programme « Réussir à nouveau », proposition 111 |
| de-villepin | energie | Propose de garantir aux ménages et aux entreprises un prix avantageux de l'électricité. | idem, proposition 116 |
| philippot | retraites | Propose de baisser l'âge de départ à la retraite après une sortie de l'Union européenne, si les Français le souhaitent. | les-patriotes.fr, « Projet pour la France », édition 2026-2027 (PDF) |
| philippot | energie | Propose de quitter le marché européen de l'électricité pour revenir à des règles de prix nationales. | idem |
| philippot | immigration | Propose de renvoyer les étrangers en situation irrégulière et d'exécuter les obligations de quitter le territoire. | idem |
| glucksmann | energie | Propose de sortir des énergies fossiles en déployant massivement les énergies renouvelables et en maintenant le nucléaire. | glucks2027.fr, livret « Révolution écologique », 9 novembre 2026 (PDF) |

Observations :

- **Villepin** : son programme officiel est maintenant lisible directement. Ses positions sur les retraites, la fiscalité et l'immigration viennent encore de LCP (niveau 2) ; les propositions correspondantes du programme (par exemple 048, « passer de plus de 400 taxes à seulement neuf impôts », ou 162 sur le système de retraite) peuvent les remplacer si l'éditeur le préfère.
- **Philippot** : le projet est un livret du parti Les Patriotes, édition 2026-2027, présenté comme le projet à porter en 2027. Date retenue : 1er septembre 2026 (mois de mise en ligne indiqué par l'adresse du fichier, jour inconnu).
- **Glucksmann** : `projet-socialiste.fr` est le projet du Parti socialiste, pas celui du candidat : non utilisé. `letempsduprojet.fr` ne répond pas.
- **Presse** : un nouvel essai d'ajout de `www.lefigaro.fr` par Claude a encore été refusé par le service des environnements. Le Monde a pu être ajouté par l'éditeur depuis les réglages : les autres titres de presse doivent passer par le même chemin.

## Complément n° 2 : relance après ajout de la presse

L'éditeur a ajouté 22 titres de presse à l'environnement. Même requête pour chaque candidat (« <nom> programme présidentielle 2027 propositions »), plus trois requêtes thématiques communes (logement, énergie, immigration) pour combler les thèmes manquants.

### Accès réel aux titres de presse

Être autorisé dans l'environnement ne suffit pas. Beaucoup de titres refusent les agents d'IA ou les robots. Ce refus est respecté, sans contournement.

| titre | état | motif |
|---|---|---|
| Public Sénat, LCP, Sud Radio, Causeur | **utilisables** | pages lisibles, aucun refus des agents Claude dans `robots.txt` |
| Le Monde, franceinfo, Le Figaro, BFMTV, L'Humanité, L'Opinion, L'Express, Le Parisien, Radio France, Mediapart | non utilisés | leur `robots.txt` interdit explicitement les agents de Claude (`Claude-User`, `ClaudeBot`, etc.) ; Le Monde répond aussi 402 |
| RTL, La Croix, Valeurs actuelles | non utilisés | refusés par l'outil de recherche (« not accessible to our user agent ») : signal d'opposition de l'éditeur, appliqué par prudence |
| Europe 1, Ouest-France, Libération, Les Échos, AFP, Le JDD, Le Point, Marianne, CNews | inaccessibles | 403 de la protection anti-robot (Cloudflare, Akamai, DataDome) : non contourné |

Correction : la page de veille de franceinfo consultée lors de la collecte n° 1 relève d'un site qui interdit les agents de Claude. Elle ne sera plus consultée. Aucune position n'en provenait.

### Veille d'officialisation

La liste de LCP, mise à jour le 3 décembre 2026, ne signale aucune nouvelle officialisation dans les groupes B, C ou D. Marine Tondelier attend un vote des militants des Écologistes prévu le 13 décembre. Xavier Bertrand « devrait finalement dire ce qu'il en est d'ici la fin de l'année » : l'article non daté de franceinfo qui le disait « déclaré » est donc écarté. François Hollande prévoit d'attendre janvier.

### Positions ajoutées (12, toutes en brouillon, niveau 2)

Total en base : **40 positions et 21 sources, pour 12 candidats**. Chaque extrait a été vérifié automatiquement : il figure mot pour mot dans la page et fait 200 caractères au plus.

| candidat | thème | résumé neutre | source |
|---|---|---|---|
| le-pen | retraites | Propose un départ à la retraite entre 60 et 62 ans, des règles d'acquisition des droits plus strictes et un pilier de capitalisation obligatoire. | Public Sénat, 17/11/2026 |
| le-pen | logement | Propose de transformer des bureaux vacants en logements et de réserver en priorité les logements sociaux aux Français. | Public Sénat, 16/11/2026 (débat aux Restos du Cœur) |
| le-pen | fiscalite | Propose une TVA à 0 % sur les produits de première nécessité et une fiscalité allégée sur l'énergie. | idem |
| attal | retraites | Propose de supprimer l'âge légal de départ à la retraite et de centrer le système sur la durée de cotisation. | LCP, 16/09/2026 |
| attal | logement | Propose une banque nationale pour le logement chargée de financer une partie de l'achat immobilier des ménages. | Public Sénat, 16/11/2026 |
| attal | fiscalite | Propose de supprimer la CSG. | idem |
| attal | immigration | Propose des quotas d'immigration de travail votés par le Parlement, sur proposition des partenaires sociaux. | Public Sénat, 30/05/2026 (premier meeting) |
| retailleau | retraites | Propose un départ à la retraite à 65 ans et une part de capitalisation. | Public Sénat, 16/11/2026 |
| retailleau | logement | Propose de simplifier les normes de construction pour augmenter l'offre de logements. | idem |
| glucksmann | logement | Propose de relancer la construction de logements sociaux et de remettre sur le marché les logements vacants. | idem |
| lisnard | retraites | Propose de porter l'âge de départ à la retraite à 65 ans. | Sud Radio (dépêche), 03/12/2026 |
| philippe | logement | Propose de supprimer les frais de notaire pour le premier achat de résidence principale des moins de 35 ans. | Public Sénat, 18/11/2026 |

Cas écartés ou à signaler :

- **Le Pen** : la réforme des retraites est présentée par la candidate et chiffrée par le parti. L'extrait vient de la phrase qui résume ses propres annonces.
- **Attal, retraites** : l'extrait de LCP contient une appréciation du journaliste (« une solution plus radicale »). Le résumé neutre ne la reprend pas. L'éditeur peut préférer la phrase du meeting du 30 mai (« il faut changer de système », Public Sénat), plus ancienne.
- **Glucksmann, logement** : l'extrait commence par « Il ». La phrase précédente de l'article désigne sans ambiguïté « le candidat de Place publique ».
- **Lisnard** : la suppression de la loi SRU n'est rapportée que par un maire tiers (« selon… »). Non insérée (doute sur l'attribution). Son programme définitif serait présenté en janvier, selon LCP.
- **Riner** : « réduire l'écart entre le salaire net et le salaire brut » est trop vague pour la fiscalité. Non inséré.
- **Roussel** : LCP (16/09/2026) indique qu'il « n'a pas encore dévoilé son programme en matière de retraites ». Seules ses positions de 2022 sont citées : non insérées.
- **Polony** : les mesures publiées (salaires, production, école, Europe) sont hors des cinq thèmes.
- **Arthaud, Asselineau, Dupont-Aignan, Lassalle** : seules des positions des campagnes 2017 ou 2022 sont disponibles. Non insérées (doute sur la date).
- **Labib, Lalanne, Markovic** : candidature confirmée, aucune proposition sur les cinq thèmes dans les sources lisibles.

## Points à arbitrer par l'éditeur

1. **Dates de publication de sources non datées** (champ obligatoire `publiee_le`) :
   - programme de Mélenchon (`melenchon2027.fr`) : pages non datées ; date retenue 7 novembre 2026, jour de la présentation officielle du programme (melenchon.fr) ;
   - programme de Kazib (`anasse2027.fr`) : page non datée ; date retenue 10 décembre 2026, jour de la consultation. Elle signifie « en ligne au plus tard ce jour ».
2. **Déséquilibre de couverture** : Après le complément n° 2 : Mélenchon et Villepin ont 5 positions, Attal, Glucksmann et Philippe 4. Neuf candidats n'en ont aucune (Arthaud, Asselineau, Dupont-Aignan, Labib, Lalanne, Lassalle, Markovic, Polony, Roussel). Il reflète ce qui est publié et accessible, pas un choix éditorial. Les positions de 6 candidats viennent de résumés de presse (niveau 2) et non de leurs propres textes (niveau 1) : à garder en tête avant toute comparaison à l'écran.
3. **Une seule position par candidat et par thème** a été retenue (la mesure la plus centrale du texte), pour garder des comparaisons équilibrées. D'autres mesures existent dans les programmes de Mélenchon et de Kazib, par exemple les 200 000 logements publics par an ou les 100 % d'énergies renouvelables.

## Pages inaccessibles

- `www.pcf.fr` : 403 (anti-robot, non contourné)
- `www.placepublique.eu` : aucune réponse (domaine probablement erroné, voir ci-dessous)

## Anomalies et domaines à ajouter (proposition)

- `lafrancehumaniste.fr` : programme officiel de Dominique de Villepin
- `place-publique.eu` : site probable de Place publique (à vérifier, à substituer à `placepublique.eu`)
- `les-patriotes.fr` : parti de Florian Philippot
- `projet-socialiste.fr`, `letempsduprojet.fr` : projet du PS, liés depuis `parti-socialiste.fr`
- Les résultats de recherche mettent en avant deux agrégateurs, `elyseescope.com` et `votons-2027.fr`. Les pages d'ÉlyséeScope sont génériques et parfois contradictoires : à ne pas ajouter. Les agrégateurs ne sont jamais des sources de niveau 1.

- **Proposition pour la section 3 de `sources_a_surveiller.md`** (à décider par l'éditeur) : ajouter une colonne « lisible par la routine » qui distingue les titres utilisables (Public Sénat, LCP, Sud Radio, Causeur) de ceux qui refusent les agents d'IA ou bloquent les robots (voir le tableau du complément n° 2). La couverture presse repose aujourd'hui sur quatre titres, ce qui crée un biais de sources à surveiller.

## Contenus suspects

Aucun ordre adressé à Claude n'a été trouvé dans les pages lues.
