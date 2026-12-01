const botoesCurtida = document.querySelectorAll("article button");

botoesCurtida.forEach(function (botao) {
    let curtiu = false;

    botao.addEventListener("click", function () {
        const texto = botao.querySelector("span");

        if (curtiu === false) {
            texto.textContent = Number(texto.textContent) + 1;
            curtiu = true;
        } else {
            texto.textContent = Number(texto.textContent) - 1;
            curtiu = false;
        }
    });
});

const botaoTema = document.querySelector("#botao-tema");
const temaSalvo = localStorage.getItem("tema");

function aplicarTema(tema) {
    if (tema === "escuro") {
        document.documentElement.setAttribute("data-tema", "escuro");
        botaoTema.textContent = "☀️";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
        botaoTema.title = "Modo claro";
    } else {
        document.documentElement.removeAttribute("data-tema");
        botaoTema.textContent = "🌙";
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
        botaoTema.title = "Modo escuro";
    }
}

aplicarTema(temaSalvo || "claro");

botaoTema.addEventListener("click", function () {
    const temaAtual = document.documentElement.getAttribute("data-tema") === "escuro"
        ? "escuro"
        : "claro";
    const novoTema = temaAtual === "escuro" ? "claro" : "escuro";

    aplicarTema(novoTema);
    localStorage.setItem("tema", novoTema);
});
