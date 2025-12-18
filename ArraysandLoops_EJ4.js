alert("Ejercicio 4: Online Status");

const numFO=Number(prompt("Ingresa el número de amigos online "));
let i=0;
let friends=[];

do{
let friendname=(prompt("Ingresa el nombre de tu amigo online: "));
friends.push(friendname);
i++;
}
while(i<numFO)

//    console.log(`[${friends}]`);

if(friends.length>2){
    let x_1=friends.length-2;
    console.log(`${friends[0]},${friends[1]}, ${x_1} más ONLINE`)
}
else{
    console.log(`${friends} ONLINE`)
}
