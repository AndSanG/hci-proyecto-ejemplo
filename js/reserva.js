/* Lógica de la reserva: historias H1 a H4 (docs/04-backlog.md).
   Usa Datos (js/datos.js) para guardar y mostrar() / irA() de js/app.js para cambiar de pantalla. */

// Franjas y cubículos, con los textos exactos del Figma (docs/03-figma.md).
const HORAS = ['09:00 a 10:00', '10:00 a 11:00', '11:00 a 12:00', '12:00 a 13:00'];
const CUBICULOS = [
  { id: 'C1', nombre: 'Cubículo 1', detalle: 'Piso 2 · hasta 4 personas', capacidad: 4 },
  { id: 'C2', nombre: 'Cubículo 2', detalle: 'Piso 2 · hasta 6 personas', capacidad: 6 },
  { id: 'C3', nombre: 'Cubículo 3', detalle: 'Piso 3 · hasta 4 personas', capacidad: 4 }
];

// Reservas de otros estudiantes: datos de ejemplo fijos (no hay servidor; ver docs/00-proyecto.md, "Fuera de alcance").
const OCUPADOS_POR_OTROS = [
  { hora: '11:00 a 12:00', cubiculo: 'C1' },
  { hora: '11:00 a 12:00', cubiculo: 'C2' },
  { hora: '11:00 a 12:00', cubiculo: 'C3' },
  { hora: '10:00 a 11:00', cubiculo: 'C3' }
];

// Lo que el usuario va eligiendo en este recorrido.
const eleccion = { hora: null, cubiculo: null };

function misReservas() {
  return Datos.leer('reservas', []);
}

// H4: un cubículo está ocupado a una hora si lo reservó otro estudiante o el mismo usuario.
function estaOcupado(hora, cubiculo) {
  const todas = OCUPADOS_POR_OTROS.concat(misReservas());
  return todas.some(function (r) { return r.hora === hora && r.cubiculo === cubiculo; });
}

// H4: una hora está ocupada si no queda ningún cubículo libre.
function horaOcupada(hora) {
  return CUBICULOS.every(function (c) { return estaOcupado(hora, c.id); });
}

function buscarCubiculo(id) {
  return CUBICULOS.find(function (c) { return c.id === id; });
}

// Crea una opción (botón) con su texto, su detalle y su estado.
function crearOpcion(texto, detalle, elegida, ocupada, alElegir) {
  const boton = document.createElement('button');
  boton.className = 'opcion';
  boton.setAttribute('aria-pressed', elegida ? 'true' : 'false');
  boton.disabled = ocupada;
  const titulo = document.createElement('span');
  titulo.className = 'opcion-titulo';
  titulo.textContent = texto;
  boton.appendChild(titulo);
  if (detalle) {
    const linea = document.createElement('span');
    linea.className = 'opcion-detalle';
    linea.textContent = detalle;
    boton.appendChild(linea);
  }
  boton.addEventListener('click', alElegir);
  return boton;
}

// H1: pantalla Elegir hora.
function pintarHoras() {
  const lista = document.getElementById('lista-horas');
  lista.innerHTML = '';
  HORAS.forEach(function (hora) {
    const ocupada = horaOcupada(hora);
    lista.appendChild(crearOpcion(hora, ocupada ? 'Ocupada' : '', eleccion.hora === hora, ocupada, function () {
      eleccion.hora = hora;
      eleccion.cubiculo = null; // al cambiar la hora, el cubículo se vuelve a elegir
      pintarHoras();
    }));
  });
  document.getElementById('hora-siguiente').disabled = !eleccion.hora;
}

// H2: pantalla Elegir cubículo.
function pintarCubiculos() {
  document.getElementById('subtitulo-cubiculo').textContent = 'Mañana, ' + eleccion.hora + ' · 4 personas';
  const lista = document.getElementById('lista-cubiculos');
  lista.innerHTML = '';
  CUBICULOS.forEach(function (c) {
    const ocupado = estaOcupado(eleccion.hora, c.id);
    const detalle = ocupado ? c.detalle + ' · Ocupado' : c.detalle;
    lista.appendChild(crearOpcion(c.nombre, detalle, eleccion.cubiculo === c.id, ocupado, function () {
      eleccion.cubiculo = c.id;
      pintarCubiculos();
    }));
  });
  document.getElementById('cubiculo-confirmar').disabled = !eleccion.cubiculo;
}

// H3: pantalla Confirmar reserva.
function pintarResumen() {
  const c = buscarCubiculo(eleccion.cubiculo);
  document.getElementById('resumen-hora').textContent = eleccion.hora;
  document.getElementById('resumen-cubiculo').textContent = c.nombre;
  document.getElementById('resumen-detalle').textContent = c.detalle;
}

// H3: pantalla Reserva confirmada, con las reservas guardadas.
function pintarConfirmada() {
  const reservas = misReservas();
  const ultima = reservas[reservas.length - 1];
  document.getElementById('ultima-reserva').textContent = ultima
    ? buscarCubiculo(ultima.cubiculo).nombre + ', mañana, ' + ultima.hora
    : '';
  const lista = document.getElementById('lista-reservas');
  lista.innerHTML = '';
  reservas.forEach(function (r) {
    const item = document.createElement('li');
    item.textContent = buscarCubiculo(r.cubiculo).nombre + ', mañana, ' + r.hora;
    lista.appendChild(item);
  });
}

// Antes de mostrar cada pantalla se pinta con los datos actuales.
// Si alguien entra directo a un paso sin haber elegido lo anterior, vuelve al primer paso.
window.addEventListener('hashchange', prepararPantalla);
document.addEventListener('DOMContentLoaded', prepararPantalla);

function prepararPantalla() {
  const pantalla = pantallaDeLaUrl();
  if ((pantalla === 'cubiculo' && !eleccion.hora) || (pantalla === 'confirmar' && !eleccion.cubiculo)) {
    irA('hora');
    return;
  }
  if (pantalla === 'hora') pintarHoras();
  if (pantalla === 'cubiculo') pintarCubiculos();
  if (pantalla === 'confirmar') pintarResumen();
  if (pantalla === 'confirmada') pintarConfirmada();
}

document.getElementById('hora-siguiente').addEventListener('click', function () { irA('cubiculo'); });
document.getElementById('cubiculo-confirmar').addEventListener('click', function () { irA('confirmar'); });
document.getElementById('confirmar-reserva').addEventListener('click', function () {
  const reservas = misReservas();
  reservas.push({ hora: eleccion.hora, cubiculo: eleccion.cubiculo });
  Datos.guardar('reservas', reservas);
  eleccion.hora = null;
  eleccion.cubiculo = null;
  irA('confirmada');
});
