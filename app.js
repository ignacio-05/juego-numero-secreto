let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento( elemento , texto ) {
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;
}

function intentoUsuario() {
    let ingresoNumero = parseInt(document.getElementById('valorusuario').value);

    if (numeroSecreto === ingresoNumero) {
        asignarTextoElemento( 'p' , `Acertaste el numero en ${intentos} ${(intentos === 1) ? `intento` : `intentos`}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        //El usuario no acerto.
        if (numeroSecreto < ingresoNumero){
           asignarTextoElemento('p' , 'El numero secreto es menor');
        }else {
          asignarTextoElemento('p' , 'El numero secreto es mayor');
        }
        intentos = intentos + 1;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorusuario').value = ''; 
}

function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros 
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p' , 'Ya se sortearon todos los numeros posibles');
    }else {
        //si el numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}



function condicionesIniciales() {   
        asignarTextoElemento ('h1' , 'El famoso Juego del Numero secreto');
        asignarTextoElemento ('p' , `Introduce un numero de 1 a ${numeroMaximo}` );
        numeroSecreto = generarNumeroSecreto(); 
        intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
     limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos 
    condicionesIniciales();
    //deshabilitar el boton  
    document.querySelector('#reiniciar').setAttribute('disabled' , 'true');

}

condicionesIniciales();


