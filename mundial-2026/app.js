$(document).ready(function () {
    //Contador de predicciones para que no hayan duplicados. Fuera del button para que el button no lo reinicie
    let prediccionesContador = 0;
    let prediccionesHistorico = new Set();

    //Set sirve como una lista que no puede tener duplicados.

    //perfil del hincha: Saludo y país en vivo
    $("#nombre").on("keyup", function () {
        var nombre = $(this).val();
        $("#MensajeSaludo").text(nombre ? "¡Hola " + nombre + "!" : "");
    });

    // Desafío 1: Crear perfil al presionar Enter en el input de nombre
    $("#nombre").on("keypress", function (e) {
        if (e.which === 13) {
            $("#CrearPerfil").click();
        }
    });

    $("#pais").on("change", function () {
        var pais = $(this).val();
        $("#mensajePais").text(pais ? "Tu equipo: " + pais : "");
    });

    //guardar Perfil
    $("#CrearPerfil").on("click", function () {
        var nombre = $("#nombre").val();
        var pais = $("#pais").val();
        if (!nombre || !pais) {
            $("#mensajeError").text("Por favor, complete todos los campos");
            return;
        }
        $("#nombrePerfil").text(nombre);
        $("#paisPerfil").text("Vamos " + pais + "!!");

        // Desafío 5: Color de fondo según selección
        let coloresEquipos = {
            "🇦🇷 Argentina": "#74acdf",
            "🇧🇷 Brasil": "#009c3b",
            "🇨🇱 Chile": "#d52b1e",
            "🇨🇴 Colombia": "#ffcd00",
            "🇺🇾 Uruguay": "#0081c6",
            "🇵🇾 Paraguay": "#d52b1e",
            "🇧🇴 Bolivia": "#007a33",
            "🇻🇪 Venezuela": "#800020",
            "🇪🇨 Ecuador": "#ffcd00",
            "🇵🇪 Perú": "#d52b1e"
        };
        let color = coloresEquipos[$("#pais").val()];
        $("#tarjetaPerfilVerdadero").css("background-color", color);

        // Desafío 2: Animaciones de aparición/desaparición (fadeIn/fadeOut)
        $("#CrearPerfilBox").fadeOut(600, function () {
            $("#Perfil").hide().removeClass("d-none").fadeIn(600);
        });
    });

    //calculadora de Puntos: Focus/Blur y Cálculo
    $("#partidosWin, #partidosEmpatados, #partidosPerdidos").on({
        focus: function () { $(this).css("border-color", "blue"); },
        blur: function () { $(this).css("border-color", ""); }
    });

    $("#CalcularPuntos").on("click", function () {
        var winStr = $("#partidosWin").val();
        var empStr = $("#partidosEmpatados").val();
        var perdStr = $("#partidosPerdidos").val();

        if (winStr === "" || empStr === "" || perdStr === "") {
            $("#mensajeErrorPuntos").text("Por favor, complete todos los campos");
            $("#TotalPuntos").text("");
            return;
        }

        var partidosWin = parseInt(winStr, 10);
        var partidosEmpatados = parseInt(empStr, 10);
        var partidosPerdidos = parseInt(perdStr, 10);

        if (partidosWin + partidosEmpatados + partidosPerdidos !== 3) {
            $("#mensajeErrorPuntos").text("⚠️ En la fase de grupos solo se juegan 3 partidos");
            $("#TotalPuntos").text("");
            return;
        }

        var totalPuntos = (partidosWin * 3) + partidosEmpatados;
        $("#mensajeErrorPuntos").text("");

        if (totalPuntos >= 7) {
            $("#TotalPuntos").text(" " + totalPuntos + " ¡Clasificado a octavos! 🎉");
        } else {
            $("#TotalPuntos").text(totalPuntos);
        }
    });

    //predictor de Partido: Preview y Lógica de Predicción
    //asi solo se muestra el mensaje cuando ambos paises estan seleccionados
    $("#paisLocal, #paisVisita").on("change", function () {
        let local = $("#paisLocal").val();
        let visita = $("#paisVisita").val();
        if (local && visita) {
            $("#versus").text("Partido: " + local + " vs " + visita);
        } else {
            $("#versus").text("");
        }
    });

    $("#btnPredecir").on("click", function () {
        let local = $("#paisLocal").val();
        let visita = $("#paisVisita").val();
        let golesLocal = $("#golesLocal").val();
        let golesVisitante = $("#golesVisita").val();

        if (local === visita) {
            $("#Resultado").addClass("alerta-error").text("❌ Un equipo no puede jugar contra sí mismo");
            return;
        }
        if (golesLocal === "" || golesVisitante === "") {
            $("#Resultado").addClass("alerta-error").text("❌ Debe ingresar los goles de ambos equipos");
            return;
        }

        // Validar predicción duplicada
        let key = local + "-" + visita + "-" + golesLocal + "-" + golesVisitante;
        if (prediccionesHistorico.has(key)) {
            $("#Resultado").addClass("alerta-error").text("❌ Esta predicción ya fue ingresada. Por favor ingresa otra.");
            return;
        }
        // Con .has() pregunto si el set tiene el valor de key. Si existe, me tiro el error y salgo del botón.

        // Si es válida, removemos la clase de error
        $("#Resultado").removeClass("alerta-error");

        //parseint para extraer el numero bien
        var numGolesLocal = parseInt(golesLocal);
        var numGolesVisitante = parseInt(golesVisitante);

        let partesVisita = visita.split(" ");
        let visitaInvertido = partesVisita[1] + " " + partesVisita[0];
        let partesLocal = local.split(" ");

        let base = local + ": " + golesLocal + " - " + golesVisitante + " :" + visitaInvertido + ". ";

        // Desafío 3: Agregar emoji de copa 🏆 al ganador
        if (numGolesLocal > numGolesVisitante) {
            $("#Resultado").text(base + "Gana: 🏆 " + partesLocal[1] + "!!!");
        } else if (numGolesLocal < numGolesVisitante) {
            $("#Resultado").text(base + "Gana: 🏆 " + partesVisita[1] + "!!!");
        } else {
            $("#Resultado").text(base + "Empate");
        }

        // Registrar predicción y actualizar contador
        prediccionesHistorico.add(key);
        prediccionesContador++;
        $("#contador").text(prediccionesContador);
    });
    //hover boton predecir
    $("#btnPredecir").hover(
        function () { $(this).css("background-color", "#1e7e34"); },
        function () { $(this).css("background-color", ""); }
    );

    //  Cambio de Tema
    $("#btnTema").on("click", function () {
        $("body").toggleClass("nocturno");
        let esNocturno = $("body").hasClass("nocturno");
        $("#btnTema").text(esNocturno ? "☀️ Modo diurno" : "🌙 Modo nocturno");
    });
});
