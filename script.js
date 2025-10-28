let nome = prompt("Qual é o seu nome ? ");

let ano = prompt("Em que ano você nasceu ? ")

let cidade = prompt("Qual é o seu nome da sua cidade natal ? ");

let idade = 2025 - ano;

alert("Olá, " + nome + " , você nasceu em " + cidade + " e tem " + idade + " anos.")

if (idade >= 18) {
    alert("Você é maior de idade.");
} else {
    alert("Você é menor de idade.");
}
