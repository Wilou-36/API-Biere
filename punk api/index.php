<!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Punk API — Bières</title>
        <link rel="stylesheet" href="styles.css">
        <meta name="theme-color" content="#3367D6">
        <link rel="manifest" href="manifest.json">
    </head>

    
    <body>

    
        <header class="header">
            <h1>Punk API — Bières</h1>
            <div class="controls">
                <input id="search" type="search" placeholder="Rechercher par nom..." />
                <button id="loadData">Charger les bières</button>
                <button><a href ="ajout.php">Ajouter une bière</a></button>
            </div>
            
        </header>

        <main>
            <div class="pagination">
                <button id="prevBtn" disabled>Précédent</button>
                <span id="pageInfo">Page 1</span>
                <button id="nextBtn">Suivant</button>
            </div>
            <div id="status" class="status" aria-live="polite"></div>
            <div id="result" class="grid"></div>
            <div class="pagination">
                <button id="prevBtn" disabled>Précédent</button>
                <span id="pageInfo">Page 1</span>
                <button id="nextBtn">Suivant</button>
            </div>
        </main>

        <script src="script.js"></script>
        <script>
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                    navigator.serviceWorker.register('servwork.js')
                    .then(function(reg) { console.log('Service Worker enregistré:', reg.scope); })
                    .catch(function(err) { console.error('Échec enregistrement SW:', err); });
                });
            }
        </script>
    </body>
    </html>