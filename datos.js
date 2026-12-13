/* =========================================================
   DATOS DEL MENÚ DE DULCERÍA
   Este archivo lo usan index.html (el menú) y cartel.html (el cartel).
   Para cambiar un precio, cambia solo el número y guarda.
   Para cambiar una imagen, sube otra a la carpeta img/ con el mismo nombre.
   ========================================================= */

const CONFIG = {
  // Muestra "Ahorras $X" en los combos y la sugerencia de combo en "Mi pedido".
  mostrarAhorro: true,
  // Precio de referencia de la "Golosina" de los combos (solo para calcular el ahorro).
  precioGolosina: 50,
  // Producto individual que cuenta como "Golosina" al sugerir un combo.
  golosinaEquivale: 'choc',
  // Si es true, el costo extra de las palomitas grandes de sabor también se suma dentro de los combos.
  extraSaborEnCombos: true,
  // Complejos que aparecen en la ventana de inicio.
  // El id va al final del link del QR, ej.  .../menu-dulceria/#atlacomulco
  // "variante" decide qué combos y avisos se muestran: 'atlacomulco' o 'general'.
  cines: [
    { id: 'atlacomulco', nombre: 'Atlacomulco', variante: 'atlacomulco' },
    { id: 'atotonilco',  nombre: 'Atotonilco',  variante: 'general' },
    { id: 'ixmiquilpan', nombre: 'Ixmiquilpan', variante: 'general' },
    { id: 'ixtapaluca',  nombre: 'Ixtapaluca',  variante: 'general' },
    { id: 'matehuala',   nombre: 'Matehuala',   variante: 'general' },
  ],
  // Combos que salen de inicio en el cartel para imprimir (máximo 4, se pueden cambiar ahí mismo).
  cartel: { combos: ['individual', 'duo', 'clasico', 'nachos'] },
};

const CATEGORIAS = ['Palomitas', 'Bebidas', 'Alimentos', 'Dulces', 'Extras'];

// Opciones que se eligen al agregar refrescos, palomitas y dulces (sueltos o dentro de un combo).
// El primero de cada lista es el que sale marcado.
// "conExtra: true" = esa opción cobra el "extraSabor" del producto (hoy solo las palomitas grandes, +$25).
// "enNombre: true" = el primer sabor se muestra en el nombre del producto (ej. "Palomitas grandes de mantequilla").
// "img" = foto que sale en la ventana para elegir. Si no hay foto, sale el emoji del producto.
const SABORES = {
  palomitas: { titulo: 'Sabor', opciones: [
    { id: 'mantequilla', nombre: 'Mantequilla', img: 'img/opc-pal3-mantequilla.webp' },
    { id: 'caramelo', nombre: 'Caramelo', conExtra: true, img: 'img/opc-pal3-caramelo.webp' },
    { id: 'queso', nombre: 'Queso', conExtra: true, img: 'img/opc-pal3-queso.webp' },
    { id: 'enchiladas', nombre: 'Enchiladas', conExtra: true, img: 'img/opc-pal3-enchiladas.webp' },
  ] },
  refresco: { titulo: 'Sabor', medida: '600 ml', opciones: [
    { id: 'coca', nombre: 'Coca-Cola Original', img: 'img/opc-coca.webp' },
    { id: 'coca-zero', nombre: 'Coca-Cola Zero', img: 'img/opc-coca-zero.webp' },
    { id: 'sprite', nombre: 'Sprite', img: 'img/opc-sprite.webp' },
    { id: 'sidral', nombre: 'Sidral Mundet', img: 'img/opc-sidral.webp' },
    { id: 'fanta', nombre: 'Fanta', img: 'img/opc-fanta.webp' },
  ] },
  // "soloOpcion: true" = en el pedido se muestra solo el nombre elegido (ej. "Kinder Bueno").
  dulces: { titulo: 'Chocolate o dulce', soloOpcion: true, opciones: [
    { id: 'kinder-delice', nombre: 'Kinder Délice', img: 'img/opc-kinder-delice.webp' },
    { id: 'kinder-bueno', nombre: 'Kinder Bueno', img: 'img/opc-kinder-bueno.webp' },
    { id: 'mms-choc', nombre: 'M&M’s chocolate', img: 'img/opc-mms-choc.webp' },
    { id: 'mms-cac', nombre: 'M&M’s cacahuate', img: 'img/opc-mms-cac.webp' },
    { id: 'snickers', nombre: 'Snickers', img: 'img/opc-snickers.webp' },
    { id: 'milkyway', nombre: 'Milky Way', img: 'img/opc-milkyway.webp' },
    { id: 'kitkat', nombre: 'KitKat', img: 'img/opc-kitkat.webp' },
    { id: 'skwinkles', nombre: 'Skwinkles', img: 'img/opc-skwinkles.webp' },
  ] },
  // Extras que solo se eligen dentro de combos ("soloCombos"). "extra" = lo que suma al combo.
  // "extra: null" = precio pendiente: la opción no aparece hasta que tenga precio.
  nachos: { titulo: 'Extra', etiqueta: 'Extra', soloCombos: true, opciones: [
    { id: 'normal', nombre: 'Sin extra' },
    { id: 'extra-queso', nombre: 'Con extra de queso', extra: 25 },
  ] },
  hotdog: { titulo: 'Extra', etiqueta: 'Extra', soloCombos: true, opciones: [
    { id: 'normal', nombre: 'Sencillo' },
    { id: 'tocino-queso', nombre: 'Con tocino y queso', extra: 25 },
  ] },
};

const PRODUCTOS = {
  'pal-g':   { nombre: 'Palomitas grandes',  e: '🍿', precio: 80,  cat: 'Palomitas', img: 'img/pal-g.webp', sabores: 'palomitas', extraSabor: 25 },
  'pal-m':   { nombre: 'Palomitas medianas', e: '🍿', precio: 75,  cat: 'Palomitas', img: 'img/pal-m.webp', sabores: 'palomitas' },
  'pal-c':   { nombre: 'Palomitas chicas',   e: '🍿', precio: 60,  cat: 'Palomitas', img: 'img/pal-c.webp', sabores: 'palomitas' },
  'ref':     { nombre: 'Refresco 600 ml', corto: 'Refresco 600 ml', plural: 'Refrescos 600 ml', e: '🥤', precio: 55, cat: 'Bebidas', img: 'img/ref-sabores.webp', sabores: 'refresco' },
  'agua':    { nombre: 'Agua Ciel 1 L', corto: 'Agua Ciel', plural: 'Aguas Ciel', e: '💧', precio: 45, cat: 'Bebidas', img: 'img/agua.webp' },
  'icee':    { nombre: 'ICEE',           e: '🍧', precio: 85,  cat: 'Bebidas', img: 'img/icee.webp' },
  'icee-p':  { nombre: 'ICEE Preparado', e: '🍧', precio: 105, cat: 'Bebidas', img: 'img/icee-p.webp' },
  // "nota" = aviso que sale en la tarjeta del producto y en el pedido.
  'icee-r':  { nombre: 'ICEE Refill',    e: '🍧', precio: 60,  cat: 'Bebidas', img: 'img/icee-r.webp', nota: 'Solo aplica con Vaso promocional ICEE o vaso Cineplex' },
  'nachos':  { nombre: 'Nachos',      e: '🧀', precio: 75, cat: 'Alimentos', img: 'img/nachos.webp', sabores: 'nachos' },
  'hd':      { nombre: 'Hot Dog', plural: 'Hot Dogs', e: '🌭', precio: 65, cat: 'Alimentos', img: 'img/hd.webp', sabores: 'hotdog' },
  'hd-tq':   { nombre: 'Hot Dog T/Q', e: '🌭', precio: 90, cat: 'Alimentos', img: 'img/hd-tq.webp' },
  'papas-l': { nombre: 'Papas Locas', e: '🌶️', precio: 65, cat: 'Alimentos', img: 'img/papas-l.webp' },
  'papas':   { nombre: 'Papas 90 g',  e: '🥔', precio: 60, cat: 'Alimentos', img: 'img/papas.webp' },
  'choc':    { nombre: 'Chocolates',     e: '🍫', precio: 50, cat: 'Dulces', img: 'img/choc.webp', sabores: 'dulces' },
  'queso':   { nombre: 'Extra de queso', e: '🫕', precio: 25, cat: 'Extras', img: 'img/queso.webp' },
  // "conCombo" = precio especial si se lleva junto con un combo (uno por combo). "excepto" = combos donde no aplica.
  // "texto" sale al elegir el combo y en el pedido; "aviso" es la nota de existencias.
  'palomera-dooms': { nombre: 'Palomera Avengers Doomsday', e: '🍿', precio: 299, cat: 'Palomitas', img: 'img/palomera-dooms.webp', conCombo: { precio: 269, excepto: ['estreno', 'matinee'], texto: 'Con la compra de tu combo puedes agregar la palomera edición limitada de Avengers Doomsday a un precio especial.', aviso: 'Existencias limitadas' } },
  // Solo vienen dentro de combos (no se venden sueltos en este menú)
  'golosina': { nombre: 'Chocolate o dulce a elegir', plural: 'Chocolates o dulces a elegir', e: '🍫', soloCombo: true, sabores: 'dulces' },
  'holanda':  { nombre: 'Producto Holanda a elegir', e: '🍦', soloCombo: true },
  'boleto':   { nombre: 'Entrada', plural: 'Entradas', e: '🎟️', soloCombo: true },
  'vaso-dooms': { nombre: 'Vaso Avengers Doomsday con hielo', e: '🥤', soloCombo: true, img: 'img/vaso-dooms.webp' },
  'item5':    { nombre: 'Llavero', e: '🔑', soloCombo: true },
};

const GRUPOS = [
  ['Combos', 'Combos'],
  ['Megacombos', 'Megacombos'],
  ['Con boleto', 'Combos con boleto'],
];

const COMBOS = [
  // Combos nuevos.
  { id: 'vaso-dooms', grupo: 'Combos', nombre: 'Combo Vaso Avengers Doomsday', precio: 249, img: 'img/combo-vaso-dooms.webp', incluye: [['pal-g',1],['ref',1],['vaso-dooms',1]] },
  { id: 'dooms',      grupo: 'Combos', nombre: 'Combo Avengers Doomsday', precio: 159, img: 'img/combo-dooms2.webp', incluye: [['pal-m',1],['icee',1],['item5',1]] },
  { id: 'duna3',      grupo: 'Combos', nombre: 'Combo DUNA',       precio: 225, img: 'img/combo-duo.webp', incluye: [['pal-g',1],['ref',2],['golosina',1]] },
  { id: 'ciel',       grupo: 'Combos', nombre: 'Combo Ciel',       precio: 205, img: 'img/combo-ciel.webp',       incluye: [['pal-g',1],['agua',2],['golosina',1]] },
  { id: 'icee',       grupo: 'Combos', nombre: 'Combo ICEE',       precio: 285, img: 'img/combo-icee.webp',       incluye: [['pal-g',1],['icee',2],['golosina',1]] },
  { id: 'duo',        grupo: 'Combos', nombre: 'Combo Dúo',        precio: 225, img: 'img/combo-duo.webp',        incluye: [['pal-g',1],['ref',2],['golosina',1]] },
  { id: 'clasico',    grupo: 'Combos', nombre: 'Combo Clásico',    precio: 185, img: 'img/combo-clasico.webp',    incluye: [['pal-m',1],['ref',1],['hd',1]] },
  { id: 'individual', grupo: 'Combos', nombre: 'Combo Individual', precio: 175, img: 'img/combo-individual.webp', incluye: [['pal-m',1],['ref',1],['golosina',1]] },
  { id: 'holanda',    grupo: 'Combos', nombre: 'Combo Holanda',    precio: 150, img: 'img/combo-holanda.webp',    incluye: [['pal-m',1],['ref',1],['holanda',1]],
    soloEn: ['general'] },
  { id: 'compas',  grupo: 'Megacombos', nombre: 'Megacombo Compas', precio: 305, img: 'img/combo-compas.webp', incluye: [['pal-g',1],['ref',2],['nachos',1],['hd',1]] },
  { id: 'dogo',    grupo: 'Megacombos', nombre: 'Megacombo Dogo',   precio: 300, img: 'img/combo-dogo.webp',   incluye: [['pal-g',1],['ref',2],['hd',2]] },
  { id: 'nachos',  grupo: 'Megacombos', nombre: 'Megacombo Nachos', precio: 305, img: 'img/combo-nachos.webp', incluye: [['pal-g',1],['ref',2],['nachos',2]] },
  { id: 'mm',      grupo: 'Megacombos', nombre: 'Megacombo M&M’s',  precio: 290, img: 'img/combo-mm.webp',     incluye: [['pal-g',2],['ref',2],['golosina',1]] },
  { id: 'matinee', grupo: 'Con boleto', nombre: 'Combo Matinée', precio: 130, img: 'img/combo-matinee.webp', incluye: [['pal-m',1],['ref',1],['boleto',1]],
    // Solo se muestra sábados (6) y domingos (0) antes de la 1:00 p.m. (hora del celular de quien ve el menú).
    horario: { dias: [6, 0], hasta: '13:00' },
    nota: {
      general:     'Válido únicamente sábados y domingos en funciones antes de la 1:00 p.m.',
      atlacomulco: 'Únicamente sábados y domingos · Sala premium · Funciones antes de la 1:00 p.m.',
    } },
  { id: 'estreno', grupo: 'Con boleto', nombre: 'Combo Estreno', precio: 210, img: 'img/combo-estreno.webp', incluye: [['pal-g',1],['ref',2],['boleto',2]],
    // Solo se muestra los jueves (4).
    horario: { dias: [4] },
    nota: {
      general:     'Válido únicamente los jueves.',
      atlacomulco: 'Únicamente los jueves · Solo aplica para sala premium',
    } },
];
