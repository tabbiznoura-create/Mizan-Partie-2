
import { getproduct, getProductById, request } from "./api.js";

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
    const addCard = container.querySelector(".add-product");

    container.replaceChildren();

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
            card.remove();
        });
      // Regrouper les boutons dans une seule ligne
const cardActions = document.createElement("div");
cardActions.classList.add("card-buttons");

cardActions.appendChild(actions);
cardActions.appendChild(detailsButton);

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


modifierForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const updatedProduct = {
        ...selectedProduct,
        title: modifierTitre.value.trim(),
        description: modifierDescription.value.trim(),
        price: Number(modifierPrix.value),
        category: modifierCategorie.value.trim(),
        material: modifierMatiere.value.trim(),
        weight: modifierPoids.value.trim(),
        purity: modifierPurete.value.trim(),
        status: modifierStatut.value
    };

    try {
        await request(`/articles/${selectedProductId}`, {
            method: "PUT",
            body: JSON.stringify(updatedProduct)
        });

        allProducts = allProducts.map(pro =>
            pro.id === selectedProductId ? updatedProduct : pro
        );

        filterAndSortProducts();

        modifierModal.style.display = "none";

        console.log("Article modifié avec succès");

    } catch (error) {
        console.error("Erreur modification :", error);
    }
});


fermerModifier.addEventListener("click", function () {
    modifierModal.style.display = "none";
});

annulerModifier.addEventListener("click", function () {
    modifierModal.style.display = "none";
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

    displayProducts(products);
}

// Recherche
searchInput.addEventListener("input", filterAndSortProducts);

// Filtre
filterStatus.addEventListener("change", filterAndSortProducts);

// Tri
sortSelect.addEventListener("change", filterAndSortProducts);

async function init() {
    try {
        allProducts = await getproduct();
        displayProducts(allProducts);
    } catch (error) {
        console.error(error);
    }
}

init();
