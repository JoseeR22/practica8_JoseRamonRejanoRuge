document.addEventListener("DOMContentLoaded", () => {
    const panel = document.getElementById("panel-benchmark");
    const mensaje = document.getElementById("mensaje");
    const resultado = document.getElementById("resultado");

    // Estados: inicial | esperando | rojo | final
    let estado = "inicial";
    let timeoutId = null;
    let tiempoInicio = 0;

    function pasarAEsperando() {
        estado = "esperando";
        mensaje.textContent = "Espera... la pantalla se pondrá roja";
        panel.style.backgroundColor = "#2d89ef";
        resultado.textContent = "";

        // Tiempo aleatorio entre 1 y 3 segundos
        const delay = 1000 + Math.random() * 2000;

        timeoutId = setTimeout(() => {
            estado = "rojo";
            panel.style.backgroundColor = "red";
            mensaje.textContent = "¡YA! Haz clic ahora";
            tiempoInicio = Date.now();
        }, delay);
    }

    function mostrarResultado(tiempo) {
        estado = "final";
        panel.style.backgroundColor = "#2d89ef";
        mensaje.textContent = "Haz clic para volver a intentarlo";
        resultado.textContent = `Has tardado ${tiempo} ms`;
    }

    panel.addEventListener("click", () => {
        if (estado === "inicial") {
            // Primera vez: empezar prueba
            pasarAEsperando();

        } else if (estado === "esperando") {
            // Ha hecho clic antes de que se ponga rojo
            clearTimeout(timeoutId);
            estado = "final";
            panel.style.backgroundColor = "#2d89ef";
            mensaje.textContent = "Has hecho clic antes de tiempo";
            resultado.textContent = "Vuelve a intentarlo haciendo clic de nuevo";

        } else if (estado === "rojo") {
            // Clic correcto: medimos el tiempo
            const tiempo = Date.now() - tiempoInicio;
            mostrarResultado(tiempo);

        } else if (estado === "final") {
            // Reiniciar al estado inicial
            estado = "inicial";
            panel.style.backgroundColor = "#2d89ef";
            mensaje.textContent = "Haz clic para empezar";
            resultado.textContent = "";
        }
    });
});