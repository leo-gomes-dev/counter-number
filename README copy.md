# counter-number

# ⏱️ Projeto Contador com LocalStorage

Este é um projeto prático desenvolvido para a aula de JavaScript básico/intermediário. O objetivo principal é ensinar conceitos fundamentais de manipulação do DOM (Document Object Model), eventos de clique e persistência de dados no navegador utilizando a API `localStorage`.

## 🚀 Tecnologias Utilizadas
* HTML5 (Estrutura da página)
* CSS3 (Estilização básica)
* JavaScript Vanilla (Lógica e armazenamento)

## 🧠 Conceitos Aprendidos Nesta Aula
* **`document.querySelector()`**: Como selecionar elementos do HTML no JavaScript.
* **`addEventListener('DOMContentLoaded', ...)`**: Executar códigos de forma segura apenas após a estrutura da página estar carregada.
* **`addEventListener('click', ...)`**: Capturar e reagir às ações do usuário.
* **`localStorage.getItem()`**: Buscar dados salvos no navegador para não perder o progresso ao atualizar a página.
* **`localStorage.setItem()`**: Salvar e atualizar dados na memória do navegador.
* **Tratamento de Tipos (`Number()`)**: Converter textos salvos no `localStorage` em números operáveis.

---

## 🛠️ Código Atual da Aplicação

Atualmente, o projeto possui a lógica de inicialização e o incremento do contador a cada clique no botão:

```javascript
const message = document.querySelector(".message");
const btnContador = document.querySelector(".btnContador");
const btnLimpar = document.querySelector(".btnLimpar"); // Selecionado para o desafio!

function iniciar() {
  // 1. Recupera o valor inicial do localStorage ou começa em 0
  let contador = Number(localStorage.getItem("@contador")) || 0;

  // 2. Exibe o valor inicial na tela ao carregar a página
  if (message) {
    message.textContent = contador;
  }

  // 3. Atualiza os dados a cada clique no botão de incrementar
  if (btnContador) {
    btnContador.addEventListener("click", () => {
      contador += 1;
      
      // Salva o novo valor no armazenamento local
      localStorage.setItem("@contador", contador);
      
      // Atualiza o texto na tela
      if (message) {
        message.textContent = contador;
      }
    });
  }

  // [O código do botão limpar deve ser desenvolvido aqui dentro!]
}

window.addEventListener("DOMContentLoaded", iniciar);
```

---

## 🎯 Desafio Prático para os Alunos

Como você deve ter reparado no HTML da nossa página, nós já temos um botão com a classe `.btnLimpar` (selecionado no JavaScript como `btnLimpar`).

Seu desafio é implementar a lógica desse botão para que, ao ser clicado, ele faça três coisas:
1. Zerar a variável `contador` (voltar para `0`).
2. Atualizar o valor exibido na tela (`.message`) para `0`.
3. Atualizar o valor correspondente no `localStorage` para `0` (ou remover a chave `@contador`).

### 💡 Dicas para Resolver o Desafio:
* O botão de limpar precisa de um escutador de eventos do tipo `'click'`.
* Lembre-se de colocar essa lógica **dentro** da função `iniciar()`, logo abaixo da lógica do `btnContador`.
* Use o operador de atribuição simples (`=`) para mudar o valor do contador.
* Reutilize a linha de código que atualiza a tela (`message.textContent`) para refletir a mudança.

---

## 📦 Como Executar o Projeto
1. Clone este repositório ou baixe os arquivos em sua máquina.
2. Abra o arquivo `index.html` diretamente em seu navegador (ou utilize a extensão *Live Server* no VS Code).
3. Abra o Console do Desenvolvedor (F12 ou Botão Direito -> Inspecionar) para acompanhar o comportamento da aplicação.
