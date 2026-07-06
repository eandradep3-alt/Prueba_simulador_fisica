function toggle(id) {

  let e = document.getElementById(id);

  if (e.style.display === "block") {

    e.style.display = "none";

  } else {

    e.style.display = "block";

  }

}

// VARIABLES GLOBALES
let x0 = 0;
let v0 = 0;
let a = 0;
let tFinal = 0;

let intervalo = null;
let tiempo = 0;
let ORIGEN = 0;
let ESCALA = 1;

let datosTiempo = [];
let datosPosicion = [];
let datosVelocidad = [];
let datosAceleracion = [];

let chartPosicion;
let chartVelocidad;
let chartAceleracion;



// INICIAR SIMULACIÓN
function iniciar() {

  // Evitar múltiples intervalos
  if (intervalo) return;

  // Obtener elementos UNA SOLA VEZ
  const escena = document.getElementById("escena");
  const carro = document.getElementById("objeto");

  // SOLO leer inputs la primera vez
  if (tiempo === 0) {

    // Calcular automáticamente el centro de la carretera
    ORIGEN = escena.clientWidth / 2 - carro.clientWidth / 2;

    // La carretera representa de -400 a 400 m
    ESCALA = escena.clientWidth / 800;

    x0 = parseFloat(document.getElementById("x0").value);
    v0 = parseFloat(document.getElementById("v0").value);
    a = parseFloat(document.getElementById("a").value);

  
    // MOSTRAR TIPO DE MOVIMIENTO
    if (a == 0) {
      document.getElementById("tipoMovimiento").innerHTML = "MRU";
    } else if (a > 0) {
      document.getElementById("tipoMovimiento").innerHTML =
      "MRUA (Acelerado)";
    } else {
      document.getElementById("tipoMovimiento").innerHTML =
      "MRUA (Desacelerado)";
    }
    tFinal = parseFloat(document.getElementById("t").value);

    // BLOQUEAR INPUTS
    document.getElementById("x0").disabled = true;
    document.getElementById("v0").disabled = true;
    document.getElementById("a").disabled = true;
    document.getElementById("t").disabled = true;

    // Reiniciar datos
    datosTiempo = [];
    datosPosicion = [];
    datosVelocidad = [];
    datosAceleracion = [];
  }

  // Crear intervalo
intervalo = setInterval(() => {

    if (tiempo > tFinal) {

        clearInterval(intervalo);
        intervalo = null;

        // Habilitar nuevamente los parámetros
        document.getElementById("x0").disabled = false;
        document.getElementById("v0").disabled = false;
        document.getElementById("a").disabled = false;
        document.getElementById("t").disabled = false;

        // Preparar una nueva simulación
        tiempo = 0;

        return;
    }

    // Posición
    let x = x0 + (v0 * tiempo) + (0.5 * a * tiempo * tiempo);

    // Velocidad
    let v = v0 + (a * tiempo);

    document.getElementById("datosMovimiento").innerHTML = `
      <p>Tiempo: ${tiempo.toFixed(1)} s</p>
      <p>Posición: ${x.toFixed(2)} m</p>
      <p>Velocidad: ${v.toFixed(2)} m/s</p>
      <p>Aceleración: ${a.toFixed(2)} m/s²</p>`;

    datosTiempo.push(tiempo.toFixed(1));
    datosPosicion.push(x.toFixed(2));
    datosVelocidad.push(v.toFixed(2));
    datosAceleracion.push(a.toFixed(2));

    // Mover carro
    let posicionPantalla = ORIGEN + (x * ESCALA);
    carro.style.left = posicionPantalla + "px";

    graficar();

    tiempo = +(tiempo + 0.1).toFixed(1);

}, 100);
}


// PAUSAR
function pausar() {

  clearInterval(intervalo);

  intervalo = null;

}


function reiniciar() {

  clearInterval(intervalo);
  intervalo = null;

  // DESBLOQUEAR INPUTS
  document.getElementById("x0").disabled = false;
  document.getElementById("v0").disabled = false;
  document.getElementById("a").disabled = false;
  document.getElementById("t").disabled = false;

  tiempo = 0;

  datosTiempo = [];
  datosPosicion = [];
  datosVelocidad = [];
  datosAceleracion = [];

  // Obtener escena y carro
  const escena = document.getElementById("escena");
  const carro = document.getElementById("objeto");

  // Recalcular origen y escala
  ORIGEN = escena.clientWidth / 2 - carro.clientWidth / 2;
  ESCALA = escena.clientWidth / 800;

  // Regresar el carro al origen
  carro.style.left = ORIGEN + "px";

  // Reiniciar panel de datos
  document.getElementById("datosMovimiento").innerHTML = `
  <p>Tiempo: 0 s</p>
  <p>Posición: 0 m</p>
  <p>Velocidad: 0 m/s</p>
  <p>Aceleración: 0 m/s²</p>
  `;

  // Borrar gráficas
 // Borrar gráficas
if (chartPosicion) {
    chartPosicion.destroy();
    chartPosicion = null;
}

if (chartVelocidad) {
    chartVelocidad.destroy();
    chartVelocidad = null;
}

if (chartAceleracion) {
    chartAceleracion.destroy();
    chartAceleracion = null;
}
}


// MOSTRAR / OCULTAR GRÁFICAS

function toggleGrafica() {

  let contenedor =
  document.getElementById("contenedorGraficas");

  if (contenedor.style.display === "flex") {

    contenedor.style.display = "none";

  } else {

    contenedor.style.display = "flex";

  }

}


// ==========================================
// CREAR GRÁFICAS
// ==========================================

function graficar() {

  // BORRAR GRÁFICAS ANTERIORES

  if (chartPosicion) {
    chartPosicion.destroy();
  }

  if (chartVelocidad) {
    chartVelocidad.destroy();
  }

  if (chartAceleracion) {
    chartAceleracion.destroy();
  }


  // ======================================
  // POSICIÓN
  // ======================================

  let ctx1 = document.getElementById("graficaPosicion").getContext("2d");

  chartPosicion = new Chart(ctx1, {

    type: "line",

    data: {

      labels: datosTiempo,

      datasets: [{

        label: "Posición vs Tiempo",

        data: datosPosicion,

        borderColor: "blue",

        borderWidth: 2,

        fill: false,

        tension: 0.2

      }]

    },

    options: {

      animation: false,

      responsive: false

    }

  });


  // ======================================
  // VELOCIDAD
  // ======================================

  let ctx2 = document.getElementById("graficaVelocidad").getContext("2d");

  chartVelocidad = new Chart(ctx2, {

    type: "line",

    data: {

      labels: datosTiempo,

      datasets: [{

        label: "Velocidad vs Tiempo",

        data: datosVelocidad,

        borderColor: "green",

        borderWidth: 2,

        fill: false,

        tension: 0.2

      }]

    },

    options: {

      animation: false,

      responsive: false

    }

  });


  // ======================================
  // ACELERACIÓN
  // ======================================

  let ctx3 = document.getElementById("graficaAceleracion").getContext("2d");

  chartAceleracion = new Chart(ctx3, {

    type: "line",

    data: {

      labels: datosTiempo,

      datasets: [{

        label: "Aceleración vs Tiempo",

        data: datosAceleracion,

        borderColor: "red",

        borderWidth: 2,

        fill: false,

        tension: 0.2

      }]

    },

    options: {

      animation: false,

      responsive: false

    }

  });

}

function actualizarValores() {

  document.getElementById("valorV0").textContent =
  document.getElementById("v0").value;

}

window.addEventListener("resize", () => {

    const escena = document.getElementById("escena");
    const carro = document.getElementById("objeto");

    ORIGEN = escena.clientWidth / 2 - carro.clientWidth / 2;
    ESCALA = escena.clientWidth / 800;

    const x = x0 + (v0 * tiempo) + (0.5 * a * tiempo * tiempo);

    carro.style.left = (ORIGEN + x * ESCALA) + "px";

});

function abrirManual() {
    document.getElementById("manual").style.display = "block";
}

function cerrarManual() {
    document.getElementById("manual").style.display = "none";
}
