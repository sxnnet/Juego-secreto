let numeroSecreto = 0
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){ //ESTA ES UNA FORMA DE DEJAR LO MÁS GENERICA POSIBLE ESTA OPCION Y PODER REUTILIZARLA
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;
/*AL FINAL EL ELEMENTO ES LA PARTE DEL HTML QUE QUIERO CAMBIAR
Y EL TEXTO LO QUE QUIERO PONER*/
}

function verificarIntento(){
     //Si hay mas de un input hay que hacer que cada uno tenga su identificador "id"
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //Parseint sirve para retornar la parte entera de un string y ahora permite usar el triple igual
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p",`acertaste el número en ${intentos} ${(intentos === 1) ? "intento" : "intentos"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor")
        } else {
            asignarTextoElemento("p", "El número secreto es mayor")
        }
        intentos++;
        limpiarCaja()
    }
        return;
}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = ""; //en vez de "getelementbyid"
}

//FUNCION PARA CREAR UN NUMERO ALEATORIO
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado)
    console.log(listaNumerosSorteados);
//Si ya sorteamos todos los numeros
if (listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento("p", "Ya se sortearon todos los números posibles");
} else {
 
//Si el numero generado esta incluido en la lista
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado
        }
    }
}
function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto")
    asignarTextoElemento("p", `indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto()
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

condicionesIniciales();
