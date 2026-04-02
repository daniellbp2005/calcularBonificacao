const nomeInput = document.getElementById("nome");
const nivelInput = document.getElementById("nivel");
const quantidadeInput = document.getElementById("qtd");
const btn = document.getElementById("btn");
var vA = 0

btn.addEventListener("click", () => {
    let nome = nomeInput.value;
    let nivel = Number(nivelInput.value)
    let qtd = Number(quantidadeInput.value)


    if (nivel === 1) {
        if (qtd >= 20000 && qtd < 50000) {
            vA = 20
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 50000 && qtd < 80000) {
            vA = 35
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 80000) {
            alert(`O vendedor ${nome}, nível ${nivel}, foi promovido ao nível II`)
        } else {
            alert(`${nome}, nível I, está em risco de demissão`)
        }
        } else if (nivel === 2) {
        if (qtd >= 90000 && qtd < 120000) {
            vA = 25
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 120000 && qtd < 200000) {
            vA = 40
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 200000) {
            alert(`O vendedor ${nome}, nível ${nivel}, foi promovido ao nível III`)
        } else {
            alert(`${nome}, nível II, está em risco de voltar ao nível I`)
        }
    } else if (nivel === 3) {
        if (qtd >= 210000 && qtd < 250000) {
            vA = 30
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 250000 && qtd < 500000) {
            vA = 45
            alert(`O vendedor ${nome}, nível ${nivel}, deverá receber uma bonificação de ${vA}%`)
        } else if (qtd >= 500000) {
            alert(`O vendedor ${nome}, nível ${nivel}, foi promovido e virou dono da empresa`)
        } else {
            alert(`${nome}, nível III, está em risco de voltar ao nível II`)
        }
    } else{
        alert(`Nível inválido`)
    }
})