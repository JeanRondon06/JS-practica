let numeroAleatorio = 0;
let intentos = 0;
let numeroMaximoCalculado = 10;
/* console.log(numeroAleatorio); */
let listaNumeroSorteados = [];
let listaLenguajes = ['Js','C','C++', 'phyton'];

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML= (texto);
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorDeUsuario').value);
    /* console.log(intentos); */
   
    if (numeroDeUsuario === numeroAleatorio){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(numeroDeUsuario > numeroAleatorio) {
            asignarTextoElemento('p', 'El numero es menor')
        } else {
            asignarTextoElemento('p', 'El numero es mayor');
    } intentos++;
      limpiarCaja();
    } 
   
    return;
}
// Esta funcion limpia la caja
function limpiarCaja(){
    document.querySelector('#valorDeUsuario').value;
    
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximoCalculado}`);
    numeroAleatorio = generaNumeroAleatorio();
    intentos = 1;
}

function reiniciarJuego(){
// limpia la caja (f5)
    limpiarCaja();
// indicar mensaje de intervalo de numeros
// generar el numero aleatorio
// deshabilitar el boton de nuevo juego
// inicializar el numero de intentos
 condicionesIniciales();
document.querySelector('#reiniciar').setAttribute('disabled','true');

}
condicionesIniciales();

function generaNumeroAleatorio (){
    
    let numeroGenerado = Math.floor((Math.random()*numeroMaximoCalculado)+ 1);
    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
    if (listaNumeroSorteados.length == numeroMaximoCalculado){
        asignarTextoElemento('p', 'ya se asignaron los numeros posibles').setAttribute('disabled','true');
    } else {
         // si el numero generado esta incluido en la lista
    if(listaNumeroSorteados.includes(numeroGenerado)){
        return generaNumeroAleatorio();
    } else {
        listaNumeroSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
    };
   
    
}

listaLenguajes.push('Java', 'Ruby', 'GoLang');
/*  console.log(listaLenguajes); 

LISTA EN ORDEN INVERSO
function showLenguaje() {
    listaLenguajes.reverse();
    return console.log(listaLenguajes);
}
showLenguaje();  */

/* let listaNumerosX =[1,10,20,3,5,8,1] ;

function promedioNumbers() {
    let promedio = listaNumerosX.reduce((a,b) => a+b)/ listaNumerosX.length; 
     console.log(promedio); 
}
promedioNumbers(); */

/* let listaNumeros2 =[1,10,20,3,5]

function promedio2 (){
    let sumaPromedio = listaNumeros2.reduce((a,b)=> a + b)/ listaNumeros2.length;
    console.log(sumaPromedio);
}
promedio2(); */

//7


/* function numberMenor(arr) {
   return Math.min(...arr);
     
}

function numberMayor(arr) {
    
  return Math.max(...arr);
}
let numeros = [1, 222,333,444];
console.log('mayor :', numberMayor(numeros));

console.log('menor :', numberMenor(numeros));



function numeroMayor(arr) {
  return Math.max(...arr);
}

function numeroMenor(arr) {
  return Math.min(...arr);
}

let numeross = [3, 10, 6, 25, 8];

console.log("Mayor:", numeroMayor(numeross)); // 25
console.log("Menor:", numeroMenor(numeross)); // 3 */

let numerosss= [5,9,2,,100]
function sumaTotal() {
    let suma = numerosss.reduce((a,b)=> a+b);
    return suma /* console.log(suma); */
}
let valorTotal = sumaTotal(numerosss);
console.log(valorTotal);









// TAREA 1 (3)
/* function imc (){
    let peso = Number(prompt('¿Cuanto pesas?'));
    let altura = Number(prompt('¿Cuanto mides de estatura?'));
    let altura2 = altura * altura;
     let imcPeso = peso / altura2;
     
    return console.log(`tu indice es ${imcPeso}`)
    
}
let preguntaUsuario1= imc(); */

// TAREA 2(3)

/* function factorialNumero (number){
     if (number === 0 || number ===1){
        return 1;
     } else {
        return number * factorialNumero(number - 1);
     } */
/* } */

/* console.log(factorialNumero(5)); */
    /* let number = 5;
    let resultado = factorialNumero(number);
    console.log(`El numero es ${number} y el factorizable es ${resultado}`)
 */

    // TASK 3 COTIZACION
/* function dolares(monedaUS) {
    let cotizacion = 4.80;
    let moneda = monedaUS * cotizacion;
    return moneda;  
}
let dinero = 400;
let resultado2 = dolares(dinero);
console.log(`tus dinero es ${dinero} y en dolares son ${resultado2}`)
 */

// TASK 4 calculo area y perimetro de un rectangulo

/* function calculoSala(ancho, altura) {
    let calculobase = ancho * altura;
    let calculoPerimetro = 2*(ancho + altura);
    console.log('Area ' +  calculobase);
    console.log('perimetro ' +  calculoPerimetro);
    
}

let ancho =  36;
let altura = 100;
calculoSala(ancho, altura); */

// TASK 5 calculo de area y perimetro de un circulo

/* function calculoRectangular(radio ) {
    let pi = 3.14;
    let base = pi *((radio)*(radio));
    let perimetro = 2 * pi * radio;
    console.log('la base es ' + base);
    console.log('El perimetro es '+ perimetro);
}
let radio = 220;
calculoRectangular(radio); */

// TASK 6, tabla de multiplicar

/* function tablaDeMultiplicar(number1) {
    /* let multiplicacion = number1 * number1;
    console.log(multiplicacion); 
    for (let i = 1; i <=10 ; i++){
        let resultado = number1 * i;
        console.log( number1 + "x " + i + "=" + resultado) 
    }
}

let number1 = 9;
tablaDeMultiplicar(number1)
*/
/* function tablaDeDividir (number2){
    for (let i = 1; i <= 15; i++){
        let resultado = number2 / i;
        console.log (number2 + "/" + i + "=" + resultado); 
    }
}

let number2 = 9;
tablaDeDividir(number2); */



/* TAREA 1
    function holaMundo(){
    console.log('Hola mundo');
};

holaMundo(); */

/* TAREA 2 */
/*     function nombreUsuario(nombre){
    console.log(`Hola ${nombre}, lamentablemente eres un serrano`);
    return;
}
nombreUsuario('jacinto'); */

// TAREA 3

/* function calculoDoble(numero){
    return numero * 2;
}
 let resultadoDoble = calculoDoble(5);
 console.log(resultadoDoble); */

// TASK 4 promeido

/* function tresNumeros(number,number2,number3){
    return (number + number2 + number3) / 3;
}
let resultadoTres = Math.floor(tresNumeros(54,10,33));
console.log(resultadoTres); */

// TASK 5  numero mayor imprimelo

/* function dosNumeros(number1,number2){
    return number1 > number2 ? number1 : number2
} 
let numeroMayor = dosNumeros(1000, 100);
console.log(numeroMayor) */

// TASK 6
/* function numeroExpo(number) {
    return number * number;
}
let numeroResultado = numeroExpo(5);
console.log(numeroResultado); */








