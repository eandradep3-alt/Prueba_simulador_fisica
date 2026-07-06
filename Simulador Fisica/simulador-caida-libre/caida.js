
let intervalo;

let tiempo = 0,
    velocidad = 0,
    alturaActual = 0;

let datosTiempo = [],
    datosAltura = [],
    datosVelocidad = [];

let chartAltura,
    chartVelocidad;

const piedra = document.getElementById("piedra");

function iniciar(){

    if(intervalo) return;

    const alturaInicial =
    parseFloat(document.getElementById("altura").value);

    const masa =
    parseFloat(document.getElementById("masa").value);

    const velocidadInicial =
    parseFloat(document.getElementById("velocidadInicial").value);

    const g =
    parseFloat(document.getElementById("gravedad").value);

    const rebote =
    parseFloat(document.getElementById("rebote").value);

    if(tiempo === 0){

        alturaActual = alturaInicial;
        velocidad = velocidadInicial;
    }

    intervalo = setInterval(()=>{

        velocidad += g * 0.1;

        alturaActual -= velocidad * 0.1;

        if(alturaActual <= 0){

            alturaActual = 0;

            velocidad *= -rebote;

            if(Math.abs(velocidad) < 1){

                velocidad = 0;

                pausar();
            }
        }

        piedra.style.top =
        (450 - alturaActual * 3) + "px";

        actualizarInfo(masa, g);

        datosTiempo.push(tiempo.toFixed(1));
        datosAltura.push(alturaActual.toFixed(2));
        datosVelocidad.push(velocidad.toFixed(2));

        graficar();

        tiempo += 0.1;

    },100);
}

function actualizarInfo(masa, g){

    document.getElementById("tiempoTexto")
    .innerText = tiempo.toFixed(2);

    document.getElementById("velocidadTexto")
    .innerText = velocidad.toFixed(2);

    document.getElementById("alturaTexto")
    .innerText = alturaActual.toFixed(2);

    document.getElementById("energiaTexto")
    .innerText = (masa * g * alturaActual).toFixed(2);

    document.getElementById("pesoTexto")
    .innerText = (masa * g).toFixed(2);
}

function pausar(){

    clearInterval(intervalo);

    intervalo = null;
}

function reiniciar(){

    pausar();

    tiempo = 0;
    velocidad = 0;
    alturaActual = 0;

    datosTiempo = [];
    datosAltura = [];
    datosVelocidad = [];

    piedra.style.top = "50px";

    if(chartAltura) chartAltura.destroy();

    if(chartVelocidad) chartVelocidad.destroy();
}

function crearGrafica(id, label, datos, color){

    return new Chart(

        document.getElementById(id),

        {
            type:"line",

            data:{
                labels:datosTiempo,

                datasets:[{
                    label,
                    data:datos,
                    borderColor:color,
                    borderWidth:3,
                    fill:false
                }]
            },

            options:{
                responsive:false,
                animation:false
            }
        }
    );
}

function graficar(){

    if(chartAltura) chartAltura.destroy();

    if(chartVelocidad) chartVelocidad.destroy();

    chartAltura =
    crearGrafica(
        "graficaAltura",
        "Altura vs Tiempo",
        datosAltura,
        "blue"
    );

    chartVelocidad =
    crearGrafica(
        "graficaVelocidad",
        "Velocidad vs Tiempo",
        datosVelocidad,
        "red"
    );
}
