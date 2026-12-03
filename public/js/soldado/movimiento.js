// Buscamos la imagen del soldado y empezamos por el primer fotograma.
const soldado = document.getElementById("soldado");
let fotograma = 1;

// Cambiamos de imagen cada 200 milisegundos para crear la animación.
setInterval(() => {
  // El resto de dividir entre 4 hace que después del fotograma 4 vuelva al 1.
  fotograma = (fotograma % 4) + 1;
  soldado.src = `public/img/soldado/${fotograma}.png`;
}, 200);
