import { Stagiaire } from './Stagiaire';
export class Formation {
    private _intitule: string;
    private _nbrJours: number;
    private _stagiaires: Stagiaire[];

    constructor(intitule: string, nbrJours: number, stagiaires: Stagiaire[]) {
        this._intitule = intitule;
        this._nbrJours = nbrJours;
        this._stagiaires = stagiaires;
    }

    // getters et setters
    get intitule(): string {
        return this._intitule;
    }

    set intitule(value: string) {
        this._intitule = value;
    }

    get nbrJours(): number {
        return this._nbrJours;
    }

    set nbrJours(value: number) {
        this._nbrJours = value;
    }

    get stagiaires(): Stagiaire[] {
        return this._stagiaires;
    }

    set stagiaires(value: Stagiaire[]) {
        this._stagiaires = value;
    }

    // moyenne des moyennes des stagiaires
    calculerMoyenneFormation(): number {
        if (!this._stagiaires || this._stagiaires.length === 0) return 0;
        const sommes = this._stagiaires.map(s => s.calculerMoyenne());
        const total = sommes.reduce((a, b) => a + b, 0);
        return total / sommes.length;
    }

    // indice du stagiaire avec la meilleure moyenne (premier en cas d'égalité)
    getIndexMax(): number {
        if (!this._stagiaires || this._stagiaires.length === 0) return -1;
        let maxIndex = 0;
        let maxVal = this._stagiaires[0].calculerMoyenne();
        for (let i = 1; i < this._stagiaires.length; i++) {
            const m = this._stagiaires[i].calculerMoyenne();
            if (m > maxVal) {
                maxVal = m;
                maxIndex = i;
            }
        }
        return maxIndex;
    }

    // affiche le nom du premier stagiaire ayant la meilleure moyenne
    afficherNomMax(): void {
        const idx = this.getIndexMax();
        if (idx === -1) {
            console.log('Aucun stagiaire dans la formation.');
            return;
        }
        console.log(`Stagiaire avec la meilleure moyenne: ${this._stagiaires[idx].nom}`);
    }

    // affiche la note minimale du premier stagiaire ayant la meilleure moyenne
    afficherMinMax(): void {
        const idx = this.getIndexMax();
        if (idx === -1) {
            console.log('Aucun stagiaire dans la formation.');
            return;
        }
        const min = this._stagiaires[idx].trouverMin();
        console.log(`Note minimale du stagiaire ayant la meilleure moyenne: ${min}`);
    }

    // affiche la moyenne du premier stagiaire dont le nom correspond
    trouverMoyenneParNom(nom: string): void {
        const stagiaire = this._stagiaires.find(s => s.nom === nom);
        if (!stagiaire) {
            console.log(`Aucun stagiaire trouvé avec le nom "${nom}".`);
            return;
        }
        console.log(`Moyenne de ${nom} : ${stagiaire.calculerMoyenne()}`);
    }
}
