console.log("Ejercicio 1: Suma de series de resistencia");
console.log("Las series de resistencias son las siguientes: ");
console.log("A_1=[-1,5,6,3], A_2=[14,3.5,5.6], A_3=[8,15,100]");

const A_1=[-1,5,6,3];
const A_2=[14,3.5,6];
const A_3=[8,15,100];
const seriesResist=[A_1, A_2, A_3];
let nombresResist= ["A_1", "A_2", "A_3"];


for (let j = 0; j < seriesResist.length; j++) {
    
    let sumResistance = 0; 
    let serieActual = seriesResist[j]; 

    for (let i = 0; i < serieActual.length; i++) {
        //Funcion Valor absoluto en JS Math.abs(x)
        let entradaAct = Math.abs(serieActual[i]); 
        sumResistance = sumResistance + entradaAct;
    }  
    console.log(`La serie ${nombresResist[j]} es de ${sumResistance} ohm`);
}


