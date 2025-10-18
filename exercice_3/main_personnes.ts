import { Adresse } from './Adresse';
import { Personne } from '../Personne';
import { ListePersonnes } from './ListePersonnes';

const a1 = new Adresse('1 rue A', 'Paris', '75001');
const a2 = new Adresse('2 rue B', 'Lyon', '69001');
const a3 = new Adresse('3 rue C', 'Marseille', '13001');
const a4 = new Adresse('4 rue D', 'Lyon', '69002');

const p1 = new Personne('Alice', 'F', [a1, a2]);
const p2 = new Personne('Bob', 'M', [a3]);
const p3 = new Personne('Alice', 'F', [a4]);

const liste = new ListePersonnes([p1, p2, p3]);

console.log('findByNom Alice ->');
console.log(liste.findByNom('Alice'));

console.log('\nfindByCodePostal 69001 ->');
console.log(liste.findByCodePostal('69001'));

console.log('\ncountPersonneVille Lyon ->');
console.log(liste.countPersonneVille('Lyon'));

console.log('\neditPersonneNom Alice -> Alicia');
liste.editPersonneNom('Alice', 'Alicia');
console.log(liste.personnes.map(p => p.nom));

console.log('\neditPersonneVille Alicia -> Nice');
liste.editPersonneVille('Alicia', 'Nice');
console.log(liste.personnes.map(p => p.adresses.map(a => a.ville)));
