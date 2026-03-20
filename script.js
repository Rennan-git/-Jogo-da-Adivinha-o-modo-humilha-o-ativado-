    let numeroSecreto;
    let tentativas;
    let jogoAtivo;

    function iniciarJogo() {
        numeroSecreto = Math.floor(Math.random() * 20) + 1;
        tentativas = 5;
        jogoAtivo = true;

        document.getElementById("tentativas").innerText = tentativas;
        document.getElementById("mensagem").innerText = "";
        document.getElementById("mensagem").style.color = "white";
        document.getElementById("palpite").value = "";
    }
    const somVitoria = new Audio("assets/sounds/victory.mp3");
    somVitoria.volume = 0.6; // volume de 0 a 1
    const somDerrota = new Audio("assets/sounds/lose.mp3");
    somDerrota.volume = 0.7;
    function mostrarGameOver() {

    // Criar overlay
    const tela = document.createElement("div");
    tela.className = "game-over-screen";

    const texto = document.createElement("div");
    texto.className = "game-over-text";
    texto.innerText = "BRUTAL";

    tela.appendChild(texto);
    document.body.appendChild(tela);

    // Som arcade opcional
    const somGameOver = new Audio("assets/sounds/gameover.mp3");
    somGameOver.volume = 0.6;
    somGameOver.play();

    // Remover após 3 segundos
    setTimeout(() => {
        tela.remove();
    }, 3000);
}
    function verificar() {

        if (!jogoAtivo) return;

        const palpite = Number(document.getElementById("palpite").value);
        const mensagem = document.getElementById("mensagem");

        if (isNaN(palpite) || palpite < 1 || palpite > 20) {
            mensagem.innerText = "Digite um número entre 1 e 20!";
            mensagem.style.color = "orange";
            return;
        }

        tentativas--;
        document.getElementById("tentativas").innerText = tentativas;

        if (palpite === numeroSecreto) {
            if (palpite === numeroSecreto) {

    const card = document.querySelector(".card");

    mensagem.innerText = "🥳🎉Realmente, sua ex tava errada kk!🎉🥳";
    mensagem.className = "vitoria";

    // SUPER ANIMAÇÃO
    card.classList.add("super-vitoria");

    setTimeout(() => {
        card.classList.remove("super-vitoria");
    }, 800);
    somVitoria.currentTime = 0;
    somVitoria.play();

    // LEVEL UP TEXT
    const level = document.createElement("div");
    level.innerText = "😈ELA É BURRA😈";
    level.className = "level-up";
    document.body.appendChild(level);

    setTimeout(() => {
        level.remove();
    }, 5000);

    // CONFETE
    for (let i = 0; i < 40; i++) {
        const confete = document.createElement("div");
        confete.classList.add("confete");
        confete.style.left = Math.random() * 100 + "vw";
        confete.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
        confete.style.animationDuration = (Math.random() * 1 + 1) + "s";
        document.body.appendChild(confete);

        setTimeout(() => confete.remove(), 1500);
    }

    jogoAtivo = false;
}
        }
        else if (tentativas === 0) {
            mensagem.innerText = `❌ Voce é pessimo adivinhando, suas tentativas foram embora igual sua ex! O numero era: ${numeroSecreto}`;
            mensagem.style.color = "white";
            jogoAtivo = false;
            somDerrota.currentTime = 0;
            somDerrota.play(); 
            mostrarGameOver();
        } 
        else if (palpite > numeroSecreto) {
            mensagem.innerText = "📉 Pra baixo amigão!";
            mensagem.style.color = "white";
        } 
        else {
            mensagem.innerText = "📈 Chutou baixo demais amigão!";
            mensagem.style.color = "white";
        }

        document.getElementById("palpite").value = "";
        
    }

    window.onload = iniciarJogo;
    document.getElementById("palpite").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        verificar();
    }
});