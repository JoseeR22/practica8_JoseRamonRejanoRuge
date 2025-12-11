$(document).ready(function () {
    const $panel = $("#panel-benchmark");
    const $mensaje = $("#mensaje");
    const $resultado = $("#resultado");

    let estado = "inicial";  // inicial | esperando | rojo | final
    let timeoutId = null;
    let tiempoInicio = 0;

    function pasarAEsperando() {
        estado = "esperando";
        $mensaje.text("Espera... la pantalla se pondrá roja");
        $panel.css("background-color", "#2d89ef");
        $resultado.text("");

        // tiempo aleatorio entre 1 y 3 segundos
        const delay = 1000 + Math.random() * 2000;

        timeoutId = setTimeout(() => {
            estado = "rojo";
            $panel.css("background-color", "red");
            $mensaje.text("¡YA! Haz clic ahora");
            tiempoInicio = Date.now();
        }, delay);
    }

    function mostrarResultado(tiempo) {
        estado = "final";
        $panel.css("background-color", "#2d89ef");
        $mensaje.text("Haz clic para volver a intentarlo");
        $resultado.text(`Has tardado ${tiempo} ms`);
    }

    $panel.on("click", function () {
        if (estado === "inicial") {
            pasarAEsperando();
        } else if (estado === "esperando") {
            // Ha hecho clic antes de tiempo
            clearTimeout(timeoutId);
            estado = "final";
            $panel.css("background-color", "#2d89ef");
            $mensaje.text("Has hecho clic antes de tiempo");
            $resultado.text("Vuelve a intentarlo haciendo clic de nuevo");
        } else if (estado === "rojo") {
            const tiempo = Date.now() - tiempoInicio;
            mostrarResultado(tiempo);
        } else if (estado === "final") {
            // Volver a empezar
            estado = "inicial";
            $panel.css("background-color", "#2d89ef");
            $mensaje.text("Haz clic para empezar");
            $resultado.text("");
        }
    });
});