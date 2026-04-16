function esPrimo(num) {
    if (num <= 1) return false;

    for (var i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

function mostrarSerie(event) {
    event.preventDefault();

    var inicio = parseInt(document.getElementById("inicio").value);
    var fin = parseInt(document.getElementById("fin").value);

    var primos = "";
    var contador = 0;

    for (var i = inicio; i <= fin; i++) {
        if (esPrimo(i)) {
            primos += i + " ";
            contador++;
        }
    }

    document.getElementById("serie").innerHTML = "Números primos: " + primos;
    document.getElementById("totalnumprimos").innerHTML = "Cantidad de números primos: " + contador;
}