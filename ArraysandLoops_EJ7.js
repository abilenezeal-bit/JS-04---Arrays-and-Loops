alert("Ejercicio 7: Promedio antípoda");

const longW=Number(prompt("Ingresa el tamaño del array"));

let i=0;
let W=[];

do{
let elementoW=Number((prompt("Ingresa un número elemento del array: ")));
W.push(elementoW);
i++;
}
while(i<longW)
console.log(`[${W}]`);




if(W.length%2!==0){
    console.log(W.length);
    //Math.floor() sirve para redondear hacia abajo
    let medio=Math.floor(W.length/2);
    console.log(W[medio]);
    // .splice(i,k) Sirve para eliminar elementos de un array
    // y la parte de parentesis indica que en la posicion i borra k elementos
    W.splice(medio,1);
}

let Wmodif=[];
let y=W.length/2;

for (let i = 0; i < y; i++) {
    let suma = W[i] + W[W.length - 1 - i];
    Wmodif.push(suma/2);
}

console.log("El resultado del Promedio Antípoda es:", Wmodif);