import { Personne } from './Personne';
import { Adresse } from './Adresse';

export class ListePersonnes {
    private _personnes: Personne[];

    constructor(personnes: Personne[]) {
        this._personnes = personnes;
    }

    get personnes(): Personne[] {
        return this._personnes;
    }
    set personnes(value: Personne[]) {
        this._personnes = value;
    }

    // 3. findByNom
    findByNom(s: string): Personne | null {
        const p = this._personnes.find(personne => personne.nom === s);
        return p || null;
    }

    // 4. findByCodePostal
    findByCodePostal(cp: string): boolean {
        return this._personnes.some(personne =>
            personne.adresses.some((addr: Adresse) => addr.codePostal === cp)
        );
    }

    // 5. countPersonneVille
    countPersonneVille(ville: string): number {
        return this._personnes.reduce((count, personne) => {
            const hasVille = personne.adresses.some(addr => addr.ville === ville);
            return count + (hasVille ? 1 : 0);
        }, 0);
    }

    // 6. editPersonneNom
    editPersonneNom(oldNom: string, newNom: string): void {
        this._personnes.forEach(personne => {
            if (personne.nom === oldNom) {
                personne.nom = newNom;
            }
        });
    }

    // 7. editPersonneVille
    editPersonneVille(nom: string, newVille: string): void {
        this._personnes.forEach(personne => {
            if (personne.nom === nom) {
                personne.adresses.forEach(addr => addr.ville = newVille);
            }
        });
    }
}
