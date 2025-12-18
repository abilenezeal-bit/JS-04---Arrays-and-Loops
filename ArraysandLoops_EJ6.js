alert("Ejercicio 6: Dominancia positiva de un Array");

const longV=Number(prompt("Ingrese el tamaño del array "));
let i=0;
let V=[];
let positivoCont=0;
let dominante=false;
const mayoria=longV/2; //Para que sea la mayoria debe ser más de la mitad de los elementos del array

do{
let elemento=(prompt(`Ingresa un elemento númerico de tu array:`));
V.push(elemento);
i++;
}
while(i<longV)
console.log(`[${V}]`);

for(let j=0;j<V.length;j++){
    
if(V[j]>0){ positivoCont++;}
}

if(positivoCont>mayoria){
    dominante=true;
}
else{
    dominante=false;
}

console.log(`En el array hay ${positivoCont} elementos positivos de ${longV} elementos totales`)
console.log(`¿El array tiene una dominancia positiva? Respuesta: ${dominante}`);
