const vehicle1 = prompt("MOTORISTA 1: Qual veiculo está dirigindo hoje ?");
const vehicle2 = prompt("MOTORISTA 2: Qual veiculo está dirigindo hoje ?");

const speed1 = parseFloat(prompt("MOTORISTA 1: Qual a velocidade do seu veiculo ?"));
const speed2 = parseFloat(prompt("MOTORISTA 2: Qual a velocidade do seu veiculo ?"));

if(speed1 > speed2){
    alert(`MOTORISTA 1: Seu veiculo está à ${speed1} km/h, você está mais rápido que o MOTORISTA 2 que está à ${speed2} km/h.`);
} else if(speed2 > speed1){
    alert(`MOTORISTA 2: Seu veiculo está à ${speed2} km/h, você está mais rápido que o MOTORISTA 1 que está à ${speed1} km/h.`);
} else {
    alert(`MOTORISTA 1 e MOTORISTA 2: Vocês estão com a mesma velocidade de ${speed1} km/h.`);
}   