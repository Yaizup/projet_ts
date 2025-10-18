"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personne = void 0;
class Personne {
    constructor(nom, sexe, adresses) {
        this._nom = nom;
        this._sexe = sexe;
        this._adresses = adresses;
    }
    get nom() {
        return this._nom;
    }
    set nom(value) {
        this._nom = value;
    }
    get sexe() {
        return this._sexe;
    }
    set sexe(value) {
        if (value !== 'M' && value !== 'F') {
            throw new Error("Le sexe doit être 'M' ou 'F'.");
        }
        this._sexe = value;
    }
    get adresses() {
        return this._adresses;
    }
    set adresses(value) {
        this._adresses = value;
    }
}
exports.Personne = Personne;
