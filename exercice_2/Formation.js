"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Formation = void 0;
var Formation = /** @class */ (function () {
    function Formation(intitule, nbrJours, stagiaires) {
        this._intitule = intitule;
        this._nbrJours = nbrJours;
        this._stagiaires = stagiaires;
    }
    Object.defineProperty(Formation.prototype, "intitule", {
        // getters et setters
        get: function () {
            return this._intitule;
        },
        set: function (value) {
            this._intitule = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "nbrJours", {
        get: function () {
            return this._nbrJours;
        },
        set: function (value) {
            this._nbrJours = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "stagiaires", {
        get: function () {
            return this._stagiaires;
        },
        set: function (value) {
            this._stagiaires = value;
        },
        enumerable: false,
        configurable: true
    });
    // moyenne des moyennes des stagiaires
    Formation.prototype.calculerMoyenneFormation = function () {
        if (!this._stagiaires || this._stagiaires.length === 0)
            return 0;
        var sommes = this._stagiaires.map(function (s) { return s.calculerMoyenne(); });
        var total = sommes.reduce(function (a, b) { return a + b; }, 0);
        return total / sommes.length;
    };
    // indice du stagiaire avec la meilleure moyenne (premier en cas d'égalité)
    Formation.prototype.getIndexMax = function () {
        if (!this._stagiaires || this._stagiaires.length === 0)
            return -1;
        var maxIndex = 0;
        var maxVal = this._stagiaires[0].calculerMoyenne();
        for (var i = 1; i < this._stagiaires.length; i++) {
            var m = this._stagiaires[i].calculerMoyenne();
            if (m > maxVal) {
                maxVal = m;
                maxIndex = i;
            }
        }
        return maxIndex;
    };
    // affiche le nom du premier stagiaire ayant la meilleure moyenne
    Formation.prototype.afficherNomMax = function () {
        var idx = this.getIndexMax();
        if (idx === -1) {
            console.log('Aucun stagiaire dans la formation.');
            return;
        }
        console.log("Stagiaire avec la meilleure moyenne: ".concat(this._stagiaires[idx].nom));
    };
    // affiche la note minimale du premier stagiaire ayant la meilleure moyenne
    Formation.prototype.afficherMinMax = function () {
        var idx = this.getIndexMax();
        if (idx === -1) {
            console.log('Aucun stagiaire dans la formation.');
            return;
        }
        var min = this._stagiaires[idx].trouverMin();
        console.log("Note minimale du stagiaire ayant la meilleure moyenne: ".concat(min));
    };
    // affiche la moyenne du premier stagiaire dont le nom correspond
    Formation.prototype.trouverMoyenneParNom = function (nom) {
        var stagiaire = this._stagiaires.find(function (s) { return s.nom === nom; });
        if (!stagiaire) {
            console.log("Aucun stagiaire trouv\u00E9 avec le nom \"".concat(nom, "\"."));
            return;
        }
        console.log("Moyenne de ".concat(nom, " : ").concat(stagiaire.calculerMoyenne()));
    };
    return Formation;
}());
exports.Formation = Formation;
