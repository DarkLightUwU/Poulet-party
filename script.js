// ============================================
// VARIABLES GLOBALES
// ============================================
let auraPoints = 0;
let totalInsults = 0;
let comboCount = 0;
let comboTimer = null;

// ============================================
// SYSTÈME DE RANGS D'AURA
// ============================================
const auraRanks = [
    { min: 0, max: 419, name: "NOOB", color: "#888888", next: 420 },
    { min: 420, max: 999, name: "ROOKIE", color: "#00ff00", next: 1000 },
    { min: 1000, max: 2499, name: "PRO", color: "#00ffff", next: 2500 },
    { min: 2500, max: 4999, name: "ELITE", color: "#ffaa00", next: 5000 },
    { min: 5000, max: 9999, name: "MASTER", color: "#ff00ff", next: 10000 },
    { min: 10000, max: 19999, name: "LEGEND", color: "#ff0000", next: 20000 },
    { min: 20000, max: Infinity, name: "GOD MODE", color: "#ffffff", next: Infinity }
];

// ============================================
// INSULTES AVEC SCORES
// ============================================

// INSULTES LÉGENDAIRES (1000-2000 points)
const legendaryInsults = [
    { text: "Putain de merde mais t'es TELLEMENT gros que quand tu montes sur la balance elle affiche 'ERREUR SYSTÈME : CAPACITÉ DÉPASSÉE'!", points: 2000 },
    { text: "Ta mère elle a dû se faire défoncer par un putain de cachalot obèse en phase terminale pour créer une abomination cosmique comme toi!", points: 1800 },
    { text: "T'es si massivement gras qu'on pourrait résoudre la crise énergétique mondiale en te mettant dans une centrale nucléaire!", points: 1500 },
    { text: "Bordel de merde, t'es la preuve vivante que Dieu a fait une putain d'erreur monumentale et qu'il devrait démissionner!", points: 1700 },
    { text: "Le Colonel Sanders te verrait, il fermerait tous ses KFC et se suiciderait par honte professionnelle absolue!", points: 1600 }
];

// INSULTES ÉPIQUES (500-999 points)
const epicInsults = [
    { text: "T'as bouffé tellement de putain de merde que t'es devenu une usine chimique ambulante de déchets toxiques!", points: 900 },
    { text: "T'es tellement énorme qu'on te voit depuis Mars et les aliens pensent que t'es une putain de lune!", points: 850 },
    { text: "Même les charognards vomiraient leur propre estomac en te voyant tellement t'es répugnant!", points: 800 },
    { text: "T'as la forme d'une centrale nucléaire remplie de graisse rance et de regrets!", points: 750 },
    { text: "Bordel, t'es si gros que ton ombre a son propre code postal et paye des impôts!", points: 700 },
    { text: "Ta graisse pourrait alimenter toute l'Europe pendant 50 ans, sale déchet énergétique!", points: 650 },
    { text: "T'es le genre de poulet qu'on utilise comme putain d'arme de destruction massive!", points: 600 },
    { text: "Les vers de terre se suicident collectivement plutôt que d'avoir à te décomposer!", points: 550 },
    { text: "T'es tellement répugnant que même les virus refusent de t'infecter par respect!", points: 500 }
];

// INSULTES RARES (200-499 points)
const rareInsults = [
    { text: "Sale fils de pute d'enculé de poulet obèse qui bouffe sa propre merde par pur plaisir sadique!", points: 450 },
    { text: "Connard de batard de déchet radioactif tellement gros que ton cul traîne dans ta pisse!", points: 420 },
    { text: "Putain d'ordure de merde de tas de graisse qui pue la mort et la décomposition!", points: 400 },
    { text: "Espèce de merde purulente de cancer terminal dont la graisse coule comme du pus!", points: 380 },
    { text: "Gros porc dégueulasse d'abomination tellement immonde que Satan te rejette!", points: 350 },
    { text: "T'es plus gros qu'une baleine bleue en phase terminale d'obésité morbide!", points: 320 },
    { text: "T'as la masse d'un porte-avions rempli de plomb, de merde et de regrets!", points: 300 },
    { text: "T'es si massif qu'on pourrait construire un stade olympique sur ton dos!", points: 280 },
    { text: "Ton poids ferait littéralement exploser toutes les balances industrielles de la planète!", points: 250 },
    { text: "T'es tellement énorme que la gravité terrestre te hait personnellement!", points: 200 }
];

// INSULTES COMMUNES (50-199 points)
const commonInsults = [
    { text: "Putain de grosse merde de poulet raté qui bouffe comme un porc dégénéré!", points: 180 },
    { text: "Sale enculé de déchet ambulant répugnant qui transpire du gras rance!", points: 150 },
    { text: "Connard de tas de graisse difforme qui fait trembler la terre en marchant!", points: 130 },
    { text: "Bordel de merde vivante gluante dont l'odeur fait fuir les mouches!", points: 120 },
    { text: "Espèce d'avorton pourri tellement gros qu'il déforme l'espace-temps!", points: 100 },
    { text: "Gros porc immonde bouffi qui a la forme d'un ballon de rugby pourri!", points: 80 },
    { text: "Sale déchet baveux répugnant qui confond le grain avec un buffet!", points: 60 },
    { text: "T'es tellement gros que même le renard refuse de te chasser, gros tas!", points: 50 }
];

// INSULTES RATÉES (-50 à -500 points) - Tu perds de l'aura !
const failedInsults = [
    { text: "Euh... t'es un peu... rond ? 😅 (INSULTE RATÉE - CRINGE ABSOLU)", points: -500 },
    { text: "Franchement... t'es pas si mal pour un poulet obèse... 🤔 (FAIL TOTAL)", points: -400 },
    { text: "Bah... au moins t'as des plumes sympas ! 🐔 (PATHÉTIQUE)", points: -300 },
    { text: "T'es mignon quand tu... non rien. (INSULTE DE MERDE)", points: -250 },
    { text: "Peut-être que tu devrais faire un régime ? 🥗 (FAIBLE - AUCUNE AURA)", points: -200 },
    { text: "T'es juste un peu dodu, c'est tout ! 😊 (COMPLÈTEMENT RATÉ)", points: -150 },
    { text: "Ton embonpoint te donne du charme ! (WTF BRO?!)", points: -100 },
    { text: "Tu ressembles à un gros... poulet ? (ZÉRO CRÉATIVITÉ)", points: -50 }
];

// ============================================
// FONCTIONS PRINCIPALES
// ============================================

// Mettre à jour le rang d'aura
function updateAuraRank() {
    const rankElement = document.getElementById('auraRank');
    const progressBar = document.getElementById('progressBar');
    
    // Empêcher l'aura de descendre en dessous de 0
    if (auraPoints < 0) auraPoints = 0;
    
    const currentRank = auraRanks.find(rank => auraPoints >= rank.min && auraPoints <= rank.max);
    
    rankElement.textContent = currentRank.name;
    rankElement.style.color = currentRank.color;
    rankElement.style.textShadow = `0 0 25px ${currentRank.color}, 2px 2px 0 #000`;
    
    // Barre de progression
    if (currentRank.next !== Infinity) {
        const progress = ((auraPoints - currentRank.min) / (currentRank.next - currentRank.min)) * 100;
        progressBar.style.width = progress + '%';
    } else {
        progressBar.style.width = '100%';
    }
    
    // Animation spéciale pour rangs élevés
    if (auraPoints >= 10000) {
        rankElement.classList.add('legendary');
    } else {
        rankElement.classList.remove('legendary');
    }
}

// Choisir une insulte selon les probabilités
function selectInsult() {
    const random = Math.random() * 100;
    
    if (random < 2) {
        // 2% de chance : Insulte LÉGENDAIRE
        return legendaryInsults[Math.floor(Math.random() * legendaryInsults.length)];
    } else if (random < 12) {
        // 10% de chance : Insulte ÉPIQUE
        return epicInsults[Math.floor(Math.random() * epicInsults.length)];
    } else if (random < 37) {
        // 25% de chance : Insulte RARE
        return rareInsults[Math.floor(Math.random() * rareInsults.length)];
    } else if (random < 85) {
        // 48% de chance : Insulte COMMUNE
        return commonInsults[Math.floor(Math.random() * commonInsults.length)];
    } else {
        // 15% de chance : Insulte RATÉE (perte d'aura!)
        return failedInsults[Math.floor(Math.random() * failedInsults.length)];
    }
}

// Créer un hitmarker
function createHitmarker(points, isNegative = false) {
    const hitmarker = document.createElement('div');
    hitmarker.className = 'hitmarker';
    
    // Bonus de combo (seulement pour points positifs)
    let totalPoints = points;
    if (points > 0) {
        const bonusPoints = comboCount * 50;
        totalPoints = points + bonusPoints;
    }
    
    // Position VRAIMENT aléatoire sur tout l'écran
    const randomX = Math.random() * (window.innerWidth - 200) + 100;
    const randomY = Math.random() * (window.innerHeight - 200) + 100;
    hitmarker.style.left = randomX + 'px';
    hitmarker.style.top = randomY + 'px';
    
    // Couleur et style selon le type
    if (isNegative) {
        hitmarker.textContent = `${totalPoints}`;
        hitmarker.style.color = '#ff0000';
        hitmarker.style.fontSize = '140px';
    } else if (points >= 1000) {
        hitmarker.textContent = `+${totalPoints} 🔥`;
        hitmarker.style.color = '#ffff00';
        hitmarker.style.fontSize = '180px';
    } else if (points >= 500) {
        hitmarker.textContent = `+${totalPoints} ⚡`;
        hitmarker.style.color = '#ff00ff';
        hitmarker.style.fontSize = '160px';
    } else if (points >= 200) {
        hitmarker.textContent = `+${totalPoints}`;
        hitmarker.style.color = '#00ffff';
        hitmarker.style.fontSize = '140px';
    } else {
        hitmarker.textContent = `+${totalPoints}`;
        hitmarker.style.color = '#ffffff';
        hitmarker.style.fontSize = '120px';
    }
    
    document.body.appendChild(hitmarker);
    
    // Ajouter/retirer les points
    auraPoints += totalPoints;
    if (auraPoints < 0) auraPoints = 0;
    document.getElementById('auraScore').textContent = auraPoints.toLocaleString();
    updateAuraRank();
    
    setTimeout(() => {
        hitmarker.remove();
    }, 800);
    
    return totalPoints;
}

// Gérer le système de combo
function updateCombo(isSuccess) {
    if (isSuccess) {
        comboCount++;
        document.getElementById('comboCount').textContent = comboCount + 'x';
        
        // Reset le timer de combo
        if (comboTimer) {
            clearTimeout(comboTimer);
        }
        
        // Le combo se reset après 3 secondes
        comboTimer = setTimeout(() => {
            comboCount = 0;
            document.getElementById('comboCount').textContent = '0x';
        }, 3000);
    } else {
        // Insulte ratée = combo reset immédiat
        comboCount = 0;
        document.getElementById('comboCount').textContent = '0x';
        if (comboTimer) {
            clearTimeout(comboTimer);
        }
    }
}

// Générer une insulte
function generateInsult() {
    const insultText = document.getElementById('insultText');
    const button = document.querySelector('button');
    
    // Effet sur le bouton
    button.classList.add('mlg-hit');
    setTimeout(() => button.classList.remove('mlg-hit'), 400);
    
    // Mise à jour des stats
    totalInsults++;
    document.getElementById('totalInsults').textContent = totalInsults;
    
    // Sélectionner une insulte
    const selectedInsult = selectInsult();
    const isNegative = selectedInsult.points < 0;
    
    // Hitmarker et combo
    createHitmarker(selectedInsult.points, isNegative);
    updateCombo(!isNegative);
    
    // Animation du texte
    insultText.style.opacity = '0';
    insultText.style.transform = 'scale(0.8) rotate(-5deg)';
    
    // Changer la couleur selon le résultat avec contours épais
    if (isNegative) {
        insultText.style.color = '#ff3333';
    } else if (selectedInsult.points >= 1000) {
        insultText.style.color = '#ffff00';
    } else if (selectedInsult.points >= 500) {
        insultText.style.color = '#ff00ff';
    } else if (selectedInsult.points >= 200) {
        insultText.style.color = '#00ffff';
    } else {
        insultText.style.color = '#ffffff';
    }
    
    setTimeout(() => {
        insultText.textContent = selectedInsult.text;
        insultText.style.opacity = '1';
        insultText.style.transform = 'scale(1) rotate(0deg)';
    }, 150);
}

// Initialisation
window.addEventListener('load', () => {
    updateAuraRank();
});