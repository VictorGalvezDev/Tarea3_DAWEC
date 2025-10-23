const fechaModal = document.getElementById("fechaModal")
const btnCerrarModal = document.getElementById("btnCerrarModal")
let modal = document.getElementById("modal")
const abrirModal = document.getElementById("abrirModal")



btnCerrarModal.addEventListener("click", () => {
    modal.style.display = "none"
})
abrirModal.addEventListener("click", () => {
    const fechaActual = new Date()
    const nuevoAnio = new Date(fechaActual.getFullYear() + 1, 0, 1, 0, 0, 0, 0)
    const diasRestantesFinAnio = Math.round((nuevoAnio - fechaActual) / (24 * 60 * 60 * 1000))

    modal.style.display = "block";
    // console.log(`Hoy es ${fechaActual.getDay()}/${fechaActual.getMonth() + 1}/${fechaActual.getFullYear()} y faltan ${diasRestantesFinAnio} para el fin de año`);

    fechaModal.textContent = `Hoy es ${fechaActual.getDate()}/${fechaActual.getMonth() + 1}/${fechaActual.getFullYear()} y faltan ${diasRestantesFinAnio} días para el fin de año.`
})




