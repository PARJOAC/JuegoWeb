// Buscamos la imagen del soldado y empezamos por el primer fotograma.
const dron = document.getElementById("dron");
let fotograma = 1;

// Cambiamos de imagen cada 200 milisegundos para crear la animación.
setInterval(() => {
  // El resto de dividir entre 8 hace que después del fotograma 4 vuelva al 1.
  fotograma = (fotograma % 8) + 1;
  dron.src = `public/img/dron/${fotograma}.png`;
}, 200);
