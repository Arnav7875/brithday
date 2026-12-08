function showNote() {
    document.getElementById("welcome").classList.remove("active");
    document.getElementById("note").classList.add("active");
}

function showFinal() {
    document.getElementById("note").classList.remove("active");
    document.getElementById("final").classList.add("active");
}

function playMusic() {
    const music = document.getElementById("birthdayMusic");
    music.play();
}
