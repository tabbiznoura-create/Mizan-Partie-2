import {
    getproduct,
    getProductById,
    addProduct,
    updateProduct,
    patchProduct,
    deleteProduct
} from "./api.js";

import {
    showLoading,
    showEmpty,
    showNoResults,
    hideState,
    showError,
    showSuccess
} from "./ui.js";

const messageAjouter = document.getElementById("message-ajouter");

const buttons = document.querySelectorAll(".nav-button");
const pages = document.querySelectorAll(".page");

const searchInput = document.getElementById("recherche");
const filterStatus = document.getElementById("filtre-statut");
const sortSelect = document.getElementById("tri");

const detailsModal = document.getElementById("form-details");
const detailsImage = document.getElementById("details-image");
const detailsInfo = document.getElementById("details-info");
const closeDetailsButton = document.getElementById("fermer-details");


const modifierModal = document.getElementById("form-modifier");
const modifierForm = document.getElementById("modifier-form");

const modifierTitre = document.getElementById("modifier-titre");
const modifierDescription = document.getElementById("modifier-description");
const modifierPrix = document.getElementById("modifier-prix");
const modifierCategorie = document.getElementById("modifier-categorie");
const modifierMatiere = document.getElementById("modifier-matiere");
const modifierPoids = document.getElementById("modifier-poids");
const modifierPurete = document.getElementById("modifier-purete");
const modifierStatut = document.getElementById("modifier-statut");

const fermerModifier = document.getElementById("fermer-modifier");
const annulerModifier = document.getElementById("annuler-modifier");

const ajouterModal = document.getElementById("form-ajouter");
const ajouterForm = document.getElementById("ajouter-form");

const fermerAjouter = document.getElementById("fermer-ajouter");
const annulerAjouter = document.getElementById("annuler-ajouter");
const addCard = document.querySelector(".add-product");

const ajouterImage = document.getElementById("ajouter-image");
const ajouterTitre = document.getElementById("ajouter-titre");
const ajouterDescription = document.getElementById("ajouter-description");
const ajouterPrix = document.getElementById("ajouter-prix");
const ajouterCategorie = document.getElementById("ajouter-categorie");
const ajouterMatiere = document.getElementById("ajouter-matiere");
const ajouterPoids = document.getElementById("ajouter-poids");
const ajouterPurete = document.getElementById("ajouter-purete");
const ajouterStatut = document.getElementById("ajouter-statut");
const btnAjouter = document.getElementById("btn-ajouter");

const messageModifier = document.getElementById("message-modifier");




const supprimerModal = document.getElementById("form-supprimer");
const fermerSuppression = document.getElementById("fermer-suppression");
const confirmerSuppression = document.getElementById("confirmer-suppression");
const annulerSuppression = document.getElementById("annuler-suppression");
const messageSuppression = document.getElementById("message-suppression");

let productToDelete = null;




const retryButton = document.getElementById("retry-button");

async function loadProducts() {
    showLoading();

    try {
        allProducts = await getproduct();

        if (allProducts.length === 0) {
            displayProducts([]);
            showEmpty();
            return;
        }

        filterAndSortProducts();

    } catch (error) {
        console.error(error);
        showError(error);
    }
}


// Réessayer après une erreur
retryButton.addEventListener("click", function () {
    loadProducts();
});


// Chargement initial
loadProducts();


confirmerSuppression.addEventListener("click", async function () {
    if (!productToDelete) return;

    try {
        await deleteProduct(productToDelete.id);

        showSuccess("Article supprimé avec succès.");

        allProducts = allProducts.filter(function (product) {
            return product.id !== productToDelete.id;
        });

        filterAndSortProducts();

        supprimerModal.style.display = "none";
        productToDelete = null;

    } catch (error) {
        console.error(error);
        messageSuppression.textContent =
            "Erreur : impossible de supprimer l'article.";
    }
});

addCard.addEventListener("click", function () {
    ajouterModal.style.display = "flex";
});

fermerAjouter.addEventListener("click", function () {
    ajouterModal.style.display = "none";
});

annulerAjouter.addEventListener("click", function () {
    ajouterModal.style.display = "none";
});


let selectedProductId = null;


closeDetailsButton.addEventListener("click", function () {
    detailsModal.style.display = "none";
});

let allProducts = [];

let selectedProduct = null;

buttons.forEach(button => {
    button.addEventListener("click", function () {
        const pageId = button.dataset.page;

        pages.forEach(page => {
            page.classList.remove("active");
        });

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        document.getElementById(pageId).classList.add("active");
        button.classList.add("active");
    });
});


function displayProducts(products) {
    const container = document.getElementById("products");

      container.querySelectorAll(".product").forEach(function(card) {
        card.remove();
    });

    products.forEach(pro => {
        const card = document.createElement("div");
        card.classList.add("product", "card");

        const image = document.createElement("img");
        image.src = pro.image;
        image.alt = pro.title;

        const title = document.createElement("h3");
        title.textContent = pro.title;

        const description = document.createElement("p");
        description.textContent = pro.description;

        const price = document.createElement("span");
        price.classList.add("price");
        price.textContent = `${pro.price} MAD`;

        // Voir les détails
        const detailsButton = document.createElement("button");
        detailsButton.textContent = "Voir détails";
        detailsButton.classList.add("details-button");


        const patchButton = document.createElement("button");
patchButton.type = "button";
patchButton.textContent = "Changer statut";

patchButton.addEventListener("click", async function () {
    const statuses = [
        "disponible",
        "réservé",
        "indisponible"
    ];

    const currentIndex = statuses.indexOf(pro.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    const newStatus = statuses[nextIndex];

    try {
        const updatedProduct = await patchProduct(pro.id, {
            status: newStatus
        });

        allProducts = allProducts.map(function (product) {
            if (product.id === pro.id) {
                return updatedProduct;
            }

            return product;
        });

        filterAndSortProducts();

    } catch (error) {
        console.error(error);
    }
});

        detailsButton.addEventListener("click", async function () {
            try {
                const article = await getProductById(pro.id);

                detailsImage.replaceChildren();
                detailsInfo.replaceChildren();

                const detailImg = document.createElement("img");
                detailImg.src = article.image;
                detailImg.alt = article.title;

                const detailTitle = document.createElement("h2");
                detailTitle.textContent = article.title;

                const detailDescription = document.createElement("p");
                detailDescription.textContent = article.description;

                const detailPrice = document.createElement("p");
                detailPrice.textContent = "Prix : " + article.price + " MAD";

                const category = document.createElement("p");
                category.textContent = "Catégorie : " + article.category;

                const material = document.createElement("p");
                material.textContent = "Matière : " + article.material;

                const weight = document.createElement("p");
                weight.textContent = "Poids : " + article.weight;

                const purity = document.createElement("p");
                purity.textContent = "Pureté : " + article.purity;

                const status = document.createElement("p");
                status.textContent = "Statut : " + article.status;

                detailsImage.appendChild(detailImg);
                detailsInfo.appendChild(detailTitle);
                detailsInfo.appendChild(detailDescription);
                detailsInfo.appendChild(detailPrice);
                detailsInfo.appendChild(category);
                detailsInfo.appendChild(material);
                detailsInfo.appendChild(weight);
                detailsInfo.appendChild(purity);
                detailsInfo.appendChild(status);

                detailsModal.style.display = "flex";

            } catch (error) {
                console.error(error);
            }
        });

        // Icône supprimer
        const deleteIcon = document.createElement("img");
        deleteIcon.src = "./parti II/assets/images/26.png";
        deleteIcon.alt = "Supprimer";
        deleteIcon.classList.add("icone");

        // Icône modifier
        const editIcon = document.createElement("img");
        editIcon.src = "./parti II/assets/images/27.png";
        editIcon.alt = "Modifier";
        editIcon.classList.add("icone");




        // Container des icônes
        const actions = document.createElement("div");
        actions.classList.add("card-actions");

        actions.appendChild(editIcon);
        actions.appendChild(deleteIcon);

        // Supprimer la carte
deleteIcon.addEventListener("click", function () {
    productToDelete = pro;
    supprimerModal.style.display = "flex";
});
      // Regrouper les boutons dans une seule ligne
const cardActions = document.createElement("div");
cardActions.classList.add("card-buttons");

cardActions.appendChild(actions);
cardActions.appendChild(detailsButton);
cardActions.appendChild(patchButton);

// Ajouter les éléments à la carte
card.appendChild(image);
card.appendChild(title);
card.appendChild(description);
card.appendChild(price);
card.appendChild(cardActions);

container.appendChild(card);
    
editIcon.addEventListener("click", function () {
    selectedProduct = pro;
    selectedProductId = pro.id;

    modifierTitre.value = pro.title;
    modifierDescription.value = pro.description;
    modifierPrix.value = pro.price;
    modifierCategorie.value = pro.category;
    modifierMatiere.value = pro.material;
    modifierPoids.value = pro.weight;
    modifierPurete.value = pro.purity;
    modifierStatut.value = pro.status;

    modifierModal.style.display = "flex";
});
    });

    container.appendChild(addCard);
}


fermerSuppression.addEventListener("click", function () {
    supprimerModal.style.display = "none";
});

annulerSuppression.addEventListener("click", function () {
    supprimerModal.style.display = "none";
    productToDelete = null;
});




function lireImage(fichier) {
    return new Promise(function (resolve, reject) {
        const reader = new FileReader();

        reader.onload = function () {
            resolve(reader.result);
        };

        reader.onerror = function () {
            reject(new Error("Impossible de lire l'image"));
        };

        reader.readAsDataURL(fichier);
    });
}

ajouterForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const titre = ajouterTitre.value.trim();
    const description = ajouterDescription.value.trim();
    const prix = Number(ajouterPrix.value);

    // Validation
    if (titre.length < 3 || titre.length > 80) {
        messageAjouter.textContent = "Le titre doit contenir entre 3 et 80 caractères.";
        return;
    }

    if (description.length < 10) {
        messageAjouter.textContent = "La description doit contenir au moins 10 caractères.";
        return;
    }

    if (prix <= 0 || ajouterPrix.value === "") {
        messageAjouter.textContent = "Le prix doit être supérieur à 0.";
        return;
    }

    try {
        btnAjouter.disabled = true;
        btnAjouter.textContent = "Ajout en cours...";

        // Lire l'image choisie
        const fichierImage = ajouterImage.files[0];

        const image = fichierImage
            ? await lireImage(fichierImage)
            : "";

        // Créer le nouvel article
        const newProduct = {
            title: titre,
            description: description,
            price: prix,
            category: ajouterCategorie.value.trim(),
            material: ajouterMatiere.value.trim(),
            weight: ajouterPoids.value.trim(),
            purity: ajouterPurete.value.trim(),
            status: ajouterStatut.value,
            image: image,
            createdAt: new Date().toISOString()
        };

        const createdProduct = await addProduct(newProduct);

        showSuccess("Article ajouté avec succès.");

        allProducts.unshift(createdProduct);

        filterAndSortProducts();

        ajouterForm.reset();

        messageAjouter.textContent = "Article ajouté avec succès !";

        setTimeout(function () {
            ajouterModal.style.display = "none";
            messageAjouter.textContent = "";
        }, 1000);

    } catch (error) {
        messageAjouter.textContent = "Erreur : impossible d'ajouter l'article. Réessayez.";

        console.error(error);

    } finally {
        btnAjouter.disabled = false;
        btnAjouter.textContent = "Ajouter l'article";
    }
});


fermerModifier.addEventListener("click", function () {
    modifierModal.style.display = "none";
});

annulerModifier.addEventListener("click", function () {
    modifierModal.style.display = "none";
});

modifierForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const titre = modifierTitre.value.trim();
    const description = modifierDescription.value.trim();
    const prix = Number(modifierPrix.value);

    // Validation
    if (titre.length < 3 || titre.length > 80) {
        messageModifier.textContent =
            "Le titre doit contenir entre 3 et 80 caractères.";
        return;
    }

    if (description.length < 10) {
        messageModifier.textContent =
            "La description doit contenir au moins 10 caractères.";
        return;
    }

    if (modifierPrix.value === "" || prix <= 0) {
        messageModifier.textContent =
            "Le prix doit être supérieur à 0.";
        return;
    }

    const updatedProduct = {
        ...selectedProduct,
        title: titre,
        description: description,
        price: prix,
        category: modifierCategorie.value.trim(),
        material: modifierMatiere.value.trim(),
        weight: modifierPoids.value.trim(),
        purity: modifierPurete.value.trim(),
        status: modifierStatut.value
    };

    try {
        const savedProduct = await updateProduct(

            
            selectedProductId,
            updatedProduct
        );
        
        showSuccess("Article modifié avec succès.");

        allProducts = allProducts.map(function (product) {
            if (product.id === selectedProductId) {
                return savedProduct;
            }

            return product;
        });

        filterAndSortProducts();
        

        messageModifier.textContent =
            "Article modifié avec succès !";

        setTimeout(function () {
            modifierModal.style.display = "none";
            messageModifier.textContent = "";
        }, 1000);

    } catch (error) {
        // console.error(error);
        console.error(JSON.stringify(error, null, 2));

        messageModifier.textContent =
            "Erreur : impossible de modifier l'article.";
    }
});

function filterAndSortProducts() {
    let products = [...allProducts];

    // Recherche par titre
    const searchValue = searchInput.value.toLowerCase().trim();

    if (searchValue !== "") {
        products = products.filter(pro =>
            pro.title.toLowerCase().includes(searchValue)
        );
    }

    // Filtre par statut
    const statusValue = filterStatus.value;

    if (statusValue !== "all") {
        products = products.filter(pro =>
            pro.status === statusValue
        );
    }

    // Tri
    const sortValue = sortSelect.value;

    if (sortValue === "title") {
        products.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else if (sortValue === "price") {
        products.sort((a, b) =>
            a.price - b.price
        );
    } else if (sortValue === "date") {
        products.sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );
    }

    // Vérifier les résultats
    if (products.length === 0) {
        displayProducts([]);
        showNoResults();
    } else {
        hideState();
        displayProducts(products);
    }
}

// Recherche
searchInput.addEventListener("input", filterAndSortProducts);

// Filtre
filterStatus.addEventListener("change", filterAndSortProducts);

// Tri
sortSelect.addEventListener("change", filterAndSortProducts);

