// Empezamos por el primer fotograma.
let fotograma = 1;

// Cambiamos la imagen de todos los drones cada 200 milisegundos.
setInterval(() => {
  // Después del fotograma 8 volvemos al 1.
  fotograma = (fotograma % 8) + 1;
  const drones = document.getElementsByClassName("dron");
  for (const dron of drones) {
    dron.src = `public/img/dron/${fotograma}.png`;
  }
}, 200);
