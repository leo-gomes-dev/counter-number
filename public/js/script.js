const messageBox = document.querySelector(".message");
const btnContador = document.querySelector(".btnContador");
const btnClear = document.querySelector(".btnClear");

// function iniciar() {
//   let contador = Number(localStorage.getItem("@contador")) || 0;

//   contador += 1;

//   localStorage.setItem("@contador", contador);

//   if (messageBox) {
//     messageBox.textContent = contador;
//   }
// }

function iniciar() {
  let contador = Number(localStorage.getItem("@contador")) || 0;
  if (messageBox) {
    messageBox.textContent = contador;
  }

  if (btnContador) {
    btnContador.addEventListener("click", () => {
      contador += 1;
      localStorage.setItem("@contador", contador);
      messageBox.textContent = contador;
    });
  }

  if (btnClear) {
    btnClear.addEventListener("click", () => {
      contador = 0;
      localStorage.setItem("@contador", contador);
      messageBox.textContent = contador;
    });
  }
}

window.addEventListener("DOMContentLoaded", iniciar);
