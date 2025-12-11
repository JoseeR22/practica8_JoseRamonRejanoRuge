$(document).ready(function () {
    // Lista de rutas de imágenes
    const imagenes = [
        "img/BanderaEs.png",
        "img/BanderaPr.png",
        "img/BanderaNw.png",
        "img/BanderaPb.png"
    ];

    // Guardar el color actual (por defecto)
    let colorActual = "#cccccc";

    // Función para crear una tarjeta
    function crearTarjeta() {
        const imgAleatoria = imagenes[Math.floor(Math.random() * imagenes.length)];

        const tarjeta = $(`
        <div class="tarjeta" style="background-color:${colorActual}">
          <img src="${imgAleatoria}" alt="Elemento">
          <button class="btn-cambiar">Cambiar</button>
          <button class="btn-borrar">Borrar</button>
        </div>
      `);

        $("#lista-elementos").append(tarjeta);
    }

    // Crear algunos elementos iniciales
    for (let i = 0; i < 5; i++) {
        crearTarjeta();
    }

    // Aquí irán los manejadores de eventos...
    $("#btn-color").on("click", function () {
        colorActual = $("#color").val();

        // Cambiar color de todas las tarjetas
        $(".tarjeta").css("background-color", colorActual);

        // EXTRA opcional: cambiar otros tonos de la página
        $("body").css("background-color", colorActual);
    });


    $("#btn-add").on("click", function () {
        crearTarjeta();
    });

    $("#btn-reset").on("click", function () {
        $("#lista-elementos").empty();   // borrar todo
        colorActual = "#cccccc";
        $("#color").val("#cccccc");

        for (let i = 0; i < 5; i++) {
            crearTarjeta();
        }
    });
s

    // Cambiar imagen
    $("#lista-elementos").on("click", ".btn-cambiar", function () {
        const img = $(this).siblings("img");
        const nueva = imagenes[Math.floor(Math.random() * imagenes.length)];
        img.attr("src", nueva);
    });

    // Borrar tarjeta
    $("#lista-elementos").on("click", ".btn-borrar", function () {
        $(this).closest(".tarjeta").remove();
    });
});