let score = 0;
let nivel = 1;
let game = document.getElementById("game");
let scoreText = document.getElementById("score");
let nivelText = document.getElementById("nivel");
let multiplo = Math.floor(Math.random() * 5) + 2; // entre 2 y 6
document.getElementById("multiplo").innerText = multiplo;

let velocidad = 1500; // tiempo entre globos
let cantidadGlobos = 3; // globos por oleada

// Crear globos continuamente
let intervalo = setInterval(() => {
  crearGlobos();
}, velocidad);

function crearGlobos() {
  for (let i = 0; i < cantidadGlobos; i++) { // bucle que crea varios globos
    let globo = document.createElement("div");
    globo.classList.add("globo");

    let numero = Math.floor(Math.random() * 50) + 1;
    globo.textContent = numero;

    globo.style.left = Math.random() * 90 + "%";
    globo.style.background = colorAleatorio();

    globo.onclick = function () {
      if (numero % multiplo === 0) {
        score += 10;
      } else {
        score -= 5;
      }
      scoreText.innerText = score;
      game.removeChild(globo);

      verificarNivel();
    };

    game.appendChild(globo);

    // Eliminar globo después de la animación
    setTimeout(() => {
      if (game.contains(globo)) {
        game.removeChild(globo);
      }
    }, 6000);
  }
}

function colorAleatorio() {
  let colores = ["red", "blue", "green", "purple", "orange", "pink"];
  return colores[Math.floor(Math.random() * colores.length)];
}

function verificarNivel() {
  if (score >= 50 && nivel === 1) {
    subirNivel(2, 1000, 4); // más rápido y más globos
  } else if (score >= 120 && nivel === 2) {
    subirNivel(3, 700, 5);
  }
}

function subirNivel(nuevoNivel, nuevaVelocidad, nuevosGlobos) {
  nivel = nuevoNivel;
  nivelText.innerText = nivel;
  velocidad = nuevaVelocidad;
  cantidadGlobos = nuevosGlobos;
  clearInterval(intervalo);
  intervalo = setInterval(() => {
    crearGlobos();
  }, velocidad);
  alert("¡Has subido al nivel " + nivel + "! 🎉");
}
