export class Stagiaire {
    private _nom: string;
    private _notes: number[];

    constructor(nom: string, notes: number[]) {
        this._nom = nom;
        this._notes = notes;
    }

    // getters et setters
    get nom(): string {
        return this._nom;
    }

    set nom(value: string) {
        this._nom = value;
    }

    get notes(): number[] {
        return this._notes;
    }

    set notes(value: number[]) {
        this._notes = value;
    }

    // calculer la moyenne des notes
    calculerMoyenne(): number {
        if (!this._notes || this._notes.length === 0) return 0;
        const somme = this._notes.reduce((a, b) => a + b, 0);
        return somme / this._notes.length;
    }

    // trouver la note maximale
    trouverMax(): number | null {
        if (!this._notes || this._notes.length === 0) return null;
        return Math.max(...this._notes);
    }

    // trouver la note minimale
    trouverMin(): number | null {
        if (!this._notes || this._notes.length === 0) return null;
        return Math.min(...this._notes);
    }
}
