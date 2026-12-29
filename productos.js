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
                    ¿Todavía no tienes el precio? Déjalo vacío: { ml: 100, precio: "" }
                    Sale "Precio por confirmar" y un botón para consultarte por WhatsApp.
   imagen:          ruta a la foto, por ejemplo "img/asad.jpg".
                    Si la dejas vacía "" se dibuja un frasco del color indicado.
   etiqueta:        opcional: "Nuevo", "Más vendido", "Oferta"... o ""
   stock:           cuántas unidades te quedan. Con 3 o menos aparece
                    "Quedan 2" / "Última unidad" y no deja pedir más de eso.
                    Con 0 aparece como agotado. Déjalo "" si no quieres controlarlo.
   agotado:         true = aparece como agotado y no se puede pedir.
   ===================================================================== */

const PRODUCTOS = [
  // Primero van los que tienes en stock; después, los demás. La página los muestra en este orden.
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
    nombre: "9PM Night Out",
    marca: "Afnan",
    genero: "Unisex",
    familia: "Frutal amaderado",
    descripcion: "La versión más intensa de 9PM, en extrait de parfum. Fruta del dragón y coñac con cardamomo y gamuza, sobre haba tonka y pachulí.",
    notas: { salida: "Fruta del dragón, bergamota, coñac, lavanda, manzana", corazon: "Cardamomo, gamuza, toffee, cedro", fondo: "Haba tonka, akigalawood, pachulí" },
    presentaciones: [
      { ml: 100, precio: 268 },
    ],
    imagen: "img/9pm-night-out.jpg",
    color: "#3a3a3c",
    etiqueta: "",
    stock: 1,
    agotado: false,
  },
  {
    nombre: "Aruba Gold",
    marca: "Emper",
    genero: "Unisex",
    familia: "Frutal especiado",
    descripcion: "Cítricos, frutas jugosas y especias sobre un fondo cálido de vainilla y ámbar. Luminoso y alegre.",
    notas: { salida: "Limón, naranja, bergamota, manzana verde, pera, frutas tropicales", corazon: "Jazmín, rosa, canela, cardamomo", fondo: "Almizcle, ámbar, vainilla, sándalo, cedro, pachulí, cuero" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/aruba-gold.jpg",
    color: "#e0a526",
    etiqueta: "",
    stock: 1,
    agotado: false,
  },
  {
    nombre: "CH Mujer",
    marca: "Carolina Herrera",
    genero: "Mujer",
    familia: "Floral frutal",
    descripcion: "El clásico de Carolina Herrera: cítricos y rosa búlgara con praliné y pachulí. Femenino y elegante, en su frasco forrado en rojo.",
    notas: { salida: "Bergamota, pomelo, limón", corazon: "Rosa búlgara, jazmín sambac, azahar", fondo: "Praliné, pachulí, sándalo, ámbar" },
    presentaciones: [
      { ml: 100, precio: 380 },
    ],
    imagen: "img/ch-carolina-herrera.jpg",
    color: "#b3131a",
    etiqueta: "",
    stock: 1,
    agotado: false,
  },
  {
    nombre: "Hawas Ice",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Aromático acuático",
    descripcion: "La versión más fresca de Hawas: manzana, cítricos y anís estrellado. Ideal para el calor y el día a día.",
    notas: { salida: "Manzana, bergamota, limón, anís estrellado", corazon: "Ciruela, azahar, cardamomo", fondo: "Musgo, almizcle, madera flotante, ámbar" },
    presentaciones: [
      { ml: 100, precio: 155 },
    ],
    imagen: "img/hawas-ice.jpg",
    color: "#3b3f78",
    etiqueta: "",
    stock: 1,
    agotado: false,
  },
  {
    nombre: "Yum Yum",
    marca: "Armaf",
    genero: "Mujer",
    familia: "Gourmand frutal",
    descripcion: "Como una malteada: cereza y frutos silvestres con vainilla y flores blancas. Dulce, divertido y en un frasco único.",
    notas: { salida: "Cereza, frutos silvestres, bergamota, naranja", corazon: "Vainilla, flores blancas, rosa", fondo: "Notas atalcadas, ámbar, almizcle" },
    presentaciones: [
      { ml: 100, precio: 170 },
    ],
    imagen: "img/yum-yum.jpg",
    color: "#d46aa6",
    etiqueta: "",
    stock: 1,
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
    stock: 1,
    agotado: false,
  },
  {
    nombre: "Wolf",
    marca: "Rayhaan",
    genero: "Hombre",
    familia: "Ámbar especiado",
    descripcion: "Cardamomo especiado con un corazón dulce de toffee, sobre maderas ambaradas. Cálido y con carácter, en su frasco negro con el lobo en relieve.",
    notas: { salida: "Cardamomo", corazon: "Toffee", fondo: "Maderas ambaradas" },
    presentaciones: [
      { ml: 100, precio: 160 },
    ],
    imagen: "img/rayhaan-wolf.jpg",
    color: "#26201d",
    etiqueta: "",
    stock: 2,
    agotado: false,
  },
  {
    nombre: "Nava Sol",
    marca: "Rayhaan",
    genero: "Unisex",
    familia: "Floral amaderado",
    descripcion: "Suave, cremoso y elegante: violeta y magnolia con sándalo, sobre un fondo de almizcle, ámbar gris y cedro.",
    notas: { salida: "Zapote, ambreta", corazon: "Violeta, magnolia, sándalo", fondo: "Almizcle, ámbar gris, cedro" },
    presentaciones: [
      { ml: 100, precio: 160 },
    ],
    imagen: "img/rayhaan-nava-sol.jpg",
    color: "#d9c8b4",
    etiqueta: "",
    stock: 2,
    agotado: false,
  },
  {
    nombre: "Cedrus Blanc",
    marca: "Rayhaan",
    genero: "Unisex",
    familia: "Amaderado floral",
    descripcion: "Limpio y luminoso: bergamota y aldehídos con azahar, sobre cedro y almizcle blanco. Fácil de usar todos los días.",
    notas: { salida: "Bergamota, aldehídos", corazon: "Azahar", fondo: "Cedro, almizcle blanco" },
    presentaciones: [
      { ml: 100, precio: 160 },
    ],
    imagen: "img/rayhaan-cedrus-blanc.jpg",
    color: "#d6b98c",
    etiqueta: "",
    stock: 2,
    agotado: false,
  },
  {
    nombre: "Aquatica",
    marca: "Rayhaan",
    genero: "Unisex",
    familia: "Tropical fresco",
    descripcion: "Como un trago frente al mar: lima y leche de coco con caña de azúcar, flores tropicales y un fondo de ron. Ideal para el verano.",
    notas: { salida: "Lima, leche de coco, bergamota, mandarina", corazon: "Caña de azúcar, jazmín, hibisco, gardenia", fondo: "Ron, haba tonka, almizcle, pachulí" },
    presentaciones: [
      { ml: 100, precio: 160 },
    ],
    imagen: "img/rayhaan-aquatica.jpg",
    color: "#6f83b5",
    etiqueta: "",
    stock: 3,
    agotado: false,
  },
  {
    nombre: "Yara Moi",
    marca: "Lattafa",
    genero: "Mujer",
    familia: "Floral gourmand",
    descripcion: "La Yara blanca: jazmín y durazno con caramelo y ámbar, sobre sándalo y pachulí. Dulce, suave y femenina.",
    notas: { salida: "Jazmín, durazno", corazon: "Caramelo, ámbar", fondo: "Sándalo, pachulí" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/yara-moi.jpg",
    color: "#cdb06a",
    etiqueta: "",
    stock: 1,
    agotado: false,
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
    stock: 1,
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
    stock: 1,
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
    nombre: "Hayaati",
    marca: "Lattafa",
    genero: "Hombre",
    familia: "Amaderado especiado",
    descripcion: "Elegante y fácil de usar: manzana y bergamota al inicio, canela en el centro y un fondo suave de vainilla y almizcle.",
    notas: { salida: "Manzana, bergamota", corazon: "Canela, notas amaderadas", fondo: "Vainilla, almizcle" },
    presentaciones: [
      { ml: 100, precio: 125 },
    ],
    imagen: "img/hayaati.jpg",
    color: "#1f1f21",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Amber Oud Gold Edition",
    marca: "Al Haramain",
    genero: "Unisex",
    familia: "Ámbar frutal",
    descripcion: "Dulce, frutal y muy llamativo. Melón y piña sobre ámbar y vainilla, en su frasco dorado.",
    notas: { salida: "Bergamota, notas verdes", corazon: "Melón, piña, ámbar, notas dulces", fondo: "Vainilla, almizcle, maderas" },
    presentaciones: [
      { ml: 120, precio: 210 },
    ],
    imagen: "img/amber-oud-gold-edition.jpg",
    color: "#c79a5b",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Éter Arabian Sky",
    marca: "Armaf",
    genero: "Unisex",
    familia: "Cítrico ámbar",
    descripcion: "Cítricos y piña con un toque de caramelo y lavanda, sobre un fondo de ámbar y maderas. En un frasco turquesa con corona dorada.",
    notas: { salida: "Naranja, piña, bergamota, limón", corazon: "Lavanda, caramelo, geranio, ylang-ylang", fondo: "Ámbar, almizcle, cedro, vetiver" },
    presentaciones: [
      { ml: 100, precio: 190 },
    ],
    imagen: "img/eter-arabian-sky.jpg",
    color: "#1f9fa0",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Khamrah",
    marca: "Lattafa",
    genero: "Unisex",
    familia: "Gourmand especiado",
    descripcion: "El Khamrah original: canela, dátiles y praliné sobre vainilla y haba tonka. Cálido, dulce y envolvente.",
    notas: { salida: "Canela, nuez moscada, bergamota", corazon: "Dátiles, praliné, nardo", fondo: "Vainilla, haba tonka, mirra, benjuí, akigalawood" },
    presentaciones: [
      { ml: 100, precio: 130 },
    ],
    imagen: "img/khamrah.jpg",
    color: "#b8691f",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Hawas for Him",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Acuático amaderado",
    descripcion: "El Hawas original: manzana y canela con notas acuáticas y un fondo de ámbar gris. Fresco, dulce y muy versátil.",
    notas: { salida: "Bergamota, manzana, canela, limón", corazon: "Notas acuáticas, ciruela, azahar, cardamomo", fondo: "Ámbar gris, almizcle, madera flotante, pachulí" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/hawas-for-him.jpg",
    color: "#9b7fd1",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "His Confession",
    marca: "Lattafa",
    genero: "Hombre",
    familia: "Ámbar aromático",
    descripcion: "Mandarina, canela y lavanda sobre un fondo de vainilla, haba tonka e incienso. Intenso y elegante, con su busto negro y dorado.",
    notas: { salida: "Mandarina, canela, lavanda", corazon: "Iris, ciprés, benjuí", fondo: "Vainilla, haba tonka, pachulí, cedro, incienso, ámbar" },
    presentaciones: [
      { ml: 100, precio: 155 },
    ],
    imagen: "img/his-confession.jpg",
    color: "#2a2724",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Odyssey Homme",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Ámbar especiado",
    descripcion: "Vainilla y ámbar con iris, especias y un toque de cuero. Cálido y seductor, ideal para la noche.",
    notas: { salida: "Ámbar, vainilla", corazon: "Iris, especias, notas orientales", fondo: "Vainilla, cuero, jazmín" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/odyssey-homme.jpg",
    color: "#1e1e1f",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Hawas Chrome",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Frutal acuático",
    descripcion: "La versión plateada de Hawas: durazno, mango y maracuyá con notas acuáticas, sobre un fondo suave de almizcle y vainilla.",
    notas: { salida: "Durazno, frutas amarillas, naranja dulce", corazon: "Maracuyá, mango, notas acuáticas", fondo: "Almizcle, ámbar, vainilla" },
    presentaciones: [
      { ml: 100, precio: 155 },
    ],
    imagen: "img/hawas-chrome.jpg",
    color: "#9a9ca0",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Tag Him Uomo Rosso",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Oriental especiado",
    descripcion: "Lavanda y cardamomo con pimienta negra, sobre incienso, vainilla y haba tonka. Intenso y con carácter.",
    notas: { salida: "Lavanda, cardamomo, notas aromáticas", corazon: "Pimienta negra, especias", fondo: "Incienso, pachulí, vainilla, haba tonka" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/tag-him-uomo-rosso.jpg",
    color: "#c9201d",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Her Confession",
    marca: "Lattafa",
    genero: "Mujer",
    familia: "Ámbar floral",
    descripcion: "Canela y flores blancas sobre vainilla y haba tonka. Femenino, cálido y sofisticado, con su busto blanco y dorado.",
    notas: { salida: "Canela, mystikal", corazon: "Nardo, jazmín, incienso", fondo: "Vainilla, haba tonka, almizcle" },
    presentaciones: [
      { ml: 100, precio: 155 },
    ],
    imagen: "img/her-confession.jpg",
    color: "#cfb27a",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Now Women",
    marca: "Rave",
    genero: "Mujer",
    familia: "Frutal gourmand",
    descripcion: "Frutos rojos y naranja con malvavisco y flores blancas, sobre vainilla y almizcle. Dulce, juvenil y alegre.",
    notas: { salida: "Frutos rojos, naranja", corazon: "Malvavisco, lirio de los valles, jazmín", fondo: "Vainilla, almizcle, musgo" },
    presentaciones: [
      { ml: 100, precio: 130 },
    ],
    imagen: "img/now-women.jpg",
    color: "#e09aa4",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Mystique Bouquet",
    marca: "Afnan",
    genero: "Mujer",
    familia: "Floral frutal",
    descripcion: "Durazno y lichi con azahar y peonía, sobre un fondo suave de almizcle y vainilla. Fresco, floral y delicado.",
    notas: { salida: "Durazno, mandarina, bergamota, lichi", corazon: "Azahar, peonía, vetiver", fondo: "Ambroxan, almizcle, vainilla, musgo de roble" },
    presentaciones: [
      { ml: 80, precio: 158 },
    ],
    imagen: "img/mystique-bouquet.jpg",
    color: "#1f7a4d",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Badee Al Oud Sublime",
    marca: "Lattafa",
    genero: "Unisex",
    familia: "Frutal dulce",
    descripcion: "Manzana roja, lichi y ciruela sobre un fondo de vainilla y pachulí. Jugoso, dulce y con mucha presencia.",
    notas: { salida: "Manzana, lichi, rosa", corazon: "Ciruela, jazmín", fondo: "Vainilla, pachulí, musgo" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/badee-al-oud-sublime.jpg",
    color: "#a3172a",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Teriaq Intense",
    marca: "Lattafa",
    genero: "Unisex",
    familia: "Ámbar especiado",
    descripcion: "Azafrán y bergamota con un corazón de licor y canela, sobre benjuí, haba tonka y ámbar. Profundo y adictivo.",
    notas: { salida: "Bergamota, azafrán", corazon: "Licor, canela", fondo: "Benjuí, haba tonka, ámbar" },
    presentaciones: [
      { ml: 100, precio: 140 },
    ],
    imagen: "img/teriaq-intense.jpg",
    color: "#b98f3e",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Yara",
    marca: "Lattafa",
    genero: "Mujer",
    familia: "Floral gourmand",
    descripcion: "La Yara rosada: orquídea, frutas tropicales y vainilla cremosa. Dulce, atalcada y muy femenina.",
    notas: { salida: "Orquídea, heliotropo, mandarina", corazon: "Acorde gourmand, frutas tropicales", fondo: "Vainilla, almizcle, sándalo" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/yara.jpg",
    color: "#e8a3ae",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Yara Candy",
    marca: "Lattafa",
    genero: "Mujer",
    familia: "Frutal dulce",
    descripcion: "La versión más golosa de Yara: caramelo de fresa y grosella negra con gardenia, sobre vainilla y almizcle.",
    notas: { salida: "Grosella negra, mandarina verde", corazon: "Caramelo de fresa, gardenia", fondo: "Vainilla, almizcle, ámbar, sándalo" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/yara-candy.jpg",
    color: "#f04a72",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Asad Bourbon",
    marca: "Lattafa",
    genero: "Hombre",
    familia: "Ámbar especiado",
    descripcion: "La versión marrón de Asad: pimienta rosa y lavanda con cacao, sobre vainilla bourbon, vetiver y ámbar.",
    notas: { salida: "Pimienta rosa, lavanda, ciruela mirabel", corazon: "Cacao, davana, nuez moscada", fondo: "Vainilla bourbon, vetiver, ámbar" },
    presentaciones: [
      { ml: 100, precio: 135 },
    ],
    imagen: "img/asad-bourbon.jpg",
    color: "#7a4434",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Amber Oud Aqua Dubai",
    marca: "Al Haramain",
    genero: "Unisex",
    familia: "Frutal fresco",
    descripcion: "Melón, piña y cítricos en un aroma fresco y dulce, sobre almizcle y vainilla. Perfecto para el calor.",
    notas: { salida: "Bergamota, mandarina, notas verdes", corazon: "Melón, piña, grosella negra, ámbar", fondo: "Almizcle, vainilla, gálbano, petitgrain" },
    presentaciones: [
      { ml: 100, precio: 210 },
    ],
    imagen: "img/amber-oud-aqua-dubai.jpg",
    color: "#1695c4",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Hawas Black",
    marca: "Rasasi",
    genero: "Hombre",
    familia: "Amaderado frutal",
    descripcion: "La versión más intensa de Hawas: piña y pomelo con pachulí y cedro, sobre musgo de roble y ámbar.",
    notas: { salida: "Bergamota, piña, pomelo", corazon: "Pachulí, cedro, jazmín", fondo: "Musgo de roble, maderas, ámbar" },
    presentaciones: [
      { ml: 100, precio: 160 },
    ],
    imagen: "img/hawas-black.jpg",
    color: "#1c1a1b",
    etiqueta: "",
    stock: "",
    agotado: false,
  },
  {
    nombre: "Odyssey Aqua",
    marca: "Armaf",
    genero: "Hombre",
    familia: "Aromático fresco",
    descripcion: "Limpio y energizante: pomelo, menta y lavanda sobre un fondo de ciprés. Perfecto para el día.",
    notas: { salida: "Pomelo, naranja, artemisa", corazon: "Lavanda, menta", fondo: "Ciprés, pachulí, ambroxan" },
    presentaciones: [
      { ml: 100, precio: 140 },
    ],
    imagen: "img/odyssey-aqua.jpg",
    color: "#1f9a5a",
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
  { perfume: "Aruba Gold" },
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
  { perfume: "Hawas Ice" },
  { perfume: "Hawas for Him" },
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
  { perfume: "Odyssey Aqua" },
  { perfume: "Khamrah Qahwa" },
  { perfume: "9PM Night Out" },
  { perfume: "Wolf" },
  { perfume: "Nava Sol" },
  { perfume: "Cedrus Blanc" },
  { perfume: "Aquatica" },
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
