const cat = document.getElementById("cat");

const sounds = [
  new Audio("assets/sound1.ogg"),
  new Audio("assets/sound2.ogg"),
  new Audio("assets/sound3.ogg"),
  new Audio("assets/sound4.ogg")
];

cat.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * sounds.length);
  const sound = sounds[randomIndex];

  sound.currentTime = 0;
  sound.play();

  cat.style.transform = "scale(0.97)";
  setTimeout(() => {
    cat.style.transform = "scale(1)";
  }, 120);
});
