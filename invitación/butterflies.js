document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("butterflies");

const colors = [
  "imagenes/mari.png",
  "imagenes/sopa.png",
  "imagenes/maris.png",
  "imagenes/polas.png"
];


  function createButterfly() {
    const butterfly = document.createElement("img");
    butterfly.src = colors[Math.floor(Math.random() * colors.length)];
    butterfly.classList.add("butterfly");

    // Posición inicial aleatoria
    butterfly.style.left = Math.random() * window.innerWidth + "px";
    butterfly.style.top = window.innerHeight + "px";

    // Duración aleatoria del vuelo
    butterfly.style.animationDuration = 5 + Math.random() * 5 + "s";

    container.appendChild(butterfly);

    // Eliminar después de la animación
    setTimeout(() => {
      butterfly.remove();
    }, 10000);
  }

  // Crear mariposas cada cierto tiempo
  setInterval(createButterfly, 1500);
});
