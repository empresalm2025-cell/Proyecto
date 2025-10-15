// ===========================
//   LOGIN
// ===========================
function togglePassword() {
  const input = document.getElementById('password');
  input.type = input.type === 'password' ? 'text' : 'password';
}

function login() {
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value;
  const errorMsg = document.getElementById('error-message');

  // Demo (reemplaza por tu lógica real si querés)
  const validUser = 'admin';
  const validPass = '1234';

  if (user === validUser && pass === validPass) {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('tareas-container').style.display = 'block';
    // Setear min de fecha a hoy
    setTodayAsMinDate();
    mostrarTareas();
  } else {
    errorMsg.textContent = 'Usuario o contraseña incorrectos';
  }
}

function logout() {
  document.getElementById('tareas-container').style.display = 'none';
  document.getElementById('login-container').style.display = 'flex';
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  document.getElementById('error-message').textContent = '';
}

// ===========================
//   GESTOR DE TAREAS
// ===========================
const form = document.getElementById('formulario-tarea');
const lista = document.getElementById('lista-tareas');

// Cargar de LocalStorage
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function mostrarTareas() {
  lista.innerHTML = '';
  tareas.forEach((tarea, i) => {
    const li = document.createElement('li');
    li.className = tarea.completada ? 'completada' : '';

    const textoSeguro = escapeHTML(tarea.texto);
    const fechaLegible = formatISODate(tarea.fecha);

    li.innerHTML = `
      <span>${textoSeguro} ( ${fechaLegible})</span>
      <div class="actions">
        <button class="icon" title="Completar" onclick="completarTarea(${i})">✔️</button>
        <button class="icon" title="Editar" onclick="editarTarea(${i})">✏️</button>
        <button class="icon eliminar" title="Eliminar" onclick="eliminarTarea(${i})">🗑️</button>
      </div>
    `;
    lista.appendChild(li);
  });
}

function setTodayAsMinDate() {
  const fecha = document.getElementById('fecha');
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  fecha.min = `${yyyy}-${mm}-${dd}`;
}

// Previene XSS simple
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Muestra fecha ISO (YYYY-MM-DD) como DD/MM/YYYY
function formatISODate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

// Alta de tareas
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = document.getElementById('tarea').value.trim();
    const fecha = document.getElementById('fecha').value;

    if (!texto) return;

    // Chequear fecha válida
    if (!fecha) {
      alert('Seleccioná una fecha.');
      return;
    }

    tareas.push({ texto, fecha, completada: false });
    guardarTareas();
    mostrarTareas();
    form.reset();
    setTodayAsMinDate();
  });
}

function completarTarea(i) {
  tareas[i].completada = !tareas[i].completada;
  guardarTareas();
  mostrarTareas();
}

function eliminarTarea(i) {
  tareas.splice(i, 1);
  guardarTareas();
  mostrarTareas();
}

function editarTarea(i) {
  const nuevoTexto = prompt('Editar tarea:', tareas[i].texto);
  if (nuevoTexto === null) return; // cancelado
  const limpio = nuevoTexto.trim();
  if (!limpio) return;
  tareas[i].texto = limpio;
  guardarTareas();
  mostrarTareas();
}

// ===========================
//   ALERTA DE VENCIMIENTO
// ===========================
const tareasAlertadas = new Set();

// Verifica cada minuto si alguna tarea vence en menos de 24h
setInterval(() => {
  const hoy = new Date();
  tareas.forEach((tarea, i) => {
    const fechaTarea = new Date(tarea.fecha);
    const diferenciaDias = (fechaTarea - hoy) / (1000 * 60 * 60 * 24);
    if (diferenciaDias < 1 && !tarea.completada && !tareasAlertadas.has(i)) {
      alert(`¡La tarea "${tarea.texto}" vence pronto!`);
      tareasAlertadas.add(i);
    }
  });
}, 60000);

// Inicializar si entran por primera vez / recarga directa
document.addEventListener('DOMContentLoaded', () => {
  setTodayAsMinDate();
});
