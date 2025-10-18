import { Stagiaire } from './Stagiaire';
import { Formation } from './Formation';

// Création de quelques stagiaires
const s1 = new Stagiaire('Alice', [12, 14, 16]);
const s2 = new Stagiaire('Bob', [10, 9, 11]);
const s3 = new Stagiaire('Charlie', [15, 17, 14]);

const stagiaires = [s1, s2, s3];
const formation = new Formation('TypeScript Avancé', 5, stagiaires);

console.log('--- Moyennes individuelles ---');
stagiaires.forEach(s => console.log(`${s.nom} -> moyenne: ${s.calculerMoyenne()}`));

console.log('\n--- Moyenne de la formation ---');
console.log(formation.calculerMoyenneFormation());

console.log('\n--- Index du meilleur stagiaire ---');
console.log(formation.getIndexMax());

console.log('\n--- Nom du meilleur stagiaire ---');
formation.afficherNomMax();

console.log('\n--- Note minimale du meilleur stagiaire ---');
formation.afficherMinMax();

console.log('\n--- Moyenne par nom (existant et non existant) ---');
formation.trouverMoyenneParNom('Bob');
formation.trouverMoyenneParNom('Denis');
