const buscar = selector => document.querySelector(selector);
const filas = buscar('#filas');
const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const importe = centavos => moneda.format(centavos / 100);
buscar('time').textContent = new Date().toLocaleDateString('es-MX', { dateStyle: 'long' });

function calcular() {
  let subtotal = 0;
  for (const fila of filas.children) {
    const [, cantidad, precio] = fila.querySelectorAll('input');
    const valido = cantidad.validity.valid && precio.validity.valid;
    const parcial = valido ? cantidad.value * Math.round(precio.value * 100) : 0;
    fila.querySelector('output').textContent = valido ? importe(parcial) : '—';
    fila.querySelector('button').disabled = filas.childElementCount === 1;
    subtotal += valido ? parcial : NaN;
  }
  const iva = buscar('#iva');
  const tasa = iva.validity.valid ? Math.round(iva.value * 100) : NaN;
  const impuesto = Math.round(subtotal * tasa / 10000);
  buscar('#subtotal').textContent = Number.isFinite(subtotal) ? importe(subtotal) : '—';
  buscar('#impuesto').textContent = Number.isFinite(impuesto) ? importe(impuesto) : '—';
  buscar('#total').textContent = Number.isFinite(impuesto) ? importe(subtotal + impuesto) : '—';
}

function agregar(nombre = '', unidades = 1, costo = '') {
  const fila = buscar('template').content.firstElementChild.cloneNode(true);
  const [concepto, cantidad, precio] = fila.querySelectorAll('input');
  concepto.value = nombre;
  cantidad.value = unidades;
  precio.value = costo;
  fila.querySelector('button').onclick = () => {
    fila.remove();
    calcular();
  };
  filas.append(fila);
  calcular();
  if (!nombre) concepto.focus();
}

agregar('Diseño de identidad', 1, 6000);
agregar('Plantillas para redes', 5, 400);
agregar('Sesión de fotografía', 1, 2000);
buscar('#agregar').onclick = () => agregar();
buscar('form').oninput = calcular;
buscar('form').onsubmit = evento => {
  evento.preventDefault();
  window.print();
};

const botonDireccion = buscar('#direccion');
const editor = buscar('#editor');
const direccion = buscar('#editor textarea');
const domicilio = buscar('#domicilio');

function mostrarDireccion() {
  const texto = direccion.value.trim();
  domicilio.textContent = texto ? 'Domicilio fiscal: ' + texto : '';
  botonDireccion.textContent = editor.hidden
    ? (texto ? 'Editar domicilio fiscal' : '＋ Agregar domicilio fiscal')
    : 'Listo';
}

direccion.oninput = mostrarDireccion;
botonDireccion.onclick = () => {
  editor.hidden = !editor.hidden;
  botonDireccion.setAttribute('aria-expanded', String(!editor.hidden));
  mostrarDireccion();
  if (!editor.hidden) direccion.focus();
};

const ahora = new Date();
const marca = [ahora.getFullYear(), ahora.getMonth() + 1, ahora.getDate(),
  ahora.getHours(), ahora.getMinutes(), ahora.getSeconds()]
  .map(valor => String(valor).padStart(2, '0')).join('');
buscar('#folio').value = 'COT-' + marca.slice(0, 8) + '-' + marca.slice(8);
