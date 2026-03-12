let maiorAltura = 0;
let menorAltura = 0;
let somaAlturaHomens = 0;
let contHomens = 0;
let contMulheres = 0;

for (let i = 1; i <= 15; i++) {
    let altura = parseFloat(prompt(`Digite a altura da pessoa ${i} (ex: 1.75):`));
    let genero = prompt(`Digite o gênero da pessoa ${i} (M para Masculino, F para Feminino):`).toUpperCase();

    if (i === 1) {
        maiorAltura = altura;
        menorAltura = altura;
    }

    if (altura > maiorAltura) {
        maiorAltura = altura;
    }
    if (altura < menorAltura) {
        menorAltura = altura;
    }

    if (genero === 'M') {
        somaAlturaHomens += altura;
        contHomens++;
    } else if (genero === 'F') {
        contMulheres++;
    }
}

let mediaHomens = contHomens > 0 ? (somaAlturaHomens / contHomens).toFixed(2) : 0;

console.log(`Maior altura: ${maiorAltura}m`);
console.log(`Menor altura: ${menorAltura}m`);
console.log(`Média de altura dos homens: ${mediaHomens}m`);
console.log(`Quantidade de mulheres: ${contMulheres}`);