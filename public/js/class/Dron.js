import { Tamanio } from "../enum/Tamanio.js";
import config from "../config.json" with { type: "json" };

const tamanios = Object.keys(Tamanio);
const bichosId = new Set();
const maxBichos = config.bichos.max;

class Dron {
  constructor() {
    this.tamanio = tamanios[Math.floor(Math.random() * tamanios.length)];
    this.vivo = true;
    this.id = this.generarId();
    this.fotograma = "1";
  }

  generarId() {
    if (bichosId.size >= maxBichos) {
      throw new Error("No quedan IDs disponibles entre 1 y 100.");
    }

    let numRandom = Math.floor(Math.random() * maxBichos) + 1;
    while (bichosId.has(numRandom)) {
      numRandom = Math.floor(Math.random() * maxBichos) + 1;
    }

    bichosId.add(numRandom);
    return numRandom;
  }
  set Vivo(estadoNuevo) {
    this.vivo = estadoVivo;
  }

  cambiarVivo() {
    this.vivo = !this.vivo;
  }

  toString() {
    return `Dron con id: ${this.id} | Vivo: ${this.vivo ? "Sí" : "No"} | Tamaño: ${this.tamanio}`;
  }
}

export { Dron };
