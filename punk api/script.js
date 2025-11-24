const API_BASE = 'https://punkapi.online/v3/'; 
const PER_PAGE = 15; //nb bières afficher par page
const LOCAL_IMG_DIR = 'punkapi/img/'; // dossier d'images 

const loadButton = document.getElementById('loadData');
const resultDiv = document.getElementById('result');
const statusDiv = document.getElementById('status');
const searchInput = document.getElementById('search');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const request = indexedDB.open('beerDB', 2);

let currentPage = 1;
let currentQuery = '';

async function fetchBeers(page = 1, query = '') {
    resultDiv.innerHTML = '';
    statusDiv.textContent = 'Chargement…';
    try {
        const url = new URL(`${API_BASE}beers`);
        url.searchParams.set('page', page);
        url.searchParams.set('per_page', PER_PAGE);
        if (query) url.searchParams.set('beer_name', query);

        const resp = await fetch(url.toString());
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (!Array.isArray(data) || data.length === 0) {
            statusDiv.textContent = 'Aucune bière trouvée.';
            return [];
        }
        statusDiv.textContent = '';
        return data;
    } catch (err) {
        console.error(err);
        statusDiv.textContent = 'Erreur : ' + err.message;
        return [];
    }
}

// rendu des bières
function renderBeers(beers) {
    resultDiv.innerHTML = '';
    beers.forEach(beer => {
        const card = document.createElement('article');
        card.className = 'card';
console.log(beer);
        const img = document.createElement('img'); // re
        img.className = 'beer-img';
        img.alt = beer.name || 'Bière';
        img.loading = 'lazy';

        // chemin local basé sur l'ID (ex: 1 -> 001.png)
        const localImg = `${LOCAL_IMG_DIR}${String(beer.id).padStart(3, '0')}.png`;
        const placeholder = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="200"></svg>';

        // priorité : image fournie par l'API
        img.src = "https://punkapi.online/v3/images/"+beer.image; //|| localImg || placeholder;


        const body = document.createElement('div');
        body.className = 'card-body';
        body.innerHTML = `<h2 class="beer-name">${escapeHtml(beer.name)}</h2>
                          <p class="tagline">${escapeHtml(beer.tagline || '')}</p>
                          <p class="abv">ABV: ${beer.abv ?? '—'}</p>
                          <details class="desc"><summary>Description</summary><p>${escapeHtml(beer.description || '')}</p></details>`;

        card.appendChild(img);
        card.appendChild(body);
        resultDiv.appendChild(card);
    });
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

// filtre sur les bières
function filterBeers(beers, term) {
    if (!term) return beers;
    const t = term.trim().toLowerCase();
    return (beers || []).filter(b => {
        const name = (b.name || '').toLowerCase();
        const desc = (b.description || '').toLowerCase();
        return name.includes(t) || desc.includes(t);
    });
}

async function load(page = 1, query = '') {
    // on récupère la page puis on applique le filtre
    const rawBeers = await fetchBeers(page, ''); 
    const beers = filterBeers(rawBeers, query);
    renderBeers(beers);
    pageInfo.textContent = `Page ${page}`;
    prevBtn.disabled = page <= 1;
    
}


// bouton "charger les bières"
loadButton.addEventListener('click', () => {
    currentQuery = searchInput.value.trim();
    currentPage = 1;
    load(currentPage, currentQuery);
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        loadButton.click();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        load(currentPage, currentQuery);
    }
});
nextBtn.addEventListener('click', () => {
    currentPage++;
    load(currentPage, currentQuery);
});

// auto-load la première page au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
    load(currentPage, currentQuery);
});

// IndexedDB (ajout et manipulation de bdd web)
request.onupgradeneeded = event => {
    const db = event.target.result;
};

//Ajout d'une bière à la BDD IndexedDB
let dbAjout = null;

request.onsuccess = event => {
    dbAjout = event.target.result;

};

function ajouterBiere() {
    const transaction = dbAjout.transaction('nvBiere', 'readwrite');
    const objetStore = transaction.objectStore('nvBiere');
    const ajoutRequete = objetStore.put({ id: '', nom: '', type: '' });

    ajoutRequete.onsuccess = () => console.log('Bière ajoutée avec succès à IndexedDB');
    ajoutRequete.onerror = (e) => console.error('Erreur lors de l\'ajout de la bière à IndexedDB:', e.target.error);
}

request.onerror = event => {
    console.error('Erreur lors de l\'ouverture de la base de données IndexedDB:', event.target.error);
};

/*
ajoutRequete.addEventListener('click', () => {
    currentQuery = searchInput.value.trim();
    currentPage = 1;
    load(currentPage, currentQuery);
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        loadButton.click();
    }
}); */