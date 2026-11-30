export function displayArticles(articles) {
    // Afficher les articles du catalogue
}

// Afficher un état de chargement
export function showLoading() {
    const state = document.getElementById("interface-state");
    const message = document.getElementById("state-message");
    const retryButton = document.getElementById("retry-button");

    state.style.display = "block";
    message.textContent = "Chargement des articles...";
    retryButton.hidden = true;
}


// Afficher une liste vide
export function showEmpty() {
    const state = document.getElementById("interface-state");
    const message = document.getElementById("state-message");
    const retryButton = document.getElementById("retry-button");

    state.style.display = "block";
    message.textContent = "Aucun article disponible.";
    retryButton.hidden = true;
}


// Afficher aucun résultat de recherche
export function showNoResults() {
    const state = document.getElementById("interface-state");
    const message = document.getElementById("state-message");
    const retryButton = document.getElementById("retry-button");

    state.style.display = "block";
    message.textContent = "Aucun résultat trouvé.";
    retryButton.hidden = true;
}


// Cacher les messages d'état
export function hideState() {
    const state = document.getElementById("interface-state");

    state.style.display = "none";
}


// Afficher une erreur
export function showError(error) {
    const state = document.getElementById("interface-state");
    const message = document.getElementById("state-message");
    const retryButton = document.getElementById("retry-button");

    state.style.display = "block";
    retryButton.hidden = false;

    if (error.status === 404) {
        message.textContent = "Erreur 404 : ressource introuvable.";
    } else if (error.status >= 500) {
        message.textContent = "Erreur serveur. Veuillez réessayer.";
    } else if (
        error.type === "offline" ||
        error.type === "network" ||
        !navigator.onLine
    ) {
        message.textContent = "Connexion impossible. Vérifiez votre réseau.";
    } else if (error.type === "timeout") {
        message.textContent = "Le serveur met trop de temps à répondre.";
    } else {
        message.textContent = "Une erreur est survenue.";
    }
}


// Afficher un message de succès
export function showSuccess(text) {
    const successMessage = document.getElementById("success-message");

    successMessage.textContent = text;
}