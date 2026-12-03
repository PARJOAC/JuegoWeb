const miCursor = "url('public/img/mira.png') 0 0, auto";

const estilo = document.createElement("style");
estilo.innerHTML = `* { cursor: ${miCursor} !important; }`;
document.head.appendChild(estilo);
