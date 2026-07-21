// =====================================
// RECUÉRDAME - SCRIPT PRINCIPAL
// =====================================

// ---------- ELEMENTOS ----------
const titulo = document.getElementById("titulo");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const guardar = document.getElementById("guardar");

const lista = document.getElementById("lista");

const totalRecordatorios = document.getElementById("totalRecordatorios");
const totalTareas = document.getElementById("totalTareas");
const totalNotas = document.getElementById("totalNotas");

// ---------- LOCAL STORAGE ----------
let recordatorios = JSON.parse(localStorage.getItem("recordatorios")) || [];
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let notas = JSON.parse(localStorage.getItem("notas")) || [];

// ---------- EVENTOS ----------
guardar.addEventListener("click", agregarRecordatorio);

// ---------- INICIO ----------
mostrarRecordatorios();
actualizarDashboard();
mostrarFecha();

// =====================================
// RECORDATORIOS
// =====================================

function agregarRecordatorio(){

    if(titulo.value.trim()===""){

        alert("Ingrese un título.");

        return;

    }

    if(fecha.value===""){

        alert("Seleccione una fecha.");

        return;

    }

    if(hora.value===""){

        alert("Seleccione una hora.");

        return;

    }

    const nuevo={

        id:Date.now(),

        titulo:titulo.value,

        fecha:fecha.value,

        hora:hora.value

    };

    recordatorios.push(nuevo);

    guardarRecordatorios();

    limpiarFormulario();

    mostrarRecordatorios();

}

function mostrarRecordatorios(){

    lista.innerHTML="";

    recordatorios.forEach(r=>{

        const div=document.createElement("div");

        div.className="recordatorio";

        div.innerHTML=`

            <h3>${r.titulo}</h3>

            <p>📅 ${r.fecha}</p>

            <p>🕒 ${r.hora}</p>

            <button onclick="eliminarRecordatorio(${r.id})">

                Eliminar

            </button>

        `;

        lista.appendChild(div);

    });

    actualizarDashboard();

}

function eliminarRecordatorio(id){

    recordatorios=recordatorios.filter(r=>r.id!==id);

    guardarRecordatorios();

    mostrarRecordatorios();

}

function guardarRecordatorios(){

    localStorage.setItem(

        "recordatorios",

        JSON.stringify(recordatorios)

    );

}

function limpiarFormulario(){

    titulo.value="";
    fecha.value="";
    hora.value="";

}

// =====================================
// DASHBOARD
// =====================================

function actualizarDashboard(){

    totalRecordatorios.textContent=recordatorios.length;
    totalTareas.textContent=tareas.length;
    totalNotas.textContent=notas.length;

}

// =====================================
// FECHA
// =====================================

function mostrarFecha(){

    const fechaActual=document.getElementById("fechaActual");

    if(!fechaActual) return;

    const hoy=new Date();

    fechaActual.innerHTML=hoy.toLocaleDateString("es-CO",{

        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"

    });

}
// =====================================
// TAREAS
// =====================================

const txtTarea = document.getElementById("txtTarea");
const guardarTarea = document.getElementById("guardarTarea");
const listaTareas = document.getElementById("listaTareas");

if (guardarTarea) {

    guardarTarea.addEventListener("click", agregarTarea);

}

mostrarTareas();

function agregarTarea() {

    if (txtTarea.value.trim() === "") {

        alert("Ingrese una tarea.");

        return;

    }

    const nuevaTarea = {

        id: Date.now(),

        nombre: txtTarea.value,

        completada: false

    };

    tareas.push(nuevaTarea);

    guardarTareas();

    txtTarea.value = "";

    mostrarTareas();

}

function mostrarTareas() {

    listaTareas.innerHTML = "";

    tareas.forEach(tarea => {

        const div = document.createElement("div");

        div.className = "recordatorio";

        div.innerHTML = `

            <h3>

                ${tarea.completada ? "✅" : "📌"} ${tarea.nombre}

            </h3>

            <button onclick="completarTarea(${tarea.id})">

                Completar

            </button>

            <button onclick="eliminarTarea(${tarea.id})">

                Eliminar

            </button>

        `;

        listaTareas.appendChild(div);

    });

    actualizarDashboard();

}

function completarTarea(id) {

    tareas = tareas.map(t => {

        if (t.id === id) {

            t.completada = !t.completada;

        }

        return t;

    });

    guardarTareas();

    mostrarTareas();

}

function eliminarTarea(id) {

    tareas = tareas.filter(t => t.id !== id);

    guardarTareas();

    mostrarTareas();

}

function guardarTareas() {

    localStorage.setItem(

        "tareas",

        JSON.stringify(tareas)

    );

}

// =====================================
// NOTAS
// =====================================

const tituloNota = document.getElementById("tituloNota");
const contenidoNota = document.getElementById("contenidoNota");
const guardarNota = document.getElementById("guardarNota");
const listaNotas = document.getElementById("listaNotas");

if (guardarNota) {

    guardarNota.addEventListener("click", agregarNota);

}

mostrarNotas();

function agregarNota() {

    if (tituloNota.value.trim() === "") {

        alert("Ingrese un título.");

        return;

    }

    if (contenidoNota.value.trim() === "") {

        alert("Escriba una nota.");

        return;

    }

    const nuevaNota = {

        id: Date.now(),

        titulo: tituloNota.value,

        contenido: contenidoNota.value,

        fecha: new Date().toLocaleString()

    };

    notas.push(nuevaNota);

    guardarNotas();

    tituloNota.value = "";
    contenidoNota.value = "";

    mostrarNotas();

}

function mostrarNotas() {

    listaNotas.innerHTML = "";

    notas.forEach(nota => {

        const div = document.createElement("div");

        div.className = "nota";

        div.innerHTML = `

            <h3>${nota.titulo}</h3>

            <p>${nota.contenido}</p>

            <small>📅 ${nota.fecha}</small>

            <br><br>

            <button onclick="eliminarNota(${nota.id})">

                Eliminar

            </button>

        `;

        listaNotas.appendChild(div);

    });

    actualizarDashboard();

}

function eliminarNota(id) {

    notas = notas.filter(n => n.id !== id);

    guardarNotas();

    mostrarNotas();

}

function guardarNotas() {

    localStorage.setItem(

        "notas",

        JSON.stringify(notas)

    );

}