
/*
==========================================
 SISTEMA DE CADASTRO DE PESSOAS E IMC
==========================================

O QUE FOI IMPLEMENTADO:

1. Coleta de dados do usuário.
2. Conversão de dados para números.
3. Validação das informações digitadas.
4. Cálculo do IMC.
5. Classificação do resultado do IMC.
6. Exibição dos dados cadastrados.
7. Tratamento de cancelamento e dados inválidos.
8. Integração do JavaScript com o HTML através do DOM.
9. Evento de clique para iniciar o sistema.

O código foi organizado em funções para facilitar
a leitura, manutenção e reutilização.
*/


// ==========================================
// FUNÇÃO PARA COLETAR OS DADOS
// ==========================================

// function: palavra utilizada para criar uma função.
// coletarDados: nome dado à função.
// (): indica que essa função não recebe parâmetros.
// {}: delimitam o bloco de comandos da função.

// Valida se o nome contém apenas letras (com acentos), espaços, hífen e apóstrofo.
// .trim() remove espaços do começo e do fim.
// .test() devolve true se o texto combina com o padrão.
function nomeValido(nome) {
    if (nome === null) return false;          // usuário clicou em "Cancelar"
    const texto = nome.trim();
    if (texto === "") return false;           // campo vazio
    return /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/.test(texto);
}

function coletarDados() {
    const nome = prompt("Digite seu nome:");

    if (!nomeValido(nome)) {
        alert("ERRO! - Nome inválido");
        return;                               // para o programa aqui
    }

    const idade = Number(prompt("Digite sua idade:"));
    const altura = Number(prompt("Digite sua altura (ex: 1.75):"));
    const peso = Number(prompt("Digite seu peso (ex: 72.5):"));
    const cidade = prompt("Digite sua cidade:");

    return {
        nome: nome.trim(),
        idade: idade,
        altura: altura,
        peso: peso,
        cidade: cidade
    };
}

const dados = coletarDados();
console.log(dados);

// ==========================================
// FUNÇÃO PARA VALIDAR OS DADOS
// ==========================================

// validarDados: função responsável por verificar as informações.
// pessoa: parâmetro que recebe o objeto retornado por coletarDados().

function validarDados(pessoa) {

    // if: estrutura condicional que verifica uma situação.
    // ===: compara valores e também seus tipos.
    // null: representa ausência de valor.
    // trim(): remove espaços em branco do início e do final do texto.
    // ||: significa OU. Basta uma das condições ser verdadeira.

    if (pessoa.nome === null || pessoa.nome.trim() === "") {

        // return false: informa que os dados não são válidos.
        return false;
    }

    // Number.isInteger(): verifica se o valor é um número inteiro.
    // !: operador de negação, inverte o resultado da condição.
    // pessoa.idade < 0: verifica se a idade é negativa.
    // Se uma dessas situações acontecer, a idade será considerada inválida.

    if (!Number.isInteger(pessoa.idade) || pessoa.idade < 0) {
        return false;
    }

    // Aqui verificamos a altura e o peso.
    // Number.isFinite(): verifica se o valor é um número finito.
    // <=: significa menor ou igual.
    // Altura e peso precisam ser maiores que zero.
    // || significa OU, então qualquer condição inválida interrompe a validação.

    if (
        !Number.isFinite(pessoa.altura) ||
        pessoa.altura <= 0 ||
        !Number.isFinite(pessoa.peso) ||
        pessoa.peso <= 0
    ) {
        return false;
    }

    // Verifica se a cidade foi cancelada ou se foi digitada vazia.
    // trim() evita aceitar somente espaços em branco.

    if (pessoa.cidade === null || pessoa.cidade.trim() === "") {
        return false;
    }

    // Se o código chegar até aqui, significa que todas as validações passaram.
    // return true: informa que os dados são válidos.

    return true;
}


// ==========================================
// FUNÇÃO PARA CALCULAR O IMC
// ==========================================

// calcularIMC: função responsável por realizar o cálculo.
// peso e altura: parâmetros que recebem os valores da pessoa.

function calcularIMC(peso, altura) {

    // Fórmula do IMC:
    // Peso dividido pela altura multiplicada por ela mesma.
    // Exemplo: 72 / (1.75 * 1.75).

    const resultado = peso / (altura * altura);

    // Devolve o resultado do cálculo para quem chamou a função.

    return resultado;
}


// ==========================================
// FUNÇÃO PARA CLASSIFICAR O IMC
// ==========================================

// classificarIMC: recebe o resultado do IMC.
// imc: parâmetro que contém o valor calculado anteriormente.

function classificarIMC(imc) {

    // if: verifica se o IMC está abaixo de 18.5.
    // Se a condição for verdadeira, retorna a classificação.

    if (imc < 18.5) {
        return "Abaixo do peso";
    }

    // else if: verifica uma nova condição caso a anterior seja falsa.
    // Aqui verificamos se o IMC é menor que 25.

    else if (imc < 25) {
        return "Peso normal";
    }

    // Verifica se o IMC é menor que 30.
    // Como as condições anteriores já foram verificadas,
    // esse intervalo representa sobrepeso.

    else if (imc < 30) {
        return "Sobrepeso";
    }

    // Verifica se o IMC é menor que 35.
    // Classificação: obesidade grau I.

    else if (imc < 35) {
        return "Obesidade grau I";
    }

    // Verifica se o IMC é menor que 40.
    // Classificação: obesidade grau II.

    else if (imc < 40) {
        return "Obesidade grau II";
    }

    // else: executa quando nenhuma das condições anteriores é verdadeira.
    // Nesse caso, o IMC é igual ou superior a 40.

    else {
        return "Obesidade grau III";
    }
}


// ==========================================
// FUNÇÃO PARA EXIBIR O CADASTRO
// ==========================================

// exibirCadastro: função responsável por apresentar os resultados.
// pessoa: recebe o objeto com os dados cadastrados.
// imc: recebe o resultado do cálculo.

function exibirCadastro(pessoa, imc) {

    // Chama a função classificarIMC().
    // O resultado da classificação é armazenado na variável classificacao.

    const classificacao = classificarIMC(imc);

    // Template string: permite criar textos com várias linhas.
    // As crases (`) permitem inserir variáveis utilizando ${}.
    // ${}: insere valores de variáveis dentro do texto.

    const mensagem = `
==================================
       CADASTRO DE PESSOA
==================================

Nome: ${pessoa.nome}
Idade: ${pessoa.idade} anos
Altura: ${pessoa.altura.toFixed(2)} m
Peso: ${pessoa.peso.toFixed(1)} kg
Cidade: ${pessoa.cidade}

----------------------------------
       RESULTADO DO IMC
----------------------------------

IMC: ${imc.toFixed(2)}
Classificação: ${classificacao}

==================================
       CADASTRO FINALIZADO
==================================
        `;

    // alert(): exibe uma caixa de mensagem na tela do navegador.
    // Apresenta os dados e o resultado do IMC.

    alert(mensagem);

    // console.log(): apresenta informações no console do navegador.
    // Útil para acompanhar resultados e testar o funcionamento do código.

    console.log(mensagem);
}


// ==========================================
// FUNÇÃO PRINCIPAL DO SISTEMA
// ==========================================

// iniciarSistema: função responsável por controlar a execução.
// Ela conecta as outras funções na ordem correta.

function iniciarSistema() {

    // Chama a função coletarDados().
    // O objeto retornado é armazenado na variável pessoa.

    const pessoa = coletarDados();

    // Verifica se o usuário cancelou a coleta do nome ou da cidade.
    // === null: identifica quando o usuário clicou em cancelar.
    // ||: significa OU.
    // Se alguma dessas situações acontecer, o cadastro será interrompido.

    // Se o usuário cancelar a primeira pergunta
    // ou qualquer outra, não continua o cadastro.

    if (pessoa.nome === null ||
        pessoa.cidade === null) {

        // Exibe uma mensagem informando que o cadastro foi cancelado.

        alert("Cadastro cancelado pelo usuário.");

        // return: encerra a execução da função naquele momento.
        return;
    }

    // Chama a função validarDados().
    // Envia o objeto pessoa para verificar se os dados são válidos.
    // O resultado true ou false é armazenado em dadosValidos.

    const dadosValidos = validarDados(pessoa);

    // if: verifica se a variável dadosValidos possui valor true.
    // Se os dados forem válidos, o sistema continua.

    if (dadosValidos) {

        // Chama a função calcularIMC().
        // Envia o peso e a altura armazenados no objeto pessoa.
        // O resultado é armazenado na variável imc.

        const imc = calcularIMC(
            pessoa.peso,
            pessoa.altura
        );

        // Chama a função exibirCadastro().
        // Envia o objeto pessoa e o resultado do IMC.
        // Essa função monta e apresenta o cadastro completo.

        exibirCadastro(pessoa, imc);

    }

    // else: executa quando os dados não passam pela validação.

    else {

        // Exibe uma mensagem de erro para o usuário.

        alert("ERRO: Dados inválidos! Verifique as informações.");

        // Registra no console que o cadastro não foi realizado.

        console.log("Cadastro não realizado. Dados inválidos.");
    }
}


// ==========================================
// LIGAÇÃO COM O DOM
// ==========================================

// DOM (Document Object Model):
// É a representação da página HTML que permite ao JavaScript
// localizar e interagir com os elementos da página.


// document: representa o documento HTML.
// getElementById(): procura um elemento pelo seu atributo ID.
// "btnIniciar": ID do botão existente no HTML.
// O elemento encontrado é armazenado na variável botaoIniciar.

// Capturamos o botão pelo ID.

const botaoIniciar = document.getElementById("btnIniciar");


// addEventListener(): adiciona um evento a um elemento.
// "click": indica que o evento será executado quando houver um clique.
// function(): função anônima executada após o clique.
// iniciarSistema(): chama a função principal do sistema.

// Criamos o evento de clique.

botaoIniciar.addEventListener("click", function() {

    // Quando o usuário clicar no botão,
    // a função principal será executada.

    iniciarSistema();

});
