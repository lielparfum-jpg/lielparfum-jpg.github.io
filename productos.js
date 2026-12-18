/* =====================================================================
   CONFIGURACIÓN DE TU TIENDA
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar.
   - Cambia los textos entre comillas "así".
   - No borres las comas al final de cada línea.
   - Para agregar un perfume, copia un bloque { ... }, pégalo debajo
     del último y cambia sus datos.
   ===================================================================== */

const TIENDA = {
  nombre: "Liel Parfum",
  eslogan: "La Perfumería de los Artistas",

  // Tu número de WhatsApp con código de país, solo números, sin + ni espacios.
  // Perú: 51 + tu celular de 9 dígitos  →  ejemplo: "51987654321"
  whatsapp: "51991209740",

  moneda: "S/ ",   // símbolo que se muestra antes del precio
  decimales: 0,    // 0 = S/ 135   ·   2 = S/ 135.00

  // Opcional: ruta a tu logo, por ejemplo "img/logo.png". Vacío = se muestra el nombre.
  logo: "",

  // Franja superior: estas frases pasan en movimiento de izquierda a derecha.
  // Agrega o quita frases entre comillas (cada una termina en coma).
  aviso: [
    "Pago contraentrega",
    "Envío gratis a las 10 primeras compras",
    "Envíos a todo el país",
    "Haz tu pedido por WhatsApp",
  ],

  // Sello redondo que aparece sobre las fotos de la portada.
  // Para quitarlo cuando termine la promoción, escribe:  sello: null,
  sello: {
    titulo: "Envío gratis",
    texto: "a las 10 primeras compras",
  },

  // Opciones de envío que el cliente elige en el carrito (llegan en el mensaje de WhatsApp).
  envios: ["Contraentrega", "Motorizado", "Shalom"],

  // Redes sociales (deja "" las que no uses)
  instagram: "",   // ej: "https://instagram.com/tutienda"
  tiktok: "",      // ej: "https://tiktok.com/@tutienda"
  facebook: "",    // ej: "https://facebook.com/tutienda"

  // Texto que explica qué es un decant (aparece en el apartado DECANTS)
  textoDecants: "Un decant es una porción de un perfume original, pasada de su frasco a un atomizador pequeño. Es la forma ideal de probar una fragancia antes de comprar el frasco completo, o de llevarla contigo a todas partes.",
};

/* =====================================================================
   TUS PERFUMES
   ---------------------------------------------------------------------
   genero:          "Mujer", "Hombre" o "Unisex"
   presentaciones:  cada tamaño con su precio. Puede ser uno solo o varios.
                    { ml: 100, precio: 135 }
                    También puedes poner texto: { ml: "Estuche regalo", precio: 200 }
   imagen:          ruta a la foto, por ejemplo "img/asad.jpg".
                    Si la dejas vacía "" se dibuja un frasco del color indicado.
   etiqueta:        opcional: "Nuevo", "Más vendido", "Oferta"... o ""
   stock:           cuántas unidades te quedan. Con 3 o menos aparece
                    "Quedan 2" / "Última unidad" y no deja pedir más de eso.
                    Con 0 aparece como agotado. Déjalo "" si no quieres controlarlo.
   agotado:         true = aparece como agotado y no se puede pedir.
   ===================================================================== */

const PRODUCTOS = [
  {
    nombre: "9PM",
    marca: "Afnan",
    genero: "Hombre",
    familia: "Ámbar vainilla",
    descripcion: "Dulce, especiado y seductor, pensado para la noche. Abre con manzana y canela y termina en un fondo cálido de vainilla y ámbar.",
    notas: { salida: "Manzana, canela, lavanda, bergamota", corazon: "Azahar, lirio de los valles", fondo: "Vainilla, haba tonka, ámbar, pachulí" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/9pm.jpg",
    color: "#2b2b2b",
    etiqueta: "",
    stock: 2,
    agotado: false,
  },
  {
    nombre: "Khamrah Qahwa",
    marca: "Lattafa",
    genero: "Unisex",
    familia: "Gourmand especiado",
    descripcion: "Café, especias y dulzura. Una fragancia cálida y envolvente, ideal para el invierno y las noches especiales.",
    notas: { salida: "Canela, cardamomo, jengibre", corazon: "Praliné, frutas confitadas, flores blancas", fondo: "Café, vainilla, haba tonka, benjuí, almizcle" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/khamrah-qahwa.jpg",
    color: "#6b4a2b",
    etiqueta: "",
    stock: 0,
    agotado: false,
  },
  {
    nombre: "Odyssey Mandarin Sky Elixir",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Ámbar amaderado",
    descripcion: "La edición Elixir de Mandarin Sky, en su frasco naranja. Mandarina y caramelo sobre un fondo amaderado: llamativo y moderno.",
    notas: { salida: "Salvia, mandarina, naranja, azafrán", corazon: "Caramelo, haba tonka, tagete", fondo: "Vetiver, cedro, ambroxan" },
    presentaciones: [
      { ml: 100, precio: 155 },
    ],
    imagen: "img/mandarin-sky-elixir.jpg",
    color: "#e8901a",
    etiqueta: "",
    stock: "",
    agotado: true,
  },
  {
    nombre: "Odyssey Mandarin Sky",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Ámbar amaderado",
    descripcion: "Cítrico y dulce a la vez: mandarina jugosa con caramelo y un fondo de maderas. Versátil, para el día y la noche.",
    notas: { salida: "Salvia, mandarina, naranja, azafrán", corazon: "Caramelo, haba tonka, tagete", fondo: "Vetiver, cedro, ambroxan" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/mandarin-sky.jpg",
    color: "#2fa8d6",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Asad",
    marca: "Lattafa",
    genero: "Hombre",
    familia: "Ámbar especiado",
    descripcion: "La versión clásica, de frasco negro. Intenso y especiado: pimienta negra, tabaco y café sobre un fondo de vainilla y ámbar.",
    notas: { salida: "Pimienta negra, piña, tabaco", corazon: "Café, pachulí, iris", fondo: "Vainilla, ámbar, maderas secas, benjuí, ládano" },
    presentaciones: [
      { ml: 100, precio: 130 },
    ],
    imagen: "img/asad.jpg",
    color: "#1a1a1a",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Sceptre Malachite",
    marca: "Maison Alhambra",
    genero: "Unisex",
    familia: "Oriental amaderado",
    descripcion: "Verde y dorado, como la piedra que le da nombre. Cítricos y grosella negra, corazón de lavanda y pimienta rosa, y un fondo elegante de maderas y ámbar.",
    notas: { salida: "Mandarina verde, bergamota, grosella negra", corazon: "Lavanda, jazmín, pimienta rosa, especias", fondo: "Ámbar, almizcle, vetiver, maderas" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/sceptre-malachite.jpg",
    color: "#1f4a3c",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
];

/* =====================================================================
   ARTISTAS QUE COLABORAN CON LIEL PARFUM
   ---------------------------------------------------------------------
   Aparecen como fotos tipo polaroid en la portada y en el apartado DECANTS.
   nombre:   nombre del artista (o un título, como "Colaboraciones")
   usuario:  texto pequeño debajo del nombre (su @ de redes, por ejemplo)
   foto:     ruta a la foto vertical, por ejemplo "img/artistas/dekan.jpg"
   completa: ruta a la foto sin recortar, que se abre al tocarla (si no la pones, se abre "foto")
   video:    opcional: clip corto .mp4 sin sonido que se mueve como un GIF encima de la foto
   videoCompleto: opcional: el clip sin recortar, para cuando se abre la foto
   sonido:   true = el videoCompleto tiene audio: suena al abrir la foto y sale el botón para silenciarlo
   verificado: true = muestra el check azul de cuenta verificada junto al @
   Para agregar otro artista, copia un bloque { ... } y cambia sus datos.
   ===================================================================== */

const ARTISTAS = [
  { nombre: "Jhon LMS", usuario: "@jhonlmss", verificado: true, foto: "img/artistas/jhon-lms.jpg", completa: "img/artistas/completas/jhon-lms.jpg", video: "img/artistas/jhon-lms.mp4", videoCompleto: "img/artistas/completas/jhon-lms.mp4", sonido: true },
  { nombre: "Dekan", usuario: "@dekan.official_", verificado: true, foto: "img/artistas/dekan.jpg", completa: "img/artistas/completas/dekan.jpg" },
  { nombre: "Biem & Xvnder", usuario: "@_.biem · @xvnder12", verificado: true, foto: "img/artistas/biem-xvnder.jpg", completa: "img/artistas/completas/biem-xvnder.jpg" },
];

/* =====================================================================
   PRECIOS DE LOS DECANTS
   ---------------------------------------------------------------------
   Estos precios se usan para TODOS los decants. Si cambias un precio
   aquí, cambia en todos a la vez.
   ===================================================================== */

const PRECIOS_DECANTS = [
  { ml: 3, precio: 13 },
  { ml: 5, precio: 18 },
  { ml: 10, precio: 30 },
];

/* =====================================================================
   TUS DECANTS
   ---------------------------------------------------------------------
   Hay dos formas de agregar un decant:

   1) De un perfume que YA está en tu lista de perfumes de arriba:
      solo escribe su nombre. La marca, las notas y la foto se copian solas.

        { perfume: "Asad" },

   2) De un perfume que NO está en tu lista de arriba:
      escribe todos sus datos, igual que en la lista de perfumes
      (sin presentaciones: usan los PRECIOS_DECANTS de arriba).

   Si un decant tiene un precio distinto, ponle sus propias presentaciones:
        { perfume: "Asad", presentaciones: [ { ml: 5, precio: 20 } ] },

   También puedes usar etiqueta ("Nuevo", "Oferta"...) y agotado: true.
   ===================================================================== */

const DECANTS = [
  {
    nombre: "Aruba Gold",
    marca: "Emper",
    genero: "Unisex",
    familia: "Frutal especiado",
    descripcion: "Cítricos, frutas jugosas y especias sobre un fondo cálido de vainilla y ámbar. Luminoso y alegre.",
    notas: { salida: "Limón, naranja, bergamota, manzana verde, pera, frutas tropicales", corazon: "Jazmín, rosa, canela, cardamomo", fondo: "Almizcle, ámbar, vainilla, sándalo, cedro, pachulí, cuero" },
    imagen: "img/aruba-gold.jpg",
    color: "#e0a526",
  },
  {
    nombre: "Vulcan Feu",
    marca: "French Avenue",
    genero: "Unisex",
    familia: "Oriental amaderado",
    descripcion: "Mango jugoso y jengibre que se funden con praliné y maderas. Intenso, frutal y muy llamativo.",
    notas: { salida: "Jengibre, mango, limón, ruibarbo", corazon: "Jazmín, violeta, praliné, pimienta rosa", fondo: "Cedro, ámbar gris, haba tonka, musgo" },
    imagen: "img/vulcan-feu.jpg",
    color: "#3fb5b5",
  },
  {
    nombre: "Liquid Brun",
    marca: "French Avenue",
    genero: "Hombre",
    familia: "Ámbar vainilla",
    descripcion: "Vainilla con canela y un toque cítrico: dulce y especiado en su punto justo. Cálido y elegante.",
    notas: { salida: "Canela, azahar, cardamomo, bergamota", corazon: "Vainilla bourbon, elemí", fondo: "Praliné, ambroxan, almizcle, guayaco" },
    imagen: "img/liquid-brun.jpg",
    color: "#7a3b22",
  },
  {
    nombre: "Jean Lowe Vibe",
    marca: "Maison Alhambra",
    genero: "Unisex",
    familia: "Aromático frutal",
    descripcion: "Fresco y frutal: cítricos y menta con un fondo suave de higo y dátiles. Ideal para el día y el calor.",
    notas: { salida: "Cidra, naranja, menta, limón, grosella negra, cilantro", corazon: "Albaricoque, albahaca, semilla de zanahoria, rosa", fondo: "Higo, dátiles, ambreta" },
    imagen: "img/jean-lowe-vibe.jpg",
    color: "#4fbf8a",
  },
  { perfume: "Asad" },
  {
    nombre: "The Kingdom",
    marca: "Lattafa",
    genero: "Hombre",
    familia: "Ámbar aromático",
    descripcion: "Lavanda y menta frescas sobre un corazón de tabaco y vainilla. Elegante y versátil.",
    notas: { salida: "Lavanda, menta, salvia", corazon: "Vainilla, tabaco, azahar", fondo: "Haba tonka, benjuí, ládano" },
    imagen: "img/the-kingdom.jpg",
    color: "#c9a46a",
  },
  {
    nombre: "9AM Dive",
    marca: "Afnan",
    genero: "Unisex",
    familia: "Aromático acuático",
    descripcion: "Fresco y vibrante, como un chapuzón por la mañana: limón, menta y grosella negra sobre maderas limpias.",
    notas: { salida: "Limón, pimienta rosa, menta, grosella negra", corazon: "Manzana, incienso, cedro", fondo: "Pachulí, jazmín, jengibre, sándalo" },
    imagen: "img/9am-dive.jpg",
    color: "#2f4f8f",
  },
  {
    nombre: "Hawas Kobra",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Oriental amaderado",
    descripcion: "Jengibre y cítricos con canela y té verde, sobre un fondo de ámbar y maderas. Fresco y especiado a la vez.",
    notas: { salida: "Jengibre, bergamota, mandarina", corazon: "Canela, neroli, té verde", fondo: "Ámbar, almizcle, maderas" },
    imagen: "img/hawas-kobra.jpg",
    color: "#2b2326",
  },
  {
    nombre: "Hawas Ice",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Aromático acuático",
    descripcion: "La versión más fresca de Hawas: manzana, cítricos y anís estrellado. Ideal para el calor y el día a día.",
    notas: { salida: "Manzana, bergamota, limón, anís estrellado", corazon: "Ciruela, azahar, cardamomo", fondo: "Musgo, almizcle, madera flotante, ámbar" },
    imagen: "img/hawas-ice.jpg",
    color: "#3b3f78",
  },
  {
    nombre: "Hawas for Him",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Acuático amaderado",
    descripcion: "El Hawas original: manzana y canela con notas acuáticas y un fondo de ámbar gris. Fresco, dulce y muy versátil.",
    notas: { salida: "Bergamota, manzana, canela, limón", corazon: "Notas acuáticas, ciruela, azahar, cardamomo", fondo: "Ámbar gris, almizcle, madera flotante, pachulí" },
    imagen: "img/hawas-for-him.jpg",
    color: "#9b7fd1",
  },
  { perfume: "Odyssey Mandarin Sky" },
  {
    nombre: "Odyssey Go Mango",
    marca: "Armaf",
    genero: "Unisex",
    familia: "Gourmand tropical",
    descripcion: "Mango jugoso con vainilla y un toque de pimienta rosa. Dulce, tropical y divertido.",
    notas: { salida: "Limón, pimienta rosa, jengibre, flores blancas", corazon: "Mango, haba tonka, maderas secas", fondo: "Vainilla, ámbar, guayaco, almizcle, notas de nuez" },
    imagen: "img/odyssey-go-mango.jpg",
    color: "#f2b21b",
  },
  {
    nombre: "Odyssey Aqua",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Aromático fresco",
    descripcion: "Limpio y energizante: pomelo, menta y lavanda sobre un fondo de ciprés. Perfecto para el día.",
    notas: { salida: "Pomelo, naranja, artemisa", corazon: "Lavanda, menta", fondo: "Ciprés, pachulí, ambroxan" },
    imagen: "img/odyssey-aqua.jpg",
    color: "#1f9a5a",
  },
  { perfume: "Khamrah Qahwa" },
];

/* =====================================================================
   PROMOCIONES (packs de decants)
   ---------------------------------------------------------------------
   incluye:         los nombres de los decants del pack, tal como están
                    escritos en la lista de DECANTS de arriba.
   presentaciones:  el tamaño de CADA decant del pack y el precio del pack.
                    { ml: 3, precio: 40 }  =  4 decants de 3 ml por S/ 40
   imagen:          opcional: foto o flyer propio de la promoción, por ejemplo
                    "img/promo-clean-vibes.jpg". Vacío = se arma un collage con
                    las fotos de los decants que incluye.
   Las promociones aparecen en la pestaña Promociones y van girando en la
   portada, una tras otra.
   Para quitar una promoción, borra su bloque { ... }.
   ===================================================================== */

const PROMOCIONES = [
  {
    nombre: "Clean Vibes",
    descripcion: "Cuatro fragancias frescas y limpias para el día a día, en un solo pack.",
    incluye: ["9AM Dive", "Hawas Kobra", "Odyssey Aqua", "Jean Lowe Vibe"],
    presentaciones: [
      { ml: 3, precio: 40 },
      { ml: 5, precio: 60 },
      { ml: 10, precio: 100 },
    ],
    imagen: "",
    etiqueta: "Pack x4",
    agotado: false,
  },
];

/* =====================================================================
   ARMA TU COMBO
   ---------------------------------------------------------------------
   El cliente elige un combo y lo llena con los decants que quiera de la
   lista DECANTS (puede repetir una fragancia).
   cantidad:  cuántos decants lleva el combo
   ml:        tamaño de cada decant (tiene que existir en PRECIOS_DECANTS)
   precio:    precio de todo el combo
   Para quitar un combo, borra su línea. Con la lista vacía, el apartado
   desaparece de la página.
   ===================================================================== */

const COMBOS = [
  { cantidad: 4, ml: 10, precio: 100 },
  { cantidad: 4, ml: 5, precio: 60 },
  { cantidad: 10, ml: 3, precio: 105 },
  { cantidad: 6, ml: 5, precio: 89 },
];

/* =====================================================================
   CUPONES
   ---------------------------------------------------------------------
   El cliente escribe el código en el carrito. Se usa uno por pedido y una
   sola vez por cliente. El código te llega en el mensaje de WhatsApp:
   antes de aceptarlo, busca en el chat si esa persona ya lo usó.
   codigo:     lo que escribe el cliente (da igual mayúsculas o minúsculas)
   texto:      lo que gana, se ve en el carrito y en el mensaje
   descuento:  porcentaje que se resta de toda la compra (0 = no baja el precio)
   envio:      opcional: solo vale con esa opción de envío (igual que en "envios")
   nota:       opcional: una aclaración corta para el cliente
   activo:     false = el cupón deja de funcionar
   ===================================================================== */

const CUPONES = [
  { codigo: "JHONLMS", texto: "7% de descuento en toda la tienda", descuento: 7, activo: true },
  { codigo: "DEKANLMS", texto: "Envío gratis a Lima Sur", descuento: 0, nota: "Vale solo si tu entrega es en Lima Sur.", activo: true },
  { codigo: "XVNDER12", texto: "40% de descuento en tu envío por Shalom", descuento: 0, envio: "Shalom", activo: true },
  { codigo: "BIEM", texto: "1 decant de 3 ml de regalo", descuento: 0, nota: "Coordinamos cuál por WhatsApp.", activo: true },
];
