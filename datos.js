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

const PRODUCTOS = {
  'pal-g':   { nombre: 'Palomitas grandes',  e: '🍿', precio: 80,  cat: 'Palomitas', img: 'img/pal-g.webp' },
  'pal-m':   { nombre: 'Palomitas medianas', e: '🍿', precio: 75,  cat: 'Palomitas', img: 'img/pal-m.webp' },
  'pal-c':   { nombre: 'Palomitas chicas',   e: '🍿', precio: 60,  cat: 'Palomitas', img: 'img/pal-c.webp' },
  'ref':     { nombre: 'Refresco 600 ml', corto: 'Refresco', plural: 'Refrescos', e: '🥤', precio: 55, cat: 'Bebidas', img: 'img/ref.webp' },
  'agua':    { nombre: 'Agua Ciel 1 L', corto: 'Agua Ciel', plural: 'Aguas Ciel', e: '💧', precio: 45, cat: 'Bebidas', img: 'img/agua.webp' },
  'icee':    { nombre: 'ICEE',           e: '🍧', precio: 85,  cat: 'Bebidas', img: 'img/icee.webp' },
  'icee-p':  { nombre: 'ICEE Preparado', e: '🍧', precio: 105, cat: 'Bebidas', img: 'img/icee-p.webp' },
  'icee-r':  { nombre: 'ICEE Refill',    e: '🍧', precio: 60,  cat: 'Bebidas', img: 'img/icee-r.webp' },
  'nachos':  { nombre: 'Nachos',      e: '🧀', precio: 75, cat: 'Alimentos', img: 'img/nachos.webp' },
  'hd':      { nombre: 'Hot Dog', plural: 'Hot Dogs', e: '🌭', precio: 65, cat: 'Alimentos', img: 'img/hd.webp' },
  'hd-tq':   { nombre: 'Hot Dog T/Q', e: '🌭', precio: 90, cat: 'Alimentos', img: 'img/hd-tq.webp' },
  'papas-l': { nombre: 'Papas Locas', e: '🌶️', precio: 65, cat: 'Alimentos', img: 'img/papas-l.webp' },
  'papas':   { nombre: 'Papas 90 g',  e: '🥔', precio: 60, cat: 'Alimentos', img: 'img/papas.webp' },
  'choc':    { nombre: 'Chocolates',     e: '🍫', precio: 50, cat: 'Dulces', img: 'img/choc.webp' },
  'queso':   { nombre: 'Extra de queso', e: '🫕', precio: 25, cat: 'Extras', img: 'img/queso.webp' },
  // Solo vienen dentro de combos (no se venden sueltos en este menú)
  'golosina': { nombre: 'Golosina', plural: 'Golosinas', e: '🍬', soloCombo: true },
  'holanda':  { nombre: 'Holanda', e: '🍦', soloCombo: true },
  'boleto':   { nombre: 'Boleto de cine', plural: 'Boletos de cine', e: '🎟️', soloCombo: true },
};

const GRUPOS = [
  ['Combos', 'Combos'],
  ['Megacombos', 'Megacombos'],
  ['Con boleto', 'Combos con boleto'],
];

const COMBOS = [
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
    nota: {
      general:     'Válido únicamente sábados y domingos en funciones antes de la 1:00 p.m.',
      atlacomulco: 'Únicamente sábados y domingos · Sala premium · Funciones antes de la 1:00 p.m.',
    } },
  { id: 'estreno', grupo: 'Con boleto', nombre: 'Combo Estreno', precio: 210, img: 'img/combo-estreno.webp', incluye: [['pal-g',1],['ref',2],['boleto',2]],
    nota: {
      general:     'Válido únicamente los jueves.',
      atlacomulco: 'Únicamente los jueves · Solo aplica para sala premium',
    } },
];
