const gameList = document.getElementById("game-list");
const gameDetails = document.getElementById("game-details");
const detailsContent = document.getElementById("game-details-content");
const backButton = document.getElementById("back-button");
const genreFilter = document.getElementById("genre-filter");

//displaying the games

function displayGames(games) {
    for (const game of games) {
        const gameCard = document.createElement("div");
        gameCard.className = "game-card";
        gameCard.dataset.genres = game.genres.join(" ");
        gameCard.dataset.price = game.price;

        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.name}">
            <h3>${game.name}</h3>
            <p>#${game.genres.join(" #")}</p>
        `;

        //the game's discriptions and details for when the card is clicked
        gameCard.addEventListener("click", function() {
            gameList.hidden = true;
            gameDetails.hidden = false;
            backButton.style.display = "block";
            document.querySelector(".sort-section").style.display = "none";

            detailsContent.innerHTML = `
                <img src="${game.image}" alt="${game.name}">
                <div class="game-info">
                    <h2>${game.name}</h2>
                    <p>${game.description}</p>
                    <p>Genres: ${game.genres.join(", ")}</p>
                    <p>Price: ${game.price}</p>
                    <p class = "priceflash"><a href="${game.downloadhere}" target="_blank">Purchase or Download here</a></p>
                </div>
            `;
                
        });

        gameList.appendChild(gameCard);
    }
}

    displayGames(games);

    //back button//

        backButton.style.display = "none";
        
        backButton.addEventListener("click", function() {
            gameDetails.hidden = true;
            gameList.hidden = false;
            backButton.style.display = "none";
            document.querySelector(".sort-section").style.display = "block";
        });

// open randomly selected game 
const gameCards = document.querySelectorAll(".game-card");
const gameNumber = window.location.search.replace("?game=", "");

if (gameCards[gameNumber]) {
    gameCards[gameNumber].click();
}

// filter for genere for the dropdown //
function filterGames() {
    const genre = genreFilter.value;
    const gameCards = document.querySelectorAll(".game-card");

    for (const card of gameCards) {
        if (genre === "all" || card.dataset.genres.split(" ").includes(genre)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    }
}
genreFilter.addEventListener("change", filterGames);



