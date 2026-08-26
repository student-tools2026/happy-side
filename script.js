 let currentScreen = 0;

const screens = document.querySelectorAll(".screen");

function nextScreen() {

  screens[currentScreen].classList.remove("active");

  currentScreen++;

  if (currentScreen >= screens.length) {
    currentScreen = screens.length - 1;
  }

  screens[currentScreen].classList.add("active");
}

function restart() {

  screens[currentScreen].classList.remove("active");

  currentScreen = 0;

  screens[currentScreen].classList.add("active");

  document.getElementById("loveMessage").innerHTML = "";
}

function showLove() {

  document.getElementById("loveMessage").innerHTML =
    "Good Girl 😚❤️ Ab ek cute si smile karo 😊💕";

  createHeartBurst();
}

/* Background Hearts */

function createHeart() {

  const heart = document.createElement("span");

  heart.innerHTML = "❤️";

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.animationDuration =
    5 + Math.random() * 5 + "s";

  heart.style.fontSize =
    15 + Math.random() * 25 + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 600);

/* Heart explosion */

function createHeartBurst() {

  for (let i = 0; i < 20; i++) {

    setTimeout(() => {
      createHeart();
    }, i * 60);

  }
}