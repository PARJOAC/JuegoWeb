// Representa un bicho, su movimiento, su puntuación y su imagen en pantalla.
export class Bicho {
  #id;
  #tamanio;
  #velocidad;
  #puntos;
  #vivo = true;
  #imagen = null;
  #intervalo = null;
  #explosion = null;
  #juego;
  #x;
  #fotograma = 1;
  #pasos = 0;

  // Guarda sus datos y corrige el tamaño o la velocidad si no son válidos.
  constructor(id, tamanio, velocidad, juego, distancia) {
    this.#id = id;
    this.#tamanio = Number.isFinite(tamanio) && tamanio >= 20 && tamanio <= 200 ? tamanio : 100;
    this.#velocidad = Number.isFinite(velocidad) && velocidad > 0 && velocidad <= 50 ? velocidad : 5;
    this.#puntos = Math.round(this.#velocidad * 100 / this.#tamanio);
    this.#juego = juego;
    this.#x = -this.#tamanio - distancia;
  }

  get id() { return this.#id; }
  get tamanio() { return this.#tamanio; }
  get velocidad() { return this.#velocidad; }
  get puntos() { return this.#puntos; }
  get vivo() { return this.#vivo; }

  // Crea la imagen fuera de la pantalla y elige una altura dentro de la zona de juego.
  mostrar(contenedor) {
    const imagen = document.createElement("img");
    const tamanioVisible = Math.min(this.#tamanio, contenedor.clientHeight);
    const alturaDisponible = Math.max(0, contenedor.clientHeight - tamanioVisible);
    imagen.className = "bicho";
    imagen.src = "public/img/dron/1.png";
    imagen.alt = `Bicho ${this.#id}`;
    imagen.draggable = false;
    imagen.tabIndex = 0;
    imagen.setAttribute("role", "button");
    imagen.style.width = `${tamanioVisible}px`;
    imagen.style.height = `${tamanioVisible}px`;
    imagen.style.left = `${this.#x}px`;
    imagen.style.top = `${Math.floor(Math.random() * (alturaDisponible + 1))}px`;
    imagen.addEventListener("click", () => this.morir());
    imagen.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        this.morir();
      }
    });
    contenedor.appendChild(imagen);
    this.#imagen = imagen;
  }

  // Avanza cada 50 ms y cambia de fotograma cada cuatro pasos (200 ms).
  volar() {
    if (!this.#imagen || this.#intervalo !== null || !this.#vivo) return;
    this.#intervalo = setInterval(() => {
      this.#x += this.#velocidad;
      this.#imagen.style.left = `${this.#x}px`;
      this.#pasos++;
      if (this.#pasos % 4 === 0) {
        // El resto vuelve a 0 después del fotograma 8, así la animación se repite.
        this.#fotograma = (this.#fotograma % 8) + 1;
        this.#imagen.src = `public/img/dron/${this.#fotograma}.png`;
      }
      if (this.#x >= this.#imagen.parentElement.clientWidth) {
        this.detener();
        this.#juego.manejarEscape(this);
      }
    }, 50);
  }

  // Una muerte solo cuenta una vez y únicamente durante una partida activa.
  morir() {
    if (!this.#vivo || this.#juego.estado !== "jugando") return;
    this.#vivo = false;
    this.detener();
    let fotogramaExplosion = 1;
    this.#imagen.src = "public/img/explosion/1.png";
    this.#imagen.alt = "Explosión";
    this.#imagen.classList.add("explosion");
    this.#imagen.removeAttribute("role");
    this.#imagen.removeAttribute("tabindex");
    this.#juego.reproducirSonido("explosion01.wav");
    // Los ocho fotogramas duran 40 ms cada uno; después se elimina la imagen.
    this.#explosion = setInterval(() => {
      fotogramaExplosion++;
      if (fotogramaExplosion > 8) {
        this.eliminar();
      } else {
        this.#imagen.src = `public/img/explosion/${fotogramaExplosion}.png`;
      }
    }, 40);
    this.#juego.manejarMuerte(this);
  }

  // Detiene el movimiento sin borrar todavía la imagen.
  detener() {
    if (this.#intervalo !== null) {
      clearInterval(this.#intervalo);
      this.#intervalo = null;
    }
  }

  // Cancela sus temporizadores y retira su imagen del documento.
  eliminar() {
    this.detener();
    if (this.#explosion !== null) {
      clearInterval(this.#explosion);
      this.#explosion = null;
    }
    if (this.#imagen) {
      this.#imagen.remove();
      this.#imagen = null;
    }
  }
}
