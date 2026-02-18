//Creamos la array co los campos que tienen que aparecer en el select.
const tipo_animal = ["aus","mamifers","amfibis","reptils","peixos"];

//Selecionamos el boton de listar y Eliminar
let botonListar = document.getElementById("listar");
let botoEliminar = document.getElementById("eliminar");

//Al clicar sobre el boton de listar aparecera la select con loa tipos de animales.
botonListar.addEventListener("click",listar);

//Funion que al hacer clic al boton de listar muesta una select con las opciones de la array tipo_animal.
function listar() {
    console.log("Hola");
    document.getElementById("op1").innerHTML=tipo_animal.at(0);
    document.getElementById("op2").innerHTML=tipo_animal.at(1);
    document.getElementById("op3").innerHTML=tipo_animal.at(2);
    document.getElementById("op4").innerHTML=tipo_animal.at(3);
    document.getElementById("op5").innerHTML=tipo_animal.at(4);
}

//Funcion que cada ves que seleciona una iocion del la select hace una llamada a la bbdd 
// a traves de post y guarda los datos en una Array llamada Animales
function llamadaBBDD() {
    //Selecionamos las diferentes opciones del select
    let op1 = document.getElementById("op1");
    let op2 = document.getElementById("op2");
    let op3 = document.getElementById("op3");
    let op4 = document.getElementById("op4");
    let op5 = document.getElementById("op5");
    
    //Creamos array de animales
    let Animals = [];

    //Hacemos la llamado a la BBDD
    let llamadaBbdd = 
    console.log(llamadaBbdd);

    //Añadimos los datos a la array
    Animals = llamadaBbdd;
    
}