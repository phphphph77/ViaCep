const botaoBuscar = document.getElementById("buscar");
const botaoLimpar = document.getElementById("limpar");
const inputCep = document.getElementById("cep");
const resultado = document.getElementById("resultado");

botaoBuscar.addEventListener("click", () => {

    const cep = inputCep.value;

    if (cep === "") {
        alert("Digite um CEP!");
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(res => res.json())
        .then(dados => {

            if (dados.erro) {
                resultado.innerHTML = "CEP não encontrado!";
                return;
            }

            resultado.innerHTML = `
                <p><strong>CEP:</strong> ${dados.cep}</p>
                <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                <p><strong>Bairro:</strong> ${dados.bairro}</p>
                <p><strong>Cidade:</strong> ${dados.localidade}</p>
                <p><strong>Estado:</strong> ${dados.uf}</p>
            `;
        })
        .catch(erro => {
            resultado.innerHTML = "Erro na requisição!";
            console.log(erro);
        });
});

botaoLimpar.addEventListener("click", () => {
    inputCep.value = "";
    resultado.innerHTML = "";
});