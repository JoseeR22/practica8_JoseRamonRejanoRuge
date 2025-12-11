// Determinar si un color es claro u oscuro para cambiar automáticamente el texto
function esColorOscuro(hex) {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    // Fórmula estándar de luminancia
    const luminancia = (0.299 * r + 0.587 * g + 0.114 * b);
    return luminancia < 128; // true = oscuro
}



document.addEventListener("DOMContentLoaded", () => {

    // Lista de rutas de imágenes
    const imagenes = [
        "img/BanderaEs.png",
        "img/BanderaPr.png",
        "img/BanderaNw.png",
        "img/BanderaPb.png"
    ];

    // Guardar el color actual (por defecto)
    let colorActual = "#cccccc";

    const listaElementos = document.getElementById("lista-elementos");
    const btnColor = document.getElementById("btn-color");
    const btnAdd = document.getElementById("btn-add");
    const btnReset = document.getElementById("btn-reset");
    const inputColor = document.getElementById("color");

    // Función para crear una tarjeta
    function crearTarjeta() {
        const imgAleatoria = imagenes[Math.floor(Math.random() * imagenes.length)];

        // Crear elementos manualmente
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";
        tarjeta.style.backgroundColor = colorActual;

        const img = document.createElement("img");
        img.src = imgAleatoria;
        img.alt = "Elemento";

        const btnCambiar = document.createElement("button");
        btnCambiar.className = "btn-cambiar";
        btnCambiar.textContent = "Cambiar";

        const btnBorrar = document.createElement("button");
        btnBorrar.className = "btn-borrar";
        btnBorrar.textContent = "Borrar";

        // Añadir eventos individuales (sin delegación)
        btnCambiar.addEventListener("click", () => {
            const nueva = imagenes[Math.floor(Math.random() * imagenes.length)];
            img.src = nueva;
        });

        btnBorrar.addEventListener("click", () => {
            tarjeta.remove();
        });

        // Añadir al DOM
        tarjeta.appendChild(img);
        tarjeta.appendChild(btnCambiar);
        tarjeta.appendChild(btnBorrar);

        listaElementos.appendChild(tarjeta);
    }

    // Crear algunos elementos iniciales
    for (let i = 0; i < 5; i++) {
        crearTarjeta();
    }


    // Cambiar color de todas las tarjetas
    btnColor.addEventListener("click", () => {
        colorActual = inputColor.value;

        // Cambiar fondo de las tarjetas
        document.querySelectorAll(".tarjeta").forEach(tarjeta => {
            tarjeta.style.backgroundColor = colorActual;
        });

        // Cambiar fondo general
        document.body.style.backgroundColor = colorActual;

        // Ajustar color del texto según la luminosidad del fondo
        const textoEsOscuro = esColorOscuro(colorActual);

        // Si el fondo es oscuro, texto claro (blanco)
        // Si es claro, texto oscuro (negro)
        document.body.style.color = textoEsOscuro ? "white" : "black";

        // Cambiar color de texto dentro de tarjetas
        document.querySelectorAll(".tarjeta").forEach(tarjeta => {
            tarjeta.style.color = textoEsOscuro ? "white" : "black";
        });
    });


    // Añadir tarjeta
    btnAdd.addEventListener("click", () => {
        crearTarjeta();
    });


    // Resetear lista
    btnReset.addEventListener("click", () => {
        listaElementos.innerHTML = ""; // Quitar todo

        colorActual = "#cccccc";
        inputColor.value = "#cccccc";

        for (let i = 0; i < 5; i++) {
            crearTarjeta();
        }
    });

});