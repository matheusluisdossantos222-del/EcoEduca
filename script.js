/* LOGIN */

const form = document.getElementById("loginForm");

if(form){

  form.addEventListener("submit", function(event){

    event.preventDefault();

    const email =
    document.getElementById("email").value;

    const senha =
    document.getElementById("senha").value;

    const emailSalvo =
    localStorage.getItem("email");

    const senhaSalva =
    localStorage.getItem("senha");

    if(email === emailSalvo &&
       senha === senhaSalva){

      alert("Login realizado com sucesso!");

      window.location.href = "index.html";

    }else{

      alert("Email ou senha incorretos!");

    }

  });

}

/* CADASTRO */

const cadastroForm =
document.getElementById("cadastroForm");

if(cadastroForm){

  cadastroForm.addEventListener("submit",
  function(event){

    event.preventDefault();

    const nome =
    document.getElementById("nomeUsuario").value;

    const email =
    document.getElementById("novoEmail").value;

    const senha =
    document.getElementById("novaSenha").value;

    localStorage.setItem("nome", nome);

    localStorage.setItem("email", email);

    localStorage.setItem("senha", senha);

    alert("Cadastro realizado com sucesso!");

    window.location.href = "login.html";

  });

}

/* QUIZ */

const perguntas = [

  {
    pergunta:
    "Qual é o principal gás responsável pelo agravamento do efeito estufa?",

    respostas: [
      "Oxigênio",
      "Hidrogênio",
      "Dióxido de carbono (CO₂)",
      "Nitrogênio"
    ],

    correta: 2
  },

  {
    pergunta:
    "Qual prática contribui diretamente para a redução do desperdício de água?",

    respostas: [
      "Utilizar mangueira para limpar calçadas",
      "Reaproveitar água da chuva",
      "Manter torneiras abertas",
      "Tomar banhos longos"
    ],

    correta: 1
  },

  {
    pergunta:
    "A coleta seletiva é importante porque:",

    respostas: [
      "Aumenta a produção de lixo",
      "Dificulta a reciclagem",
      "Permite separar resíduos recicláveis",
      "Substitui o tratamento de esgoto"
    ],

    correta: 2
  },

  {
    pergunta:
    "Qual destes materiais possui maior tempo de decomposição na natureza?",

    respostas: [
      "Papel",
      "Vidro",
      "Casca de banana",
      "Folhas secas"
    ],

    correta: 1
  },

  {
    pergunta:
    "As energias renováveis são importantes porque:",

    respostas: [
      "São inesgotáveis e menos poluentes",
      "Produzem mais resíduos tóxicos",
      "Dependem exclusivamente do petróleo",
      "Aumentam a emissão de gases poluentes"
    ],

    correta: 0
  },

  {
    pergunta:
    "O desmatamento excessivo pode causar:",

    respostas: [
      "Aumento da biodiversidade",
      "Redução das mudanças climáticas",
      "Erosão do solo e perda de habitats",
      "Melhoria da qualidade do ar"
    ],

    correta: 2
  },

  {
    pergunta:
    "Qual alternativa representa um hábito sustentável?",

    respostas: [
      "Descarte irregular de lixo",
      "Uso excessivo de plástico descartável",
      "Economia de energia elétrica",
      "Queima de resíduos domésticos"
    ],

    correta: 2
  },

  {
    pergunta:
    "A reciclagem contribui para:",

    respostas: [
      "Maior exploração de recursos naturais",
      "Redução da poluição ambiental",
      "Aumento do lixo urbano",
      "Desperdício de matéria-prima"
    ],

    correta: 1
  },

  {
    pergunta:
    "O aquecimento global está relacionado principalmente:",

    respostas: [
      "À diminuição da temperatura terrestre",
      "Ao excesso de emissão de gases poluentes",
      "Ao aumento das áreas florestais",
      "À redução da atividade industrial"
    ],

    correta: 1
  },

  {
    pergunta:
    "Qual atitude ajuda na preservação do meio ambiente?",

    respostas: [
      "Desperdício de água potável",
      "Uso consciente de recursos naturais",
      "Poluição de rios",
      "Queimadas ilegais"
    ],

    correta: 1
  }

];

const perguntaElemento =
document.getElementById("pergunta");

const respostasElemento =
document.getElementById("respostas");

const proximaBotao =
document.getElementById("proxima");

const resultadoElemento =
document.getElementById("resultado");

let perguntaAtual = 0;

let pontuacao = 0;

function carregarPergunta(){

  if(!perguntaElemento) return;

  const pergunta =
  perguntas[perguntaAtual];

  perguntaElemento.innerText =
  pergunta.pergunta;

  respostasElemento.innerHTML = "";

  pergunta.respostas.forEach(
  (resposta, index)=>{

    const botao =
    document.createElement("button");

    botao.innerText = resposta;

    botao.classList.add("resposta-btn");

    botao.addEventListener("click", ()=>{

      if(index === pergunta.correta){

        pontuacao++;

      }

      proximaBotao.style.display =
      "block";

    });

    respostasElemento.appendChild(botao);

  });

}

if(proximaBotao){

  proximaBotao.addEventListener("click", ()=>{

    perguntaAtual++;

    if(perguntaAtual < perguntas.length){

      carregarPergunta();

      proximaBotao.style.display =
      "none";

    }else{

      document.getElementById("quiz").innerHTML =
      "";

      let mensagem = "";

      if(pontuacao <= 3){

        mensagem =
        "Você pode melhorar seus conhecimentos ambientais 🌱";

      }else if(pontuacao <= 7){

        mensagem =
        "Bom trabalho! Você possui boa consciência ambiental ♻️";

      }else{

        mensagem =
        "Excelente! Você demonstra grande conhecimento sobre sustentabilidade 🌍";

      }

      resultadoElemento.innerText =

      "Você acertou " +
      pontuacao +
      " de " +
      perguntas.length +
      " perguntas! " +
      mensagem;

      localStorage.setItem(
      "pontuacao",
      pontuacao
      );
      /* 🏆 SALVAR RANKING */

const ranking =
JSON.parse(localStorage.getItem("ranking")) || [];

ranking.push({
  nome: localStorage.getItem("nome"),
  pontos: pontuacao
});

ranking.sort((a, b) => b.pontos - a.pontos);

localStorage.setItem(
  "ranking",
  JSON.stringify(ranking)
);
      const nome =
      localStorage.getItem("nome");

  document.getElementById("pontuacaoFinal").innerText =
/* 🎉 CONFETE */

confetti({
  particleCount: 200,
  spread: 120,
  origin: { y: 0.6 }
});
nome +
" fez " +
pontuacao +
" de " +
perguntas.length +
" pontos no Quiz Ambiental 🌱";

resultadoElemento.innerText =
"Você acertou " +
pontuacao +
" de " +
perguntas.length +
" perguntas! " +
mensagem + "\n\n" +
"Você será redirecionado para o painel do aluno em instantes... 🌱";

let tempo = 6;

const intervalo = setInterval(() => {
  resultadoElemento.innerText =
    "Você acertou " +
    pontuacao +
    " de " +
    perguntas.length +
    " perguntas! " +
    mensagem + "\n\n" +
    "Redirecionando em " + tempo + " segundos... 🌱";

  tempo--;

  if (tempo < 0) {
    clearInterval(intervalo);
    window.location.href = "dashboard.html";
  }
}, 1000);

    }

  });

}

if(perguntaElemento){

  carregarPergunta();

  proximaBotao.style.display =
  "none";

}/* DASHBOARD */

const nomeDashboard =
document.getElementById("nomeDashboard");

if(nomeDashboard){

  const nome =
  localStorage.getItem("nome");

  nomeDashboard.innerText =

  "Parabéns, " + nome + "! 🌱";

}

const pontuacaoUsuario =
document.getElementById("pontuacaoUsuario");

if (pontuacaoUsuario) {
  const pontos = localStorage.getItem("pontuacao");

  pontuacaoUsuario.innerText = pontos + "/10 acertos";
}
document.addEventListener("DOMContentLoaded", () => {
  const darkModeBtn = document.getElementById("darkModeBtn");

  if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("dark-mode");
  }

  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("tema", "escuro");
      } else {
        localStorage.setItem("tema", "claro");
      }
    });
  }
});document.addEventListener("DOMContentLoaded", () => {
  const nomeDashboard = document.getElementById("nomeDashboard");

  if (!nomeDashboard) return;

  const nome = localStorage.getItem("nome") || "Aluno";
  let pontos = Number(localStorage.getItem("pontuacao")) || 0;

  let nivel = "";

  if (pontos <= 3) nivel = "Iniciante 🌱";
  else if (pontos <= 7) nivel = "Intermediário 🌿";
  else nivel = "Avançado 🌳";

  nomeDashboard.innerText = `Parabéns, ${nome}! 🌱 Você está no nível ${nivel}`;
});/* 🔥 PROGRESSO DO QUIZ */

document.addEventListener("DOMContentLoaded", () => {

  const barra =
  document.getElementById("progresso");

  if(!barra) return;

  let pontos =
  Number(localStorage.getItem("pontuacao")) || 0;

  let porcentagem =
  (pontos / 10) * 100;

  barra.style.width =
  porcentagem + "%";

});/* 🏅 SISTEMA DE MEDALHAS */

document.addEventListener("DOMContentLoaded", () => {

  const medalha =
  document.getElementById("medalhaUsuario");

  if(!medalha) return;

  let pontos =
  Number(localStorage.getItem("pontuacao")) || 0;

  if(pontos <= 3){

    medalha.innerText =
    "🥉 Medalha Bronze Ambiental";

  }else if(pontos <= 7){

    medalha.innerText =
    "🥈 Medalha Prata Ambiental";

  }else{

    medalha.innerText =
    "🥇 Medalha Ouro Ambiental";

  }

});/* 🏆 MOSTRAR RANKING */

document.addEventListener("DOMContentLoaded", () => {

  const rankingGlobal =
  document.getElementById("rankingGlobal");

  if(!rankingGlobal) return;

  const ranking =
  JSON.parse(localStorage.getItem("ranking")) || [];

  rankingGlobal.innerHTML = "";

  ranking.slice(0, 5).forEach((usuario, index) => {

    let medalha = "";

    if(index === 0){
      medalha = "🥇";
    }else if(index === 1){
      medalha = "🥈";
    }else if(index === 2){
      medalha = "🥉";
    }

    rankingGlobal.innerHTML += `
      <p>
        ${medalha} ${index + 1}º -
        ${usuario.nome} :
        ${usuario.pontos}/10
      </p>
    `;

  });

});/* 👤 AVATAR AUTOMÁTICO */

document.addEventListener("DOMContentLoaded", () => {

  const avatar =
  document.getElementById("avatarLetra");

  if(!avatar) return;

  const nome =
  localStorage.getItem("nome") || "Usuário";

  avatar.innerText =
  nome.charAt(0).toUpperCase();

});/* 📄 CERTIFICADO */

document.addEventListener("DOMContentLoaded", () => {

  const botaoCertificado =
  document.getElementById("baixarCertificado");

  if(!botaoCertificado) return;

  botaoCertificado.addEventListener("click", () => {

    const nome =
    localStorage.getItem("nome") || "Aluno";

    const pontos =
    localStorage.getItem("pontuacao") || 0;

    const conteudo = `
🏅 CERTIFICADO ECOEDUCA

Certificamos que ${nome}

concluiu o Quiz Ambiental
com pontuação de ${pontos}/10.

🌱 Educação ambiental transforma o mundo!

EcoEduca - Plataforma Ambiental
`;

    const blob =
    new Blob([conteudo], {
      type:"text/plain"
    });

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "certificado-ecoeduca.txt";

    link.click();

  });

});/* 💬 CONTATO */

document.addEventListener("DOMContentLoaded", () => {

  const contatoForm =
  document.getElementById("contatoForm");

  if(!contatoForm) return;

  contatoForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const nome =
    document.getElementById("nomeContato").value;

    document.getElementById("mensagemSucesso")
    .innerText =
    `Obrigado pelo contato, ${nome}! 🌱`;

    contatoForm.reset();

  });

});/* ✨ ANIMAÇÃO AO DESCER */

document.addEventListener("DOMContentLoaded", () => {

  const elementos =
  document.querySelectorAll(
    ".card, .curiosidade-card, .problema-card, .artigo-card, .curso-card, .dashboard-card, .info-card"
  );

  elementos.forEach((el) => {
    el.classList.add("hidden-scroll");
  });

  const observer =
  new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if(entry.isIntersecting){

        entry.target.classList.add("show-scroll");

      }

    });

  }, {
    threshold:0.15
  });

  elementos.forEach((el) => {
    observer.observe(el);
  });

});/* 📊 CONTADOR ANIMADO */

document.addEventListener("DOMContentLoaded", () => {

  const contadores =
  document.querySelectorAll(".contador");

  contadores.forEach((contador) => {

    contador.innerText = "0";

    const atualizarContador = () => {

      const alvo =
      +contador.getAttribute("data-target");

      const atual =
      +contador.innerText;

      const incremento =
      alvo / 100;

      if(atual < alvo){

        contador.innerText =
        `${Math.ceil(atual + incremento)}`;

        setTimeout(atualizarContador, 25);

      }else{

        contador.innerText = alvo;

      }

    };

    atualizarContador();

  });

});