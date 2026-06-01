// Lista 01 de Exercícios de Revisão ES6 2015 ReactJS com Arrow Functions

// 1. Dobro
const dobro = n => n * 2;
console.log("Dobro de 5:", dobro(5)); // Saída: 10

// 2. Saudação fixa
const saudacao = () => "Olá, Mundo!";
console.log(saudacao()); // Saída: Olá, Mundo!

// 3. Soma simples
const soma = (a, b) => a + b;
console.log("Soma 10+20:", soma(10, 20)); // Saída: 30

// 4. Verificar Par
const ehPar = n => n % 2 === 0;
console.log("8 é par?", ehPar(8)); // Saída: true

// 5. Quadrado (Retorno implícito)
const quadrado = n => n ** 2;
console.log("Quadrado de 4:", quadrado(4)); // Saída: 16

// 6. Maioridade (Ternário)
const verificarMaioridade = idade => idade >= 18 ? "Maior de idade" : "Menor de idade";
console.log("Idade 16:", verificarMaioridade(16)); // Saída: Menor de idade

// 7. Conversão de Moeda
const dolarParaReal = valor => valor * 5.0;
console.log("U$ 50 em Reais: R$", dolarParaReal(50)); // Saída: 250

// 8. Template String
const apresentar = (nome, idade) => `Olá, meu nome é ${nome} e tenho ${idade} anos`;
console.log(apresentar("Lucas", 28)); // Saída: Olá, meu nome é Lucas e tenho 28 anos

// 9. Multiplicação por 10
const mult10 = n => n * 10;
console.log("7 x 10:", mult10(7)); // Saída: 70

// 10. Comprimento de String
const tamanhoTexto = str => str.length;
console.log("Tamanho de 'JavaScript':", tamanhoTexto("JavaScript")); // Saída: 10

// Dados para exibir na página web
const exercicios = [
  {
    titulo: "1. Dobro",
    descricao: "Converta function dobro(n) { return n * 2 } para arrow function.",
    codigo: "const dobro = n => n * 2;",
    resposta: `Dobro de 5: ${dobro(5)}`
  },
  {
    titulo: "2. Saudação fixa",
    descricao: 'Crie uma arrow function que retorne a string "Olá, Mundo!" sem receber parâmetros.',
    codigo: 'const saudacao = () => "Olá, Mundo!";',
    resposta: saudacao()
  },
  {
    titulo: "3. Soma simples",
    descricao: "Crie uma arrow function que receba a e b e retorne a soma.",
    codigo: "const soma = (a, b) => a + b;",
    resposta: `Soma 10+20: ${soma(10, 20)}`
  },
  {
    titulo: "4. Verificar Par",
    descricao: "Crie uma função que receba um número e retorne true se for par e false se for ímpar.",
    codigo: "const ehPar = n => n % 2 === 0;",
    resposta: `8 é par? ${ehPar(8)}`
  },
  {
    titulo: "5. Quadrado",
    descricao: "Crie uma arrow function que retorne o quadrado de um número usando retorno implícito.",
    codigo: "const quadrado = n => n ** 2;",
    resposta: `Quadrado de 4: ${quadrado(4)}`
  },
  {
    titulo: "6. Maioridade",
    descricao: 'Receba uma idade e retorne "Maior de idade" ou "Menor de idade" usando operador ternário.',
    codigo: 'const verificarMaioridade = idade => idade >= 18 ? "Maior de idade" : "Menor de idade";',
    resposta: `Idade 16: ${verificarMaioridade(16)}`
  },
  {
    titulo: "7. Conversão de Moeda",
    descricao: "Crie uma função que receba um valor em Dólar e retorne o valor em Real, considerando a taxa de 5.0.",
    codigo: "const dolarParaReal = valor => valor * 5.0;",
    resposta: `U$ 50 em Reais: R$ ${dolarParaReal(50)}`
  },
  {
    titulo: "8. Template String",
    descricao: 'Crie uma arrow function que receba nome e idade e retorne: "Olá, meu nome é [nome] e tenho [idade] anos".',
    codigo: "const apresentar = (nome, idade) => `Olá, meu nome é ${nome} e tenho ${idade} anos`;",
    resposta: apresentar("Lucas", 28)
  },
  {
    titulo: "9. Multiplicação por 10",
    descricao: "Crie uma função de uma única linha que multiplique um valor por 10.",
    codigo: "const mult10 = n => n * 10;",
    resposta: `7 x 10: ${mult10(7)}`
  },
  {
    titulo: "10. Comprimento de String",
    descricao: "Receba uma string e retorne a quantidade de caracteres dela.",
    codigo: "const tamanhoTexto = str => str.length;",
    resposta: `Tamanho de 'JavaScript': ${tamanhoTexto("JavaScript")}`
  }
];

const areaRespostas = document.getElementById("respostas");

function carregarRespostas() {
  areaRespostas.innerHTML = "";

  exercicios.forEach(exercicio => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
  <h2>${exercicio.titulo}</h2>
  <p><strong>Questão:</strong> ${exercicio.descricao}</p>
  <p><strong>Resposta:</strong> ${exercicio.resposta}</p>
  `;

    areaRespostas.appendChild(card);
  });
}

// Exibe automaticamente ao carregar a página
carregarRespostas();