const vendas = [];

let totalGanhos = 0;
let totalGastos = 0;
let lucro = 0;


const menu = document.querySelector("#menu");
const links = document.querySelector(".links");

function abrirMenu() {
    links.classList.toggle("aberto");
}

menu.addEventListener("click", abrirMenu);


const ganhosTela = document.querySelector("#Ganhos");
const gastosTela = document.querySelector("#Gastos");
const saldoTela = document.querySelector("#Saldo");


function calcularTotais() {
    totalGanhos = 0;
    totalGastos = 0;

    vendas.forEach((item) => {
        totalGanhos += item.venda;
        totalGastos += item.custo;
    });

    lucro = totalGanhos - totalGastos;
}


function atualizarTela() {
    ganhosTela.textContent = `R$ ${totalGanhos.toFixed(2)}`;
    gastosTela.textContent = `R$ ${totalGastos.toFixed(2)}`;
    saldoTela.textContent = `R$ ${lucro.toFixed(2)}`;
}


const listaProdutos = document.querySelector("#listaProdutos");

function mostrarProdutos() {
    listaProdutos.innerHTML = "";

    vendas.forEach((item) => {
        const produtoHTML = document.createElement("div");

        produtoHTML.classList.add("produto");

        produtoHTML.innerHTML = `
            <h3>${item.produto}</h3>
            <p>Custo: R$ ${item.custo.toFixed(2)}</p>
            <p>Venda: R$ ${item.venda.toFixed(2)}</p>
        `;

        listaProdutos.appendChild(produtoHTML);
    });
}


const formulario = document.querySelector("#formulario");
const produtoInput = document.querySelector("#produto");
const custoInput = document.querySelector("#custo");
const vendaInput = document.querySelector("#venda");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const novoProduto = {
        produto: produtoInput.value.trim(),
        custo: Number(custoInput.value),
        venda: Number(vendaInput.value)
    };

    if (!novoProduto.produto || custoInput.value === "" || vendaInput.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    vendas.push(novoProduto);

    calcularTotais();
    atualizarTela();
    mostrarProdutos();

    formulario.reset();
});


calcularTotais();
atualizarTela();
mostrarProdutos();
