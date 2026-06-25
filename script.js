// JavaScript: menu, tema e validação do formulário

// Pega os elementos do HTML
const botaoMenu = document.getElementById('botao-menu');
const menu = document.getElementById('menu');
const botaoTema = document.getElementById('botao-tema');
const formulario = document.getElementById('form-contato');
const resposta = document.getElementById('resposta-formulario');

// Mostra ou esconde o menu em telas pequenas
botaoMenu.addEventListener('click', function () {
  menu.classList.toggle('mostrar');
});

// Alterna entre tema claro e escuro
botaoTema.addEventListener('click', function () {
  document.body.classList.toggle('tema-escuro');
});

// Validaçãode e-mail
function emailValido(email) {
  const regra = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regra.test(email);
}

// Valida o formulário e simula o envio
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (nome === '' || email === '' || mensagem === '') {
    resposta.style.color = 'red';
    resposta.textContent = 'Por favor, preencha todos os campos.';
    alert('Erro: todos os campos devem ser preenchidos.');
    return;
  }

  if (!emailValido(email)) {
    resposta.style.color = 'red';
    resposta.textContent = 'Digite um e-mail válido.';
    alert('Erro: e-mail inválido.');
    return;
  }

  resposta.style.color = 'green';
  resposta.textContent = 'Mensagem enviada com sucesso!';
  alert('Mensagem enviada com sucesso!');

  // Limpa o formulário depois da simulação
  formulario.reset();
});
