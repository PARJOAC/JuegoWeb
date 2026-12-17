import { Bicho } from "./Bicho.js";

// Cada nivel indica cantidad, tamaños y velocidades incluidos sus extremos.
const NIVELES = [
  { cantidad: 3, tamanio: [90, 120], velocidad: [3, 5] },
  { cantidad: 5, tamanio: [75, 105], velocidad: [4, 7] },
  { cantidad: 7, tamanio: [60, 90], velocidad: [6, 9] },
  { cantidad: 9, tamanio: [45, 75], velocidad: [7, 11] },
  { cantidad: 12, tamanio: [30, 60], velocidad: [9, 14] },
];

// Coordina los niveles, los bichos, el marcador y el estado de la partida.
export class Juego {
  #bichos = [];
  #puntos = 0;
  #nivel = 0;
  #estado = "menu";
  #siguienteId = 1;
  #zona = document.getElementById("zona-juego");
  #marcadorPuntos = document.getElementById("lPuntos");
  #marcadorNivel = document.getElementById("lNivel");
  #marcadorVivos = document.getElementById("lVivos");
  #marcadorMensaje = document.getElementById("lMensaje");

  get estado() { return this.#estado; }
  get puntos() { return this.#puntos; }
  set puntos(valor) {
    this.#puntos = valor;
    this.#marcadorPuntos.textContent = valor;
  }
  set mensaje(valor) {
    this.#marcadorMensaje.textContent = valor;
  }

  // Prepara los botones sin empezar el juego hasta que se elija un nivel.
  iniciar() {
    document.querySelectorAll("[data-nivel]").forEach((boton) => {
      boton.setAttribute("aria-pressed", "false");
      boton.addEventListener("click", () => this.seleccionarNivel(Number(boton.dataset.nivel)));
    });
    // Adelantamos la carga para que la primera animación no tenga saltos.
    for (let fotograma = 1; fotograma <= 8; fotograma++) {
      new Image().src = `public/img/dron/${fotograma}.png`;
      new Image().src = `public/img/explosion/${fotograma}.png`;
    }
    this.puntos = 0;
    this.mensaje = "Elige un nivel para empezar.";
  }

  // Genera un número entero aleatorio incluyendo ambos límites.
  #aleatorio(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  }

  // Elige un nivel y conserva los puntos solo si se acaba de superar otro.
  seleccionarNivel(nivel) {
    if (!Number.isInteger(nivel) || nivel < 1 || nivel > NIVELES.length) {
      throw new RangeError("El nivel debe estar entre 1 y 5.");
    }
    const conservarPuntos = this.#estado === "ganado";
    this.limpiar();
    if (!conservarPuntos) this.puntos = 0;
    this.#nivel = nivel;
    this.#estado = "jugando";
    this.#marcadorNivel.textContent = nivel;
    document.querySelectorAll("[data-nivel]").forEach((boton) => {
      boton.setAttribute("aria-pressed", String(Number(boton.dataset.nivel) === nivel));
    });
    this.mensaje = `¡Nivel ${nivel}!`;
    const configuracion = NIVELES[nivel - 1];

    for (let i = 0; i < configuracion.cantidad; i++) {
      const tamanio = this.#aleatorio(...configuracion.tamanio);
      const velocidad = this.#aleatorio(...configuracion.velocidad);
      const bicho = new Bicho(this.#siguienteId++, tamanio, velocidad, this, i * 120);
      this.#bichos.push(bicho);
      bicho.mostrar(this.#zona);
      bicho.volar();
    }
    this.#actualizarVivos();
  }

  // Suma los puntos del bicho y comprueba si se ha superado el nivel.
  manejarMuerte(bicho) {
    if (this.#estado !== "jugando" || !this.#bichos.includes(bicho) || bicho.vivo) return;
    this.puntos += bicho.puntos;
    this.#actualizarVivos();
    this.comprobarVictoria();
  }

  // Termina la partida cuando un bicho vivo alcanza el borde derecho.
  manejarEscape(bicho) {
    if (this.#estado !== "jugando" || !this.#bichos.includes(bicho) || !bicho.vivo) return;
    this.#estado = "perdido";
    this.mensaje = `GAME OVER. Puntos: ${this.#puntos}`;
    this.reproducirSonido("game-over-arcade.wav");
    this.limpiar();
  }

  // Declara la victoria cuando ya no queda ningún bicho vivo.
  comprobarVictoria() {
    if (this.#estado !== "jugando" || this.#bichos.some((bicho) => bicho.vivo)) return;
    this.#estado = "ganado";
    this.mensaje = this.#nivel === 5
      ? "¡HAS GANADO EL JUEGO!"
      : `¡NIVEL ${this.#nivel} SUPERADO!`;
    this.reproducirSonido("win.wav");
  }

  // Actualiza el número de bichos vivos que aparece en el marcador.
  #actualizarVivos() {
    this.#marcadorVivos.textContent = this.#bichos.filter((bicho) => bicho.vivo).length;
  }

  // Retira todos los bichos y cancela sus movimientos y explosiones pendientes.
  limpiar() {
    this.#bichos.forEach((bicho) => bicho.eliminar());
    this.#bichos = [];
    this.#actualizarVivos();
  }

  // Reproduce el efecto correspondiente e informa si el navegador lo impide.
  reproducirSonido(nombre) {
    const audio = new Audio(`public/audio/${nombre}`);
    audio.play().catch((error) => console.error(`No se pudo reproducir ${nombre}:`, error));
  }
}
