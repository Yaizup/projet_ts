"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stagiaire = void 0;
var Stagiaire = /** @class */ (function () {
    function Stagiaire(nom, notes) {
        this._nom = nom;
        this._notes = notes;
    }
    Object.defineProperty(Stagiaire.prototype, "nom", {
        // getters et setters
        get: function () {
            return this._nom;
        },
        set: function (value) {
            this._nom = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Stagiaire.prototype, "notes", {
        get: function () {
            return this._notes;
        },
        set: function (value) {
            this._notes = value;
        },
        enumerable: false,
        configurable: true
    });
    // calculer la moyenne des notes
    Stagiaire.prototype.calculerMoyenne = function () {
        if (!this._notes || this._notes.length === 0)
            return 0;
        var somme = this._notes.reduce(function (a, b) { return a + b; }, 0);
        return somme / this._notes.length;
    };
    // trouver la note maximale
    Stagiaire.prototype.trouverMax = function () {
        if (!this._notes || this._notes.length === 0)
            return null;
        return Math.max.apply(Math, this._notes);
    };
    // trouver la note minimale
    Stagiaire.prototype.trouverMin = function () {
        if (!this._notes || this._notes.length === 0)
            return null;
        return Math.min.apply(Math, this._notes);
    };
    return Stagiaire;
}());
exports.Stagiaire = Stagiaire;
