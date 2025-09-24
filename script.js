// Liste des produits
const produits = [
    {
        nom: "Pagne traditionnel",
        prix: 10000,
        image: "image/pagne traditionnel.jpeg"
    },
    {
        nom: "Pagne traditionnel",
        prix: 10000,
        image: "image/pagne.png"
    },
    {
        nom: "Pagne traditionnel",
        prix: 10000,
        image: "image/pagne.png"
    },
    {
        nom: "Robes pour femmes Africaines",
        prix: 20000,
        image: "image/pagne3.png"
    },
    {
        nom:"Robe chic pour femme" ,
        prix :15000,
        image:"image/robe chic.png"
    },
    {
        nom: "chaussures élégantes à porter pour femmes",
        prix: 10000,
        image: "image/chaussure élégante.png"
    },
    {
        nom: "chaussures  à porter pour enfants",
        prix: 10000,
        image: "image/talon.png"
    },
    {
        nom:"sac a main pour femme" ,
        prix :10000,
        image:"image/bedou.jpg"
    },
    {
        nom: "Robe chic pour femme",
        prix: 15000,
        image: "image/robe chic.png" // <-- ton image locale ou en ligne
    },{
        nom: "Robe chic pour femme",
        prix: 15000,
        image: "image/ebcore une robe.png" // <-- ton image locale ou en ligne
    },

    {
        nom: "montre pour hommes",
        prix: 10000,
        image: "image/montres.png"
    },
    {
        nom: "Mixte traditionnel",
        prix: 15000,
        image: "image/mixte traditionnel.png" // <-- ton image locale ou en ligne
    },
    {
        nom: "Bijou africain",
        prix: 15000,
        image: "image/bijoux.png" // <-- ton image locale ou en ligne
    },
    {
        nom: "Bijou africain",
        prix: 15000,
        image: "image/bijoux.png" // <-- ton image locale ou en ligne
    },
    {
        nom: "Bijou africain",
        prix: 15000,
        image: "image/bijoux.png" // <-- ton image locale ou en ligne
    },
    {
        nom: "Bijou africain",
        prix: 15000,
        image: "image/bijoux.png" // <-- ton image locale ou en ligne
    },
    {
        nom: "Bijou africain",
        prix: 15000,
        image: "image/bijoux.png" // <-- ton image locale ou en ligne
    }
    
    // Ajoute d'autres produits ici
];

const sectionProduits = document.getElementById('produits');
const listePanier = document.getElementById('liste-panier');
const boutonValider = document.getElementById('valider-commande');
let panier = [];

// Charger les commandes depuis le localStorage au démarrage
let commandes = JSON.parse(localStorage.getItem('commandes')) || [];

const sectionCommandes = document.getElementById('commandes'); // Assurez-vous d'avoir une <div id="commandes"></div> dans votre HTML

const imageModal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
let zoomed = false;

// Affichage des produits
produits.forEach((produit, index) => {
    const div = document.createElement('div');
    div.className = 'produit';
    div.innerHTML = `
        <div class="prix">${produit.prix} FCFA</div>
        <img src="${produit.image}" alt="${produit.nom}" class="img-produit" style="cursor:pointer;">
        <h3>${produit.nom}</h3>
        <button onclick="ajouterAuPanier(${index})">Commander</button>
    `;
    sectionProduits.appendChild(div);
});

// Gestion du clic sur les images produits
document.querySelectorAll('.img-produit').forEach(img => {
    img.addEventListener('click', function () {
        modalImg.src = this.src;
        modalImg.style.transform = 'scale(1)';
        zoomed = false;
        imageModal.style.display = 'flex';
    });
});

// Fermer la modale en cliquant en dehors de l'image
imageModal.addEventListener('click', function (e) {
    if (e.target === imageModal) {
        imageModal.style.display = 'none';
    }
});

// Zoom sur l'image en cliquant dessus
modalImg.addEventListener('click', function () {
    zoomed = !zoomed;
    modalImg.style.transform = zoomed ? 'scale(2)' : 'scale(1)';
    modalImg.style.cursor = zoomed ? 'zoom-out' : 'zoom-in';
});

// Fonction pour ajouter au panier
window.ajouterAuPanier = function(index) {
    panier.push(produits[index]);
    afficherPanier();
};

function afficherPanier() {
    listePanier.innerHTML = '';
    let total = 0;
    panier.forEach((produit, i) => {
        const li = document.createElement('li');
        li.textContent = `${produit.nom} - ${produit.prix} FCFA`;
        listePanier.appendChild(li);
        total += produit.prix;
    });
    document.getElementById('total-panier').textContent = `Total : ${total} FCFA`;
}

// Valider la commande
boutonValider.addEventListener('click', () => {
    if (panier.length === 0) {
        alert('Votre panier est vide.');
    } else {
        const numero = prompt('Veuillez entrer votre numéro de téléphone :');
        const regexNumero = /^(?:\+226|00226)?(6[0-9]{7}|7[0-9]{7})$/;
        if (!numero || !regexNumero.test(numero.replace(/\s+/g, ''))) {
            alert('Numéro invalide. Veuillez entrer un numéro de téléphone valide au Burkina Faso.');
            return;
        }
        const localisation = prompt('Veuillez entrer votre localisation (ville, quartier, etc.) :');
        if (!localisation || localisation.trim().length < 2) {
            alert('Localisation invalide. Veuillez entrer votre localisation.');
            return;
        }
        const dateCommande = new Date();
        const heure = dateCommande.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        const date = dateCommande.toLocaleDateString('fr-FR');
        alert('Merci pour votre commande ! Nous vous contacterons bientôt.');
        commandes.push({
            numero: numero.trim(),
            localisation: localisation.trim(),
            produits: [...panier],
            date: date,
            heure: heure
        });
        localStorage.setItem('commandes', JSON.stringify(commandes));
        afficherCommandes();
        panier = [];
        afficherPanier();
    }
});

// Fonction pour afficher les commandes au propriétaire
function afficherCommandes() {
    if (!sectionCommandes) return;
    sectionCommandes.innerHTML = '<h2>Commandes clients</h2>';
    commandes.forEach((commande, idx) => {
        const date = commande.date ? commande.date : 'Non renseignée';
        const heure = commande.heure ? commande.heure : 'Non renseignée';
        const div = document.createElement('div');
        div.className = 'commande';
        div.innerHTML = `<strong>Commande #${idx + 1}</strong><br>
            <span><b>Numéro client :</b> ${commande.numero}</span><br>
            <span><b>Localisation :</b> ${commande.localisation}</span><br>
            <span><b>Date :</b> ${date}</span><br>
            <span><b>Heure :</b> ${heure}</span>
            <ul>` +
            commande.produits.map((prod, i) => `
                <li>
                    <img src="${prod.image}" alt="${prod.nom}" class="img-commande" style="width:40px;height:40px;object-fit:cover;cursor:pointer;border-radius:5px;vertical-align:middle;margin-right:8px;">
                    ${prod.nom} - ${prod.prix} FCFA
                </li>
            `).join('') +
            '</ul>' +
            `<button class="supprimer-commande" data-index="${idx}">Supprimer</button>`;
        sectionCommandes.appendChild(div);
    });

    // Ajout du zoom sur les images des commandes
    document.querySelectorAll('.img-commande').forEach(img => {
        img.addEventListener('click', function () {
            modalImg.src = this.src;
            modalImg.style.transform = 'scale(1)';
            zoomed = false;
            imageModal.style.display = 'flex';
        });
    });
}

// Délégation d'événement pour la suppression
sectionCommandes.addEventListener('click', function (e) {
    if (e.target.classList.contains('supprimer-commande')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        commandes.splice(index, 1);
        localStorage.setItem('commandes', JSON.stringify(commandes));
        afficherCommandes();
    }
});

// Afficher les commandes au chargement de la page
afficherCommandes();
