alert("Ejercicio 5: Array de Multiplos");

const numMult=Number(prompt("Ingresa el número del que desea obtener sus multiplos "));
const longVec=Number(prompt("Ingrese el tamaño del array "));
let i=1;
let multiplos=[];

while(multiplos.length<longVec){
    let mult=numMult*i;
    multiplos.push(mult);
    i++;
}
console.log(`El array  de tamaño ${longVec} de multiplos del ${numMult} es: [${multiplos}]`);
