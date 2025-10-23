const btnCodificar = document.getElementById("btnCodificar")
const btnDecodificar = document.getElementById("btnDecodificar")
const resulCadena = document.getElementById("resulCadena")
const inputCadena = document.getElementById("cadena")


btnCodificar.addEventListener("click", () => {
    resulCadena.textContent = codificarCadena(inputCadena.value)

})
btnDecodificar.addEventListener("click", () => {
    resulCadena.textContent = DecodificarCadena(resulCadena.textContent)
})




function codificarCadena(cadena) {
    if (cadena.trim() == "") return "Escribe una cadena de texto para probar el programa"

    if (/\d/.test(cadena)) {
        throw new Error("La cadena no debe contener números");
    }
    cadena = cadena.replace(" ", "?")
    let resul = ""
    let acumulador = 1;
    for (let i = 0; i < cadena.length; i++) {
        let letraActual = cadena[i]
        let letraSig = cadena[i + 1]

        if (letraActual == letraSig) {
            acumulador++
        } else {
            resul += ((acumulador > 1) ? acumulador : "") + letraActual
            acumulador = 1
        }
    }
    return resul
}


function DecodificarCadena(cadena) {
    if (resulCadena.textContent.trim() == "") return "Necesitas comprimir primero una cadena!"

    cadena = cadena.replace("?", " ")
    let resul = ""
    for (let i = 0; i < cadena.length; i++) {
        let letraActual = cadena[i]
        if (/\d+/.test(letraActual)) {
            resul += cadena[i + 1].repeat(letraActual)
            i++
        } else {
            resul += cadena[i]
        }
    }
    return resul
}

