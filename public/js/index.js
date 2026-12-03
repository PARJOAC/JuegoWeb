import { Dron } from "./class/Dron.js";

//Movimiento del soldado y el dron
import "./soldado/movimiento.js";
import "./dron/movimiento.js";

// Estilo del raton
import "./raton/estilo.js";

const bicho = new Dron(true);

console.log(bicho.toString());
