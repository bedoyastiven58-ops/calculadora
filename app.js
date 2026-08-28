var pantallaOperacion = document.getElementById("operacion");
var pantallaNumero = document.getElementById("numero");

var numeroActual = "";
var numeroAnterior = "";
var operadorElegido = null;
var empezarNuevo = false;

function actualizarPantalla() {
    pantallaNumero.textContent = numeroActual === "" ? "0" : numeroActual;
}

function escribirNumero(digito) {
    if (empezarNuevo) {
        numeroActual = "";
        empezarNuevo = false;
    }

    if (numeroActual.length >= 12) return;

    if (numeroActual === "0" && digito === "0") return;

    if (numeroActual === "0") {
        numeroActual = digito;
    } else {
        numeroActual += digito;
    }

    actualizarPantalla();
}

function escribirPunto() {
    if (empezarNuevo) {
        numeroActual = "";
        empezarNuevo = false;
    }

    if (numeroActual.includes(".")) return;

    numeroActual = numeroActual === "" ? "0." : numeroActual + ".";
    actualizarPantalla();
}

function elegirOperador(operador) {
    if (numeroActual === "" && numeroAnterior === "") return;

    if (numeroActual !== "" && numeroAnterior !== "" && operadorElegido !== null) {
        calcularResultado();
    }

    if (numeroActual !== "") {
        numeroAnterior = numeroActual;
    }

    operadorElegido = operador;
    numeroActual = "";
    empezarNuevo = false;

    pantallaOperacion.textContent =
        numeroAnterior + " " + obtenerSimbolo(operador);

    resaltarOperador(operador);
    actualizarPantalla();
}

function calcularResultado() {
    if (numeroAnterior === "" || numeroActual === "" || operadorElegido === null) {
        return;
    }

    var numA = parseFloat(numeroAnterior);
    var numB = parseFloat(numeroActual);
    var resultado;

    pantallaOperacion.textContent =
        numA + " " + obtenerSimbolo(operadorElegido) + " " + numB + " =";

    switch (operadorElegido) {
        case "+":
            resultado = numA + numB;
            break;
        case "-":
            resultado = numA - numB;
            break;
        case "*":
            resultado = numA * numB;
            break;
        case "/":
            if (numB === 0) {
                mostrarError("No se puede dividir entre 0");
                return;
            }
            resultado = numA / numB;
            break;
    }

    numeroActual = parseFloat(resultado.toPrecision(10)).toString();
    numeroAnterior = "";
    operadorElegido = null;
    empezarNuevo = true;

    quitarResaltadoOperador();
    animarResultado();
    actualizarPantalla();
}

function limpiarTodo() {
    numeroActual = "";
    numeroAnterior = "";
    operadorElegido = null;
    empezarNuevo = false;

    pantallaOperacion.textContent = "0";
    quitarResaltadoOperador();
    actualizarPantalla();
}

function borrarUltimo() {
    if (empezarNuevo) return;

    numeroActual = numeroActual.slice(0, -1);
    actualizarPantalla();
}

function cambiarSigno() {
    if (numeroActual === "" || numeroActual === "0") return;

    numeroActual = numeroActual.startsWith("-")
        ? numeroActual.slice(1)
        : "-" + numeroActual;

    actualizarPantalla();
}

function calcularPorcentaje() {
    if (numeroActual === "") return;

    var numero = parseFloat(numeroActual);
    numeroActual = (numero / 100).toString();

    pantallaOperacion.textContent = numero + "%";
    actualizarPantalla();
}

function calcularRaiz() {
    if (numeroActual === "") return;

    var numero = parseFloat(numeroActual);

    if (numero < 0) {
        mostrarError("Error: raíz de un número negativo");
        return;
    }

    numeroActual = parseFloat(Math.sqrt(numero).toPrecision(10)).toString();
    pantallaOperacion.textContent = "√(" + numero + ")";

    empezarNuevo = true;
    animarResultado();
    actualizarPantalla();
}

function calcularCuadrado() {
    if (numeroActual === "") return;

    var numero = parseFloat(numeroActual);
    numeroActual = parseFloat(Math.pow(numero, 2).toPrecision(10)).toString();

    pantallaOperacion.textContent = "(" + numero + ")²";
    empezarNuevo = true;

    animarResultado();
    actualizarPantalla();
}

function calcularLogaritmo() {
    if (numeroActual === "") return;

    var numero = parseFloat(numeroActual);

    if (numero <= 0) {
        mostrarError("Error: logaritmo inválido");
        return;
    }

    numeroActual = parseFloat(Math.log2(numero).toPrecision(10)).toString();
    pantallaOperacion.textContent = "log(" + numero + ")";

    empezarNuevo = true;
    animarResultado();
    actualizarPantalla();
}

function obtenerSimbolo(operador) {
    switch (operador) {
        case "+":
            return "+";
        case "-":
            return "-";
        case "*":
            return "×";
        case "/":
            return "÷";
        default:
            return "";
    }
}

function resaltarOperador(operador) {
    quitarResaltadoOperador();

    var botones = {
        "+": "btn-sumar",
        "-": "btn-restar",
        "*": "btn-multiplicar",
        "/": "btn-dividir"
    };

    var boton = document.getElementById(botones[operador]);

    if (boton) {
        boton.classList.add("operador-seleccionado");
    }
}

function quitarResaltadoOperador() {
    var ids = ["btn-sumar", "btn-restar", "btn-multiplicar", "btn-dividir"];

    ids.forEach(function (id) {
        var boton = document.getElementById(id);

        if (boton) {
            boton.classList.remove("operador-seleccionado");
        }
    });
}

function mostrarError(mensaje) {
    pantallaOperacion.textContent = mensaje;
    numeroActual = "";
    numeroAnterior = "";
    operadorElegido = null;
    empezarNuevo = false;

    quitarResaltadoOperador();
    actualizarPantalla();
}

function animarResultado() {
    pantallaNumero.classList.remove("resultado-animado");

    void pantallaNumero.offsetWidth;

    pantallaNumero.classList.add("resultado-animado");
}
var contextoAudio = null;

function reproducirSonido(tipo) {
    contextoAudio = contextoAudio || new (window.AudioContext || window.webkitAudioContext)();

    if (contextoAudio.state === "suspended") {
        contextoAudio.resume();
    }

    var oscilador = contextoAudio.createOscillator();
    var ganancia = contextoAudio.createGain();

    var sonidos = {
        numero: 520,
        letra: 300,
        simbolo: 700,
        resultado: 950,
        accion: 380,
        error: 180
    };

    oscilador.type = tipo === "simbolo" ? "square" : "sine";
    oscilador.frequency.value = sonidos[tipo] || sonidos.accion;

    ganancia.gain.setValueAtTime(0.1, contextoAudio.currentTime);
    ganancia.gain.exponentialRampToValueAtTime(
        0.001,
        contextoAudio.currentTime + 0.14
    );

    oscilador.connect(ganancia);
    ganancia.connect(contextoAudio.destination);

    oscilador.start();
    oscilador.stop(contextoAudio.currentTime + 0.14);
}

function animarTecla(boton) {
    boton.classList.remove("tecla-presionada");
    void boton.offsetWidth;
    boton.classList.add("tecla-presionada");

    setTimeout(function () {
        boton.classList.remove("tecla-presionada");
    }, 450);
}

function obtenerTipoSonido(boton) {
    var texto = boton.textContent.trim();

    if (/^[0-9.]$/.test(texto)) {
        return "numero";
    }

    if (/^[a-záéíóúñ]+$/i.test(texto)) {
        return "letra";
    }

    if (texto === "=" || boton.id.toLowerCase().includes("igual")) {
        return "resultado";
    }

    if (/^[+\-*/×÷%^√²=]+$/.test(texto)) {
        return "simbolo";
    }

    return "accion";
}

document.addEventListener("click", function (evento) {
    var boton = evento.target.closest("button");

    if (!boton) return;

    animarTecla(boton);
    reproducirSonido(obtenerTipoSonido(boton));
}, true);