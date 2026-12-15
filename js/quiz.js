const gameType = document.getElementById("game-type");
const budget = document.getElementById("budget");
const playStyle = document.getElementById("play-style");

const findGameButton = document.getElementById("find-game-button");
const restartButton = document.getElementById("restart-quiz");

const quizSection = document.querySelector(".quiz-section");
const quizResult = document.getElementById("quiz-result");
const resultContent = document.getElementById("quiz-result-content");
const quizHeading = document.querySelector(".quiz-heading");

//find game button
findGameButton.addEventListener("click", function() {
    const type = gameType.value;
    const price = budget.value;
    const players = playStyle.value;  

    if (type === "select" || price === "select" || players === "select") {
        return;
    }

// the functionality of quiz.html//
let recommendedName = "Detroit: Become Human";

if (type === "adventure" && players === "singleplayer" && price === "under20") {
    recommendedName = "Donkey Kong Country 2";
} else if (type === "adventure" && players === "singleplayer") {
    recommendedName = "Breath of the Wild";
} else if (type === "horror" && players === "singleplayer") {
    recommendedName = "Resident Evil 4";
} else if (type === "horror" && players === "multiplayer") {
    recommendedName = "REANIMAL";
} else if (type === "rpg" && price === "free") {
    recommendedName = "Genshin Impact";
} else if (type === "simulation") {
    recommendedName = "Stardew Valley";
}

//the stuff that shows after pressing find game button
const game = games.find(g => g.name === recommendedName);

resultContent.innerHTML = `
    <img src="${game.image}">
    <div class="game-info">
        <h2>${game.name}</h2>
        <p>${game.description}</p>
        <p class="game-tags">Tags: ${game.genres.join(", ")}</p>
        <p class = "priceflash"><a href="${game.downloadhere}" target="_blank">Purchase or Download here</a></p>
    </div>
`;
quizSection.hidden = true;
quizHeading.hidden = true;
quizResult.hidden = false;

});

/*restart button*/
restartButton.addEventListener("click", function() {
    quizSection.hidden = false;
    quizResult.hidden = true;
    quizHeading.hidden = false;

    gameType.value = "select";
    budget.value = "select";
    playStyle.value = "select";
});