function verificarSenha(){

    let senha = document.getElementById("senha").value;

    if(senha === "girassol"){

        document.getElementById("conteudo").innerHTML = `
            <p>
                Olá, amor. Preparei uma pequena aventura para você.
                Existem algumas pistas até chegar ao tesouro final. ❤️
            </p>

            <button onclick="pista1()">
                Começar
            </button>
        `;

    }else{

        alert("Senha incorreta");
    }
}

function pista1(){

    document.getElementById("conteudo").innerHTML = `
        <h2> Pista 1</h2>

        <p>Onde nossa história começou?</p>

        <button onclick="pista2()">Tinder </button>
        <button onclick="erro()">Marte </button>
        <button onclick="erro()">Hogwarts </button>
    `;
}

function pista2(){

    document.getElementById("conteudo").innerHTML = `
        <h2> Pista 2</h2>

        <p>O que é mais importante para construir algo especial entre duas pessoas?</p>

        <button onclick="erro()">Dinheiro </button>
        <button onclick="pista3()">Confiança </button>
        <button onclick="erro()">Mesmo signo </button>
    `;
}

function pista3(){

    document.getElementById("conteudo").innerHTML = `
        <h2> Pista 3</h2>

        <p>O que eu mais quero continuar fazendo com você?</p>

        <button onclick="pista4()">Conhecer você cada vez mais </button>
        <button onclick="erro()">Ganhar na loteria </button>
        <button onclick="erro()">Virar astronauta </button>
    `;
}

function pista4(){

    document.getElementById("conteudo").innerHTML = `
        <h2> Pista 4</h2>

        <p>O que eu sinto quando converso com você?</p>

        <button onclick="erro()">Tédio </button>
        <button onclick="pista5()">Segurança e cumplicidade </button>
        <button onclick="erro()">Medo de ETs </button>
    `;
}

function pista5(){

    document.getElementById("conteudo").innerHTML = `
        <h2> Pista 5</h2>

        <p>O que eu espero para a nossa história?</p>

        <button onclick="erro()">Que termine amanhã </button>
        <button onclick="finalTesouro()">Que continue crescendo </button>
        <button onclick="erro()">Que vire um filme de ação </button>
    `;
}

function finalTesouro(){

    document.getElementById("conteudo").innerHTML = `
        <h1> Tesouro Encontrado 🏆 </h1>

        <p style="font-size:20px; line-height:1.8;">
            Parabéns, você encontrou o tesouro!
            <br><br>

            Mas a verdade é que ele nunca esteve escondido.
            <br><br>

            Desde que você apareceu, meus dias ficaram mais leves,
            minhas risadas mais sinceras e minhas expectativas para o futuro mais bonitas.
            <br><br>

            Ainda estamos escrevendo os primeiros capítulos da nossa história,
            mas eu adoro a forma como estamos construindo tudo isso.
            <br><br>

            Obrigado por cada conversa, cada momento e por ser exatamente quem você é.❤️
            <br><br>
        </p>
    `;
}

function erro(){
    alert("Ops! Essa não é a resposta certa ");
}
