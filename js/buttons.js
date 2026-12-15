// find my game button
document.getElementById("findmygame").addEventListener("click", function() {
    window.location.href = "browse.html";
});

// surprise me button
document.getElementById("surpriseme").addEventListener("click", function() {

    const randomIndex = Math.floor(Math.random() * games.length);
    window.location.href = "browse.html?game=" + randomIndex;
});


