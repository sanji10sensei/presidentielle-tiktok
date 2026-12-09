-- Migration 005 : droits minimaux de la collecte (rôle service_role de Supabase)
--
-- La collecte se connecte avec la clé secrète du projet, qui correspond au rôle
-- service_role. Sur ce projet, ce rôle n'a reçu aucun droit sur les tables créées
-- en SQL : la collecte ne pouvait ni lire ni écrire.
--
-- Principe : la collecte reçoit seulement ce dont elle a besoin, et les interdits de
-- CLAUDE.md sont appliqués par la base elle-même.
--   - Lecture de toutes les tables et vues.
--   - Ajout de sources.
--   - Ajout de positions, SANS les colonnes statut, verifie_par, verifie_le,
--     remplace_par : une position ajoutée par la collecte est donc toujours en
--     brouillon (valeur par défaut) et ne peut pas se déclarer vérifiée.
--   - Mise à jour du seul suivi de programme des candidats (programme_url,
--     programme_publie_le) ; jamais dans_le_panel ni le statut.
--   - Aucune suppression, aucune modification de position ni de vidéo.
-- L'éditeur, dans le tableau de bord Supabase, n'est pas concerné (rôle postgres).
--
-- À exécuter après la migration 004. Rejouable. Sans effet sur un PostgreSQL
-- ordinaire où le rôle service_role n'existe pas.

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') THEN
        RAISE NOTICE 'Rôle service_role absent : migration 005 ignorée';
        RETURN;
    END IF;

    -- Repart d'une base propre, puis accorde le minimum
    REVOKE ALL ON ALL TABLES    IN SCHEMA public FROM service_role;
    REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM service_role;

    GRANT USAGE ON SCHEMA public TO service_role;

    GRANT SELECT ON candidats, themes, sources, positions, videos, video_affirmations TO service_role;
    GRANT SELECT ON v_positions_publiables, v_equite_temps_ecran, v_trous_de_couverture, v_suivi_collecte TO service_role;

    GRANT INSERT ON sources TO service_role;
    GRANT USAGE ON SEQUENCE sources_id_seq TO service_role;

    GRANT INSERT (candidat_id, theme_id, source_id, resume_neutre, extrait_court,
                  chiffres, valide_depuis, valide_jusqu_a)
        ON positions TO service_role;
    GRANT USAGE ON SEQUENCE positions_id_seq TO service_role;

    GRANT UPDATE (programme_url, programme_publie_le, maj_le) ON candidats TO service_role;
END $$;
