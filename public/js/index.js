import { Bicho } from "./class/Bicho.js";
import "./soldado/movimiento.js";
import "./dron/movimiento.js";
import "./raton/estilo.js";

const bicho = new Bicho(true);

console.log(bicho.toString());
