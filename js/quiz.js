
const perguntas = [
    {
        pergunta: "Qual é o sonho de Monkey D. Luffy?",
        respostas: [
            {id: 1, text: "Ser o maior espadachim do mundo", correta: false},
            {id: 2, text: "Encontrar o One Piece e se tornar o Rei dos Piratas", correta: true},
            {id: 3, text: "Encontrar o All Blue", correta: false},
            {id: 4, text: "Derrotar todos os Yonkou", correta: false}
        ]
    },
    {
        pergunta: "Qual é o nome do espadachim dos Chapéus de Palha?",
        respostas: [
            {id: 1, text: "Sanji", correta: false},
            {id: 2, text: "Usopp", correta: false},
            {id: 3, text: "Roronoa Zoro", correta: true},
            {id: 4, text: "Franky", correta: false}
        ]
    },
    {
        pergunta: "Qual é o nome do navio que substituiu o Going Merry?",
        respostas: [
            {id: 1, text: "Red Force", correta: false},
            {id: 2, text: "Thousand Sunny", correta: true},
            {id: 3, text: "Polar Tang", correta: false},
            {id: 4, text: "Moby Dick", correta: false}
        ]
    },
    {
        pergunta: "Qual é o nome da ilha onde Luffy treinou durante o timeskip?",
        respostas: [
            {id: 1, text: "Punk Hazard", correta: false},
            {id: 2, text: "Dressrosa", correta: false},
            {id: 3, text: "Amazon Lily", correta: false},
            {id: 4, text: "Rusukaina", correta: true}
        ]
    },
    {
        pergunta: "Qual é a arma ancestral associada à princesa Shirahoshi?",
        respostas: [
            {id: 1, text: "Pluton", correta: false},
            {id: 2, text: "Uranus", correta: false},
            {id: 3, text: "Poseidon", correta: true},
            {id: 4, text: "Hades", correta: false}
        ]
    },
    {
        pergunta: "Quem possuía a Ope Ope no Mi antes de Trafalgar Law?",
        respostas: [
            {id: 1, text: "Donquixote Rosinante", correta: false},
            {id: 2, text: "Diez Barrels", correta: true},
            {id: 3, text: "Vergo", correta: false},
            {id: 4, text: "Sengoku", correta: false}
        ]
    },
    {
        pergunta: "Qual era o nome do reino governado pela família Nefertari?",
        respostas: [
            {id: 1, text: "Dressrosa", correta: false},
            {id: 2, text: "Alabasta", correta: true},
            {id: 3, text: "Goa", correta: false},
            {id: 4, text: "Sorbet", correta: false}
        ]
    },
    {
        pergunta: "Qual é o nome do navio de Gol D. Roger?",
        respostas: [
            {id: 1, text: "Oro Jackson", correta: true},
            {id: 2, text: "Victoria Punk", correta: false},
            {id: 3, text: "Thriller Bark", correta: false},
            {id: 4, text: "Queen Mama Chanter", correta: false}
        ]
    }
];


const perguntas2 = document.getElementById("pergunta")
const btnrespostas = document.getElementById("btn-respostas")
const btnproximo = document.getElementById("btn-proximo")

let indexPergunta = 0;
let pontuação = 0;

function começarQuiz(){
    indexPergunta = 0;
    pontuação = 0;
    btnproximo.innerHTML = "Próximo";
    mostrarPergunta();
}
function reset(){
    btnproximo.style.display = "none";
    while (btnrespostas.firstChild){
        btnrespostas.removeChild(btnrespostas.firstChild)
    }
}
function mostrarPergunta(){
    reset();
    let perguntaAtual = perguntas[indexPergunta];
    let prguntaNo = indexPergunta + 1;
    perguntas2.innerHTML = prguntaNo + ". " + perguntaAtual.pergunta

    perguntaAtual.respostas.forEach((respostas) =>{
        const button = document.createElement("button");
        button.innerHTML = respostas.text;
        button.dataset.id = respostas.id
        button.classList.add("btn");
        button.addEventListener("click", selecioneResposta);        
        btnrespostas.appendChild(button);
    })
}

function selecioneResposta(e){
    respostas = perguntas[indexPergunta].respostas;
    const respostaCorreta = respostas.filter((respostas) => respostas.correta == true)[0];

    const btnselecionado = e.target;
    const éCorreto = btnselecionado.dataset.id == respostaCorreta.id;
    if(éCorreto){
        btnselecionado.classList.add("correto");
        pontuação++;
    } else {
        btnselecionado.classList.add("errado");
    }
    Array.from(btnrespostas.children).forEach((button) =>{
        button.disabled = true;
    });
    btnproximo.style.display = "block";
}
function mostrarPontuação(){
    reset();
    perguntas2.innerHTML = `Você acertou ${pontuação} de ${perguntas.length}!`;
    btnproximo.innerHTML = "Jogue novamente";
    btnproximo.style.display = "block";
}
function aparecebtnproximo(){
    indexPergunta++;
    if(indexPergunta < perguntas.length){
        mostrarPergunta();
    } else {
        mostrarPontuação();
    }
}
btnproximo.addEventListener("click", () => {
    if(indexPergunta < perguntas.length){
        aparecebtnproximo();
    } else {
        começarQuiz();
    }
})
começarQuiz();