const messageBox = document.querySelector(".message");
const btnContador = document.querySelector(".btnContador");
const btnClear = document.querySelector(".btnClear");

function iniciar() {
  // 1. Recupera o valor inicial do localStorage ou começa em 0
  let contador = Number(localStorage.getItem("@contador")) || 0;

  // 2. Exibe o valor inicial na tela ao carregar a página
  if (messageBox) {
    messageBox.textContent = contador;
  }

  // 3. Incrementa o contador a cada clique no botão "Counter"
  if (btnContador) {
    btnContador.addEventListener("click", () => {
      contador += 1;
      localStorage.setItem("@contador", contador);

      if (messageBox) {
        messageBox.textContent = contador;
      }
    });
  }

  // 4. Zera o contador a cada clique no botão "Clear"
  if (btnClear) {
    btnClear.addEventListener("click", () => {
      contador = 0;
      localStorage.setItem("@contador", contador); // Alinha o banco com o valor zero

      if (messageBox) {
        messageBox.textContent = contador;
      }
    });
  }
}

// 5. Inicializa o script com segurança após o carregamento do DOM
window.addEventListener("DOMContentLoaded", iniciar);
