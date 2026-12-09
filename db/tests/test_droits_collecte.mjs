// Vérifie les droits de la collecte (rôle service_role) : lecture, ajout de sources et de positions en brouillon, mise à jour du programme ; tout le reste est refusé.
// Usage, depuis la racine du dépôt :
//   npm install --no-save @electric-sql/pglite@0.2.17
//   node db/tests/test_droits_collecte.mjs
// Toute ligne ÉCHEC signale un droit en trop ou en moins.
import { PGlite } from '@electric-sql/pglite'; import fs from 'fs';
const db = new PGlite(); const R=process.argv[2] ?? '.'; const f=p=>fs.readFileSync(R+'/'+p,'utf8');
await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;`);
await db.exec('BEGIN;'+f('db/installation_complete.sql')+'COMMIT;'); console.log('installation (avec 005) : OK');
await db.exec(f('db/migrations/005_droits_collecte.sql')); console.log('005 rejouée : OK');
await db.exec(f('db/donnees_initiales.sql'));
const as = async (label, sql, attendu) => { try { await db.exec('set role service_role;'); await db.exec(sql); console.log(attendu==='ok'?'OK   ':'ÉCHEC (aurait dû être refusé)', label); } catch(e){ console.log(attendu==='refus'?'REFUS attendu':'ÉCHEC', label, '→', e.message); } finally { await db.exec('reset role;'); } };
await as('lire candidats', 'select count(*) from candidats', 'ok');
await as('lire v_suivi_collecte', 'select count(*) from v_suivi_collecte', 'ok');
await as('ajouter une source', "insert into sources(url,type,editeur,publiee_le,niveau_fiabilite) values ('u','programme','x',current_date,1)", 'ok');
await as('ajouter une position (brouillon)', "insert into positions(candidat_id,theme_id,source_id,resume_neutre,valide_depuis) values (1,1,1,'r',current_date)", 'ok');
await as('ajouter une position déjà vérifiée', "insert into positions(candidat_id,theme_id,source_id,resume_neutre,valide_depuis,statut,verifie_par,verifie_le) values (1,1,1,'r',current_date,'verifie','x',now())", 'refus');
await as('passer une position en vérifiée', "update positions set statut='verifie' where id=1", 'refus');
await as('supprimer une position', 'delete from positions where id=1', 'refus');
await as('mettre à jour le programme', "update candidats set programme_url='https://x', programme_publie_le=current_date where slug='arthaud'", 'ok');
await as('cocher dans_le_panel', "update candidats set dans_le_panel=true where slug='arthaud'", 'refus');
await as('créer une vidéo', "insert into videos(format,script) values ('comparateur','{}')", 'refus');
console.log('statut de la position ajoutée :', (await db.query('select statut from positions where id=1')).rows[0].statut);
