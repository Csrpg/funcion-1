// function sumar() {
//     console.log(2+2)
// }
// sumar();




// function restar() {
//     console.log(2-2)
// }
// restar();





// function multiplicar() {
//     console.log(2*2)
// }
// multiplicar();





// function dividir() {
//     console.log(2/2)
// }
// dividir();


////////////////////////////////////////////////////////////////////////////

// let numeroA = 5;
// let numeroB = 2;


// sumar(numeroA, numeroB);
// restar(numeroA, numeroB);
// multiplicar(numeroA, numeroB);
// dividir(numeroA, numeroB);


// function sumar(numbA, numbB) {
//     console.log(numbA+numbB)
// }





// function restar(numbA, numbB) {
//     console.log(numbA-numbB)
// }





// function multiplicar(numbA, numbB) {
//     console.log(numbA*numbB)
// }






// function dividir(numbA, numbB) {
//     console.log(numbA/numbB)
// }






// function crear (nombre){

// console.log(nombre)
// }

// let pepito = "cesario"
// crear(numeroA)


/////////////////////////////////////////////////////////////////////////

// let numeroA = 5;
// let numeroB = 2;


// // sumar(numeroA, numeroB);
// // restar(numeroA, numeroB);
// // multiplicar(numeroA, numeroB);
// // dividir(numeroA, numeroB);


// function sumar1(numeroA, numeroB) {
//     return numeroA + numeroB 
// }





// function restar(numbA, numbB) {
//     console.log(numbA-numbB)
// }





// function multiplicar(numbA, numbB) {
//     console.log(numbA*numbB)
// }






// function dividir(numbA, numbB) {
//     console.log(numbA/numbB)
// }



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



function enviar(e) {
    e.preventDefault();

    const numA=parseInt(e.target.numA.value) 
    const numB=parseInt(e.target.numB.value)
    console.log(numA + numB)
}




function enviar2(e) {
    e.preventDefault();

    const numC=parseInt(e.target.numC.value) 
    const numD=parseInt(e.target.numD.value)
    console.log(numC - numD)
}




function enviar3(e) {
    e.preventDefault();

    const numE=parseInt(e.target.numE.value) 
    const numF=parseInt(e.target.numF.value)
    console.log(numE * numF)
}



function enviar4(e) {
    e.preventDefault();

    const numG=parseInt(e.target.numG.value) 
    const numH=parseInt(e.target.numH.value)
    console.log(numG / numH)
}
