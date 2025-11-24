<!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Ajouter — Bières</title>
        <link rel="stylesheet" href="styles.css">
    </head>

    
    <body>

    
        <header class="header">
            <h1>Ajouter — Bières</h1>
            <div class="controls">
                <input id="search" type="search" placeholder="Rechercher par nom..." />
                <button id="loadData">Charger les bières</button>
                <button><a href ="index.php">Ajouter une bière</a></button>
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
    </body>
    </html>n