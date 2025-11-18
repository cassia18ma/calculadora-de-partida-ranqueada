function calcularVitoria(qntVitoria, qntDerrota) {
    let saldoRanqueada = qntVitoria - qntDerrota;
    return saldoRanqueada;
}

function verificarRanque(saldoVitoria) {
    if (saldoVitoria < 10) {
        return "Ferro";
    } else if (saldoVitoria <= 20) {
        return "Bronze";
    } else if (saldoVitoria <= 50) {
        return "Prata";
    } else if (saldoVitoria <= 80) {
        return "Ouro";
    } else if (saldoVitoria <= 90) {
        return "Diamante";
    } else if (saldoVitoria <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

let saldoVitoria = calcularVitoria(60, 10);
let nivel = verificarRanque(saldoVitoria);

console.log(`O Heroi tem o saldo de ${saldoVitoria} e está no nível de ${nivel}`);
