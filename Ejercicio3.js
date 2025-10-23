const numeroIncrementado = document.getElementById("numeroIncrementado")
const btnIncrementar = document.getElementById("btnIncrementar")

let num = localStorage.getItem("incrementado") || 0

numeroIncrementado.textContent = num

btnIncrementar.addEventListener("click", () => {
    if (num < Number.MAX_SAFE_INTEGER) {
        num++
        numeroIncrementado.textContent = num
        localStorage.setItem("incrementado", num);
    } else {
        window.alert("Ya no se pueden realizar más clicks")
    }
})

// 9007199254740991
