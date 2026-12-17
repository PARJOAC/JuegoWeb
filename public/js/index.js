const APP_SEED = 4092;

import { Juego } from "./class/Juego.js";
import "./soldado/movimiento.js";

// Creamos una única partida; los bichos acceden a ella mediante su referencia.
const juego = new Juego();
juego.iniciar();
