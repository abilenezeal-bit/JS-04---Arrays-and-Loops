
alert("Ejercicio 1: Promedio de Calificaciones");

const numCalif=Number(prompt("Ingresa el número de calificaciones de las cuales deseas obtener el promedio "));
let i=0;
let calificaciones=[];

let SumaTotal=0;


do{
let calificacion=Number((prompt("Ingresa una calificación: ")));
calificaciones.push(calificacion);
i++;
}
while(i<numCalif)


for(let j=0;j<calificaciones.length;j++){
    SumaTotal+=calificaciones[j];

}
const promedio=SumaTotal/calificaciones.length; 

if(promedio>6){
    console.log(`El promedio ${promedio} es aprobatorio`)
}
else{
   console.log(`El promedio ${promedio} es reprobatorio`)
   
}

console.log("--------------------------------------");


alert("Ejercicio 2: Buscar producto en una lista");
console.log("Fruteria");

let productos=["melon","sandia","mango","uva","guayaba","platano","piña","durazno","fresa"];

let fruta=prompt("Ingresa la fruta que deseas buscar: ");

fruta=fruta.toLocaleLowerCase();

let productdisp=false;

for(let k=0;k<productos.length;k++){  
   let comp=productos[k];

if(comp===fruta){
    productdisp=true;
    break;
    }
}

if(productdisp){ console.log(`El producto ${fruta} esta disponible`);}

else{console.log(`El producto ${fruta} no esta disponible`)}

console.log("--------------------------------------");

alert("Ejercicio 3:Contar números pares e impares");

const longW=Number(prompt("Ingresa el tamaño del array"));

let j=0;
let W=[];
let contadorPares=0;
let contadorImpares=0;

do{
let elementoW=Number((prompt("Ingresa un número elemento del array: ")));
W.push(elementoW);
j++;
}
while(j<longW)

for(let l=0;l<W.length;l++){
    
if(W[l]%2===0){ contadorPares++;}

else{ contadorImpares++;}
}

console.log(`El array generado de los números que ingresaste es [${W}]`);
console.log(`El cual tiene ${contadorPares} números pares y ${contadorImpares} números impares`);