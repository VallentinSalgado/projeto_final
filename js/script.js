
let nome = "Tedokan Dojo";
let mensalidade = 130;
let aulaGratis = true;
let alunoVip = false;

console.log(nome);
console.log(mensalidade);
console.log(aulaGratis);

let desconto = mensalidade - 10;
let brinde = mensalidade >= 100 || alunoVip;

console.log("Preço com desconto: R$", desconto);
console.log("Ganha brinde?", brinde);

// Saudação
let hora = new Date().getHours();
let saudacao;

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora <= 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

// Horário de atendimento
let aberto = hora >= 9 && hora < 21;

if (aberto) {
    document.getElementById("mensagem-horario").textContent =
        saudacao + "! Estamos dentro do horário de atendimento do exemplo.";
} else {
    document.getElementById("mensagem-horario").textContent =
        saudacao + "! Estamos fora do horário de atendimento do exemplo.";
}

// Mensagem do dia
let dia = new Date().getDay();
let mensagem;

switch (dia) {
    case 0: mensagem = "Domingo: descanse!"; break;
    case 1: mensagem = "Segunda-feira: comece com energia!"; break;
    case 2: mensagem = "Terça-feira: conheça o Yusul!"; break;
    case 3: mensagem = "Quarta-feira: siga firme!"; break;
    case 4: mensagem = "Quinta-feira: aprenda algo novo!"; break;
    case 5: mensagem = "Sexta-feira: termine bem a semana!"; break;
    default: mensagem = "Sábado: confira os horários!";
}

document.getElementById("promocao-dia").textContent = mensagem;

// Formulário
document.getElementById("form-contato").addEventListener("submit", function(evento) {
    evento.preventDefault();

    let nomeAluno = document.getElementById("nome").value;

    document.getElementById("resposta-form").textContent =
        "Obrigado, " + nomeAluno + "! Mensagem simulada.";
});

alert("Bem-vindo ao " + nome + "!");
