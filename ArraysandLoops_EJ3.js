alert("Ejercicio 3: Sociedad secreta");

const numMembers=Number(prompt("Ingresa el número de miembros de tu sociedad "));
let i=0;
let miembros=[];
let secretSoc="";

do{
let nombres=[(prompt("Ingresa el nombre del miembro de tu sociedad: "))];
miembros.push(nombres);
i++;
for(const nombre of nombres){
    const mayuscula=nombre[0].toLocaleUpperCase();
    secretSoc+=mayuscula
//console.log(nombres);
}
}
while(i<numMembers)
//console.log(`[${miembros}]`);
console.log(`El nombre de tu soociedad secreta es: ${secretSoc}`);
