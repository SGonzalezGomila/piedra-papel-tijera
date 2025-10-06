// main.js

let contadorUsuario = 0;
let contadorComputadora = 0;

function obtenerEleccionComputadora() {
  const opciones = ["piedra", "papel", "tijera"];
  const indice = Math.floor(Math.random() * 3);
  return opciones[indice];
}

function determinarGanador(usuario, computadora) {
  if (usuario === computadora) {
    return "Empate";
  }

  if (
    (usuario === "piedra" && computadora === "tijera") ||
    (usuario === "papel" && computadora === "piedra") ||
    (usuario === "tijera" && computadora === "papel")
  ) {
    contadorUsuario += 1;
    return "¡Ganaste!";
  } else {
    contadorComputadora += 1;
    return "Perdiste 😢";
  }
}

function actualizarContador() {
  document.getElementById("contador").innerHTML = `
    🧍 Usuario: <strong>${contadorUsuario}</strong> | 💻 Computadora: <strong>${contadorComputadora}</strong>
  `;
}

function jugar(eleccionUsuario) {
  const eleccionComputadora = obtenerEleccionComputadora();
  const resultado = determinarGanador(eleccionUsuario, eleccionComputadora);

  document.getElementById("resultado").innerHTML = `
    Tú elegiste: <strong>${eleccionUsuario}</strong><br>
    La computadora eligió: <strong>${eleccionComputadora}</strong><br>
    <span>${resultado}</span>
  `;

  actualizarContador();
}

function reiniciarJuego() {
  contadorUsuario = 0;
  contadorComputadora = 0;
  document.getElementById("resultado").innerHTML = "Contadores reiniciados. ¡Juega de nuevo!";
  actualizarContador();
}
