"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListePersonnes = void 0;
class ListePersonnes {
    constructor(personnes) {
        this._personnes = personnes;
    }
    get personnes() {
        return this._personnes;
    }
    set personnes(value) {
        this._personnes = value;
    }
    // 3. findByNom
    findByNom(s) {
        const p = this._personnes.find(personne => personne.nom === s);
        return p || null;
    }
    // 4. findByCodePostal
    findByCodePostal(cp) {
        return this._personnes.some(personne => personne.adresses.some((addr) => addr.codePostal === cp));
    }
    // 5. countPersonneVille
    countPersonneVille(ville) {
        return this._personnes.reduce((count, personne) => {
            const hasVille = personne.adresses.some(addr => addr.ville === ville);
            return count + (hasVille ? 1 : 0);
        }, 0);
    }
    // 6. editPersonneNom
    editPersonneNom(oldNom, newNom) {
        this._personnes.forEach(personne => {
            if (personne.nom === oldNom) {
                personne.nom = newNom;
            }
        });
    }
    // 7. editPersonneVille
    editPersonneVille(nom, newVille) {
        this._personnes.forEach(personne => {
            if (personne.nom === nom) {
                personne.adresses.forEach(addr => addr.ville = newVille);
            }
        });
    }
}
exports.ListePersonnes = ListePersonnes;
