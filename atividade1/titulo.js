const titulo = document.getElementById("titulo");

const cores = ["red", "blue", "green", "purple", "orange"];
let indice = 0;

setInterval(() => {
  titulo.style.color = cores[indice];
  indice++;

  if (indice >= cores.length) {
    indice = 0;
  }
}, 30000); // 30 segundos
