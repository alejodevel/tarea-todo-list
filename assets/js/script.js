let tareas = [
  { id: 16, descripcion: "Hacer mercado", completado: true },
  { id: 60, descripcion: "Estudiar para la prueba", completado: false },
  { id: 24, descripcion: "Sacar a pasear a Tobby", completado: false },
];

const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const tareasRealizadas = document.getElementById("tareasRealizadas");
const inputTarea = document.getElementById("nuevaTarea");
const agregarBtn = document.getElementById("agregarBtn");

function renderTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach((tarea) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
            <td>${tarea.id}</td>
            <td class="${tarea.completado ? "completada" : ""}">${
      tarea.descripcion
    }</td>
            <td><input type="checkbox" ${
              tarea.completado ? "checked" : ""
            } onclick="toggleCompletado(${tarea.id})"></td>
            <td><button class="eliminar" onclick="eliminarTarea(${
              tarea.id
            })">❌</button></td>
        `;

    listaTareas.appendChild(fila);
  });

  actualizarResumen();
}

function actualizarResumen() {
  totalTareas.textContent = tareas.length;
  tareasRealizadas.textContent = tareas.filter((t) => t.completado).length;
}

agregarBtn.addEventListener("click", () => {
  const descripcion = inputTarea.value.trim();
  if (descripcion === "") return alert("Debe escribir una tarea.");

  const nuevaTarea = {
    id: Math.floor(Math.random() * 100),
    descripcion,
    completado: false,
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  renderTareas();
});

function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  renderTareas();
}

function toggleCompletado(id) {
  const tarea = tareas.find((t) => t.id === id);
  if (tarea) tarea.completado = !tarea.completado;
  renderTareas();
}

renderTareas();
