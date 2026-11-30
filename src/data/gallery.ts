// src/data/gallery.ts

import { GalleryItem } from '../types';

export const galleryItems: GalleryItem[] = [
  // ============================================
  // work-1.webp — мастер в пиджаке с накладкой на себе
  // ============================================
  {
    id: 'work-1',
    imageUrl: '/images/works/work-1.webp',
    title: {
      ru: 'Мастер демонстрирует накладку «Honey Wheat»',
      en: 'Master Presenting the «Honey Wheat» Topper',
      es: 'La Maestra Presenta la Pieza «Honey Wheat»',
    },
    altText: {
      ru: 'Мастер ателье Jardin с накладкой Honey Wheat на голове, медово-пшеничный блонд, натуральные волосы',
      en: 'Jardin atelier master wearing the Honey Wheat hair topper, honey-wheat blonde, natural hair',
      es: 'Maestra del atelier Jardin con la pieza Honey Wheat, rubio trigo-miel, cabello natural',
    },
    category: 'toppers',
    description: {
      ru: 'Готовое изделие на мастере перед отправкой клиентке: медовая пшеница, тончайшая ручная тамбуровка и естественное слияние с собственными волосами. Так выглядит результат работы ателье в реальности.',
      en: 'Finished piece worn by the master before shipping: honey-wheat shade, ultra-fine hand-ventilation and seamless blend with natural hair. This is what an atelier piece looks like in real life.',
      es: 'Pieza terminada sobre la maestra antes del envío: tono trigo-miel, ventilación artesanal ultrafina e integración natural con el cabello propio. Así luce una pieza del atelier en la vida real.',
    },
  },

  // ============================================
  // work-2.webp — каштановый парик на золотом манекене
  // ============================================
  {
    id: 'work-2',
    imageUrl: '/images/works/work-2.webp',
    title: {
      ru: 'Парик «Caramel Wave» на HD-сетке',
      en: '«Caramel Wave» HD Lace Wig',
      es: 'Peluca «Caramel Wave» con HD Lace',
    },
    altText: {
      ru: 'Парик Caramel Wave, карамельно-каштановый оттенок, крупные голливудские волны, HD-сетка',
      en: 'Caramel Wave wig, caramel-chestnut shade, big Hollywood waves, HD lace front',
      es: 'Peluca Caramel Wave, tono castaño-caramelo, ondas grandes de Hollywood, encaje HD',
    },
    category: 'wigs',
    description: {
      ru: 'Тёплый карамельно-каштановый оттенок с крупной голливудской волной. Прозрачная HD-сетка делает линию роста волос абсолютно невидимой.',
      en: 'Warm caramel-chestnut shade with big Hollywood waves. The transparent HD lace makes the hairline absolutely invisible.',
      es: 'Tono castaño-caramelo cálido con ondas grandes estilo Hollywood. El encaje HD transparente hace que la línea de nacimiento sea absolutamente invisible.',
    },
  },

  // ============================================
  // work-3.webp — кудрявый блонд на манекене у лестницы
  // ============================================
  {
    id: 'work-3',
    imageUrl: '/images/works/work-3.webp',
    title: {
      ru: 'Парик «Golden Waves» на Lace Front',
      en: '«Golden Waves» Lace Front Wig',
      es: 'Peluca «Golden Waves» con Lace Frontal',
    },
    altText: {
      ru: 'Парик Golden Waves, золотисто-пшеничный блонд, структурированные локоны, кружевная линия роста',
      en: 'Golden Waves wig, golden-wheat blonde, structured curls, lace front hairline',
      es: 'Peluca Golden Waves, rubio trigo dorado, rizos estructurados, línea frontal de encaje',
    },
    category: 'wigs',
    description: {
      ru: 'Плотные структурированные локоны золотисто-пшеничного оттенка. Объём от корней до концов — при этом изделие почти невесомое.',
      en: 'Dense structured curls in a golden-wheat shade. Volume from roots to ends — while the piece feels nearly weightless.',
      es: 'Rizos densos y estructurados en tono trigo dorado. Volumen desde la raíz hasta las puntas — con un peso casi imperceptible.',
    },
  },

  // ============================================
  // work-4.webp — чёрный волнистый парик на мраморном манекене
  // ============================================
  {
    id: 'work-4',
    imageUrl: '/images/works/work-4.webp',
    title: {
      ru: 'Парик «Obsidian Flow» крупной волной',
      en: '«Obsidian Flow» Big Wave Wig',
      es: 'Peluca «Obsidian Flow» de Onda Grande',
    },
    altText: {
      ru: 'Парик Obsidian Flow, смоляной черный, крупная волна, швейцарская сетка по краевой линии',
      en: 'Obsidian Flow wig, jet black, big waves, Swiss lace along the hairline',
      es: 'Peluca Obsidian Flow, negro azabache, ondas grandes, encaje suizo en la línea frontal',
    },
    category: 'wigs',
    description: {
      ru: 'Глубокий смоляной чёрный с мягкой крупной волной. Швейцарская сетка по всей краевой линии — можно делать любые высокие укладки и хвосты.',
      en: 'Deep obsidian black with soft, large waves. Swiss lace along the entire hairline — high updos and ponytails are fully possible.',
      es: 'Negro obsidiana profundo con ondas grandes y suaves. Encaje suizo en toda la línea frontal — permite recogidos altos y coletas.',
    },
  },

  // ============================================
  // work-5.webp — каштановый прямой парик с чёлкой
  // ============================================
  {
    id: 'work-5',
    imageUrl: '/images/works/work-5.webp',
    title: {
      ru: 'Парик «Velvet Chestnut» с мягкой чёлкой',
      en: '«Velvet Chestnut» Wig with Soft Bangs',
      es: 'Peluca «Velvet Chestnut» con Flequillo Suave',
    },
    altText: {
      ru: 'Парик Velvet Chestnut, теплый каштановый оттенок, прямая структура, мягкая челка',
      en: 'Velvet Chestnut wig, warm chestnut shade, straight texture, soft bangs',
      es: 'Peluca Velvet Chestnut, tono castaño cálido, textura lisa, flequillo suave',
    },
    category: 'wigs',
    description: {
      ru: 'Тёплый каштановый оттенок с прямой структурой и мягкой чёлкой. Универсальная укладка на каждый день — от строгой до вечерней.',
      en: 'Warm chestnut shade with straight texture and soft bangs. Versatile daily styling — from elegant to evening.',
      es: 'Tono castaño cálido con textura lisa y flequillo suave. Peinado versátil para cada día — de elegante a noche.',
    },
  },

  // ============================================
  // work-6.webp — тресс на бархате с биркой Jardin
  // ============================================
  {
    id: 'work-6',
    imageUrl: '/images/works/work-6.webp',
    title: {
      ru: 'Тресс «Dark Truffle» в фирменной упаковке',
      en: '«Dark Truffle» Weft in Signature Case',
      es: 'Cortina «Dark Truffle» en Estuche de la Casa',
    },
    altText: {
      ru: 'Тресс Dark Truffle, темно-шоколадный оттенок, плотные концы, фирменная упаковка Jardin на бархате',
      en: 'Dark Truffle weft, dark chocolate shade, full ends, Jardin signature case on velvet',
      es: 'Cortina Dark Truffle, tono chocolate oscuro, puntas llenas, estuche Jardin sobre terciopelo',
    },
    category: 'wefts',
    description: {
      ru: 'Плотный тёмно-шоколадный тресс на золотой нити. Объёмные концы, шелковистая структура и бирка Jardin на бархате — эстетика в каждой детали.',
      en: 'Dense dark-chocolate weft on a golden thread. Full ends, silky texture and a Jardin velvet tag — aesthetics in every detail.',
      es: 'Cortina chocolate oscuro densa sobre hilo dorado. Puntas llenas, textura sedosa y etiqueta Jardin de terciopelo — estética en cada detalle.',
    },
  },

  // ============================================
  // work-7.webp — чёрный прямой парик на манекене у стойки
  // ============================================
  {
    id: 'work-7',
    imageUrl: '/images/works/work-7.webp',
    title: {
      ru: 'Парик «Raven Straight» на шелковом топе',
      en: 'Raven Straight Silk-Top Wig',
      es: 'Peluca «Raven Straight» con Silk Top',
    },
    altText: {
      ru: 'Парик Raven Straight, густой черный цвет, гладкая структура, шелковый топ для естественного пробора',
      en: 'Raven Straight wig, dense black color, sleek texture, silk top for a natural parting',
      es: 'Peluca Raven Straight, negro denso, textura lisa, silk top para una raya natural',
    },
    category: 'wigs',
    description: {
      ru: 'Густой чёрный парик с идеально гладкой структурой и шелковой вставкой в зоне пробора. Свободный распад прядей в любую сторону, натуральный блеск без силикона.',
      en: 'Dense raven-black wig with a flawlessly smooth texture and a silk top insert at the parting. Free multi-directional parting with natural, silicone-free shine.',
      es: 'Peluca negra densa con textura perfectamente lisa e inserto de seda en la raya. Caída libre multidireccional y brillo natural sin silicona.',
    },
  },

  // ============================================
  // work-8.webp — мастер держит накладку блонда на фоне бабочек
  // ============================================
  {
    id: 'work-8',
    imageUrl: '/images/works/work-8.webp',
    title: {
      ru: 'Накладка «Honey Wheat» ручного плетения',
      en: 'Hand-Tied «Honey Wheat» Hairpiece',
      es: 'Pieza Tejida a Mano «Honey Wheat»',
    },
    altText: {
      ru: 'Накладка Honey Wheat в руках мастера, пшенично-медовый блонд, ручное плетение на микро-сетке',
      en: 'Honey Wheat hair topper held by the master, honey-wheat blonde, hand-tied on micro-lace',
      es: 'Pieza Honey Wheat en manos de la maestra, rubio trigo-miel, tejida a mano sobre micro-tul',
    },
    category: 'toppers',
    description: {
      ru: 'Пшенично-медовый блонд на тончайшей микро-сетке. Каждый волос вплетён вручную — основа полностью невидима даже при близком рассмотрении.',
      en: 'Honey-wheat blonde on ultra-fine micro-lace. Every strand is hand-ventilated — the base is completely invisible even up close.',
      es: 'Rubio trigo-miel sobre micro-tul ultrafino. Cada cabello está implantado a mano — la base es totalmente invisible incluso de cerca.',
    },
  },

  // ============================================
  // work-9.webp — парик-боб с косой чёлкой
  // ============================================
  {
    id: 'work-9',
    imageUrl: '/images/works/work-9.webp',
    title: {
      ru: 'Парик-боб «Amber Chic» с косой чёлкой',
      en: '«Amber Chic» Bob Wig with Side Bangs',
      es: 'Peluca Bob «Amber Chic» con Flequillo Lateral',
    },
    altText: {
      ru: 'Парик-боб Amber Chic, каштановый оттенок, косая челка, модельная стрижка с удлиненными передними прядями',
      en: 'Amber Chic bob wig, chestnut shade, side bangs, editorial cut with elongated front strands',
      es: 'Peluca bob Amber Chic, tono castaño, flequillo lateral, corte editorial con mechones frontales alargados',
    },
    category: 'wigs',
    description: {
      ru: 'Структурированный боб каштанового оттенка с мягкой косой чёлкой. Модельная стрижка «под лицо» — удлинённые передние пряди и чистый срез.',
      en: 'Structured chestnut bob with soft side-swept bangs. A face-framing editorial cut with elongated front strands and clean edges.',
      es: 'Bob castaño estructurado con flequillo lateral suave. Corte editorial que enmarca el rostro con mechones frontales alargados y acabado limpio.',
    },
  },

  // ============================================
  // work-10.webp — изнанка парика с сеткой и клипсами
  // ============================================
  {
    id: 'work-10',
    imageUrl: '/images/works/work-10.webp',
    title: {
      ru: 'Изнанка: анатомический каркас на Swiss Lace',
      en: 'Inside View: Swiss Lace Anatomical Cap',
      es: 'Vista Interior: Estructura en Encaje Suizo',
    },
    altText: {
      ru: 'Изнанка парика Jardin, анатомический каркас, швейцарская микро-сетка, шелковый топ, укрепленные клипсы',
      en: 'Jardin wig inside view, anatomical cap, Swiss micro-lace, silk top, reinforced clips',
      es: 'Vista interior de la peluca Jardin, estructura anatómica, micro-tul suizo, silk top, clips reforzados',
    },
    category: 'custom',
    description: {
      ru: 'Швейцарская микро-сетка, шелковый топ, укреплённые клипсы и точная посадка по форме головы. Так выглядит качество, которое чувствуется, но не видно.',
      en: 'Swiss micro-lace, silk top, reinforced clips and a precise anatomical fit. This is what quality looks like — felt but never seen.',
      es: 'Micro-tul suizo, silk top, clips reforzados y un ajuste anatómico preciso. Así se ve la calidad que se siente pero no se ve.',
    },
  },

  // ============================================
  // work-11.webp — трессы 4 оттенка на светлой ткани
  // ============================================
  {
    id: 'work-11',
    imageUrl: '/images/works/work-11.webp',
    title: {
      ru: 'Коллекция трессов ручного плетения',
      en: 'Hand-Tied Weft Collection',
      es: 'Colección de Cortinas Tejidas a Mano',
    },
    altText: {
      ru: 'Коллекция трессов Jardin, четыре оттенка от платинового блонда до темного каштана, ручное плетение, микро-швы',
      en: 'Jardin weft collection, four shades from platinum blonde to dark chestnut, hand-tied, micro-seams',
      es: 'Colección de cortinas Jardin, cuatro tonos de rubio platino a castaño oscuro, tejidas a mano, micro-costuras',
    },
    category: 'wefts',
    description: {
      ru: 'От платинового блонда до тёмного каштана: плотные концы, шелковистая структура и микро-швы меньше миллиметра. Подбираются под корневой цвет клиента.',
      en: 'From platinum blonde to deep chestnut: full ends, silky texture and micro-seams under one millimetre. Matched to each client\'s root colour.',
      es: 'De rubio platino a castaño oscuro: puntas llenas, textura sedosa y micro-costuras de menos de un milímetro. Adaptadas al color de raíz del cliente.',
    },
  },

  // ============================================
  // work-12.webp — прямой парик темно-русого оттенка
  // ============================================
  {
    id: 'work-12',
    imageUrl: '/images/works/work-12.webp',
    title: {
      ru: 'Парик «Mocha Silk» прямой',
      en: 'Mocha Silk Straight Wig',
      es: 'Peluca Mocha Silk Recta',
    },
    altText: {
      ru: 'Парик Mocha Silk, темно-русый оттенок, прямая структура, шелковая вставка в зоне пробора, вид спереди',
      en: 'Mocha Silk wig, dark brown shade, straight texture, silk insert at parting, front view',
      es: 'Peluca Mocha Silk, tono castaño oscuro, textura lisa, inserción de seda en la raya, vista frontal',
    },
    category: 'wigs',
    description: {
      ru: 'Глубокий темно-русый оттенок с мягким каштановым подтоном. Идеально гладкая структура, шёлковая вставка в зоне пробора и естественная плотность по всей длине создают эффект абсолютной натуральности.',
      en: 'A rich dark brown shade with a soft chestnut undertone. Perfectly sleek structure, a silk insert at the parting, and natural density throughout create an effect of absolute authenticity.',
      es: 'Un tono castaño oscuro intenso con un suave matiz castaño. Estructura perfectamente lisa, inserción de seda en la raya y densidad natural en toda la longitud crean un efecto de autenticidad absoluta.',
    },
  },

  // ============================================
  // work-13.webp — вид сзади, теплый каштановый парик
  // ============================================
  {
    id: 'work-13',
    imageUrl: '/images/works/work-13.webp',
    title: {
      ru: 'Парик «Chocolate Gloss» прямой',
      en: 'Chocolate Gloss Straight Wig',
      es: 'Peluca Chocolate Gloss Recta',
    },
    altText: {
      ru: 'Парик Chocolate Gloss, шоколадно-каштановый оттенок, прямой, вид сзади, здоровый блеск',
      en: 'Chocolate Gloss wig, chocolate-chestnut shade, straight, back view, healthy shine',
      es: 'Peluca Chocolate Gloss, tono castaño chocolate, lisa, vista trasera, brillo saludable',
    },
    category: 'wigs',
    description: {
      ru: 'Насыщенный шоколадно-каштановый оттенок с теплым подтоном и здоровым блеском. Прямая структура с естественной плотностью по всей длине и мягкой текстурой на кончиках. Идеально подходит для повседневного ношения и создания элегантного образа.',
      en: 'A rich chocolate-chestnut shade with a warm undertone and healthy shine. Straight structure with natural density throughout and a soft texture at the ends. Perfect for everyday wear and creating an elegant look.',
      es: 'Un tono castaño chocolate intenso con un matiz cálido y un brillo saludable. Estructura lisa con densidad natural en toda la longitud y una textura suave en las puntas. Perfecto para el uso diario y para crear un look elegante.',
    },
  },

  // ============================================
  // work-14.webp — прямой парик золотисто-русого оттенка
  // ============================================
  {
    id: 'work-14',
    imageUrl: '/images/works/work-14.webp',
    title: {
      ru: 'Парик «Golden Wheat» прямой',
      en: 'Golden Wheat Straight Wig',
      es: 'Peluca Golden Wheat Recta',
    },
    altText: {
      ru: 'Парик Golden Wheat, золотисто-русый оттенок, прямой, вид сзади, теплый блонд',
      en: 'Golden Wheat wig, golden-blonde shade, straight, back view, warm blonde',
      es: 'Peluca Golden Wheat, tono rubio dorado, lisa, vista trasera, rubio cálido',
    },
    category: 'wigs',
    description: {
      ru: 'Теплый золотисто-русый оттенок, напоминающий спелую пшеницу. Идеально гладкая структура, естественный блеск и плотные концы создают эффект ухоженных натуральных волос. Отличный выбор для создания мягкого и женственного образа.',
      en: 'A warm golden-blonde shade reminiscent of ripe wheat. A perfectly sleek structure, natural shine, and full ends create the effect of well-groomed natural hair. An excellent choice for a soft and feminine look.',
      es: 'Un tono rubio dorado cálido que recuerda al trigo maduro. Una estructura perfectamente lisa, brillo natural y puntas llenas crean el efecto de un cabello natural bien cuidado. Una excelente opción para un look suave y femenino.',
    },
  },

  // ============================================
  // work-15.webp — вид сверху, демонстрация пробора
  // ============================================
  {
    id: 'work-15',
    imageUrl: '/images/works/work-15.webp',
    title: {
      ru: 'Парик «Golden Wheat»: деталь пробора',
      en: 'Golden Wheat Wig: Parting Detail',
      es: 'Peluca Golden Wheat: Detalle de la Raya',
    },
    altText: {
      ru: 'Парик Golden Wheat, вид сверху, макросъемка пробора, имитация кожи головы, ручная работа',
      en: 'Golden Wheat wig, top view, parting macro, scalp imitation, handcrafted',
      es: 'Peluca Golden Wheat, vista superior, macro de la raya, imitación del cuero cabelludo, hecha a mano',
    },
    category: 'wigs',
    description: {
      ru: 'Макросъемка пробора парика «Golden Wheat». Безупречная имитация естественного роста волос из кожи головы, тончайшая ручная работа и мягкий золотистый блеск. Демонстрация высочайшего качества постижерного изделия.',
      en: 'Macro shot of the Golden Wheat wig parting. Impeccable imitation of natural hair growth from the scalp, delicate handwork, and soft golden shine. A demonstration of the highest quality postiche craftsmanship.',
      es: 'Macro de la raya de la peluca Golden Wheat. Impecable imitación del crecimiento natural del cabello desde el cuero cabelludo, delicado trabajo manual y un suave brillo dorado. Una demostración de la más alta calidad de posticería.',
    },
  },

  // ============================================
  // work-16.webp — профиль смоляного черного парика
  // ============================================
  {
    id: 'work-16',
    imageUrl: '/images/works/work-16.webp',
    title: {
      ru: 'Парик «Obsidian Silk» профиль',
      en: 'Obsidian Silk Wig Profile',
      es: 'Perfil de Peluca Obsidian Silk',
    },
    altText: {
      ru: 'Парик Obsidian Silk, смоляной черный, профиль, гладкая структура, естественная линия роста',
      en: 'Obsidian Silk wig, jet black, profile view, sleek texture, natural hairline',
      es: 'Peluca Obsidian Silk, negro azabache, vista de perfil, textura lisa, línea de nacimiento natural',
    },
    category: 'wigs',
    description: {
      ru: 'Вид в профиль парика глубокого смоляного оттенка. Демонстрирует идеально гладкую структуру волос, естественное падение по линии лица и безупречную имитацию роста волос у висков. Элегантность в каждой детали.',
      en: 'Profile view of a deep jet-black wig. Demonstrates the perfectly sleek hair structure, natural fall along the face line, and impeccable imitation of hair growth at the temples. Elegance in every detail.',
      es: 'Vista de perfil de una peluca de tono negro azabache profundo. Demuestra la estructura perfectamente lisa del cabello, la caída natural a lo largo de la línea del rostro y la impecable imitación del crecimiento del cabello en las sienes. Elegancia en cada detalle.',
    },
  },

  // ============================================
  // work-17.webp — вид спереди, темно-каштановый парик
  // ============================================
  {
    id: 'work-17',
    imageUrl: '/images/works/work-17.webp',
    title: {
      ru: 'Парик «Dark Chestnut» с мягкой волной',
      en: 'Dark Chestnut Soft Wave Wig',
      es: 'Peluca Dark Chestnut con Onda Suave',
    },
    altText: {
      ru: 'Парик Dark Chestnut, темно-каштановый оттенок, мягкая волна, вид спереди, обрамление лица',
      en: 'Dark Chestnut wig, dark chestnut shade, soft wave, front view, face-framing',
      es: 'Peluca Dark Chestnut, tono castaño oscuro, onda suave, vista frontal, enmarca el rostro',
    },
    category: 'wigs',
    description: {
      ru: 'Глубокий темно-каштановый оттенок с едва уловимой мягкой волной. Естественная густота и идеально ровный пробор создают эффект абсолютной натуральности. Пряди у лица мягко обрамляют его, придавая образу элегантность и загадочность.',
      en: 'A deep dark chestnut shade with a subtle soft wave. Natural density and a perfectly even parting create an effect of absolute authenticity. The strands around the face softly frame it, adding elegance and mystery to the look.',
      es: 'Un tono castaño oscuro profundo con una sutil onda suave. La densidad natural y una raya perfectamente uniforme crean un efecto de autenticidad absoluta. Los mechones alrededor del rostro lo enmarcan suavemente, añadiendo elegancia y misterio al look.',
    },
  },

  // ============================================
  // work-18.webp — вид сверху, смоляной черный парик
  // ============================================
  {
    id: 'work-18',
    imageUrl: '/images/works/work-18.webp',
    title: {
      ru: 'Парик «Obsidian Black»: вид сверху',
      en: 'Obsidian Black Wig: Top View',
      es: 'Peluca Obsidian Black: Vista Superior',
    },
    altText: {
      ru: 'Парик Obsidian Black, вид сверху, макросъемка пробора, смоляной черный, гладкая структура',
      en: 'Obsidian Black wig, top view, parting macro, jet black, sleek texture',
      es: 'Peluca Obsidian Black, vista superior, macro de la raya, negro azabache, textura lisa',
    },
    category: 'wigs',
    description: {
      ru: 'Макросъемка пробора смоляного черного парика. Идеально ровная линия пробора, глубина цвета и здоровый блеск подчеркивают высочайшее качество изделия. Гладкая структура волос создает эффект абсолютной натуральности.',
      en: 'Macro shot of a jet-black wig parting. The perfectly even parting line, color depth, and healthy shine highlight the highest quality of the product. The sleek hair structure creates an effect of absolute authenticity.',
      es: 'Macro de la raya de una peluca negro azabache. La línea de raya perfectamente uniforme, la profundidad del color y el brillo saludable resaltan la más alta calidad del producto. La estructura lisa del cabello crea un efecto de autenticidad absoluta.',
    },
  },

  // ============================================
  // work-19.webp — вид спереди, смоляной черный парик
  // ============================================
  {
    id: 'work-19',
    imageUrl: '/images/works/work-19.webp',
    title: {
      ru: 'Парик «Obsidian Black» прямой',
      en: 'Obsidian Black Straight Wig',
      es: 'Peluca Obsidian Black Recta',
    },
    altText: {
      ru: 'Парик Obsidian Black, смоляной черный, прямой, вид спереди, классическая форма',
      en: 'Obsidian Black wig, jet black, straight, front view, classic shape',
      es: 'Peluca Obsidian Black, negro azabache, lisa, vista frontal, forma clásica',
    },
    category: 'wigs',
    description: {
      ru: 'Классический прямой парик глубокого смоляного оттенка. Идеально ровный пробор и гладкая структура волос создают эффект ухоженных натуральных волос. Пряди мягко обрамляют лицо, подчеркивая элегантность образа.',
      en: 'A classic straight wig in a deep jet-black shade. The perfectly even parting and sleek hair structure create the effect of well-groomed natural hair. The strands softly frame the face, emphasizing the elegance of the look.',
      es: 'Una peluca recta clásica en un tono negro azabache profundo. La raya perfectamente uniforme y la estructura lisa del cabello crean el efecto de un cabello natural bien cuidado. Los mechones enmarcan suavemente el rostro, enfatizando la elegancia del look.',
    },
  },

  // ============================================
  // work-20.webp — профиль каштанового парика с мягкой волной
  // ============================================
  {
    id: 'work-20',
    imageUrl: '/images/works/work-20.webp',
    title: {
      ru: 'Парик «Dark Chestnut» профиль',
      en: 'Dark Chestnut Wig Profile',
      es: 'Perfil de Peluca Dark Chestnut',
    },
    altText: {
      ru: 'Парик Dark Chestnut, профиль, темно-каштановый, мягкая волна, шоколадный оттенок',
      en: 'Dark Chestnut wig, profile view, dark chestnut, soft wave, chocolate shade',
      es: 'Peluca Dark Chestnut, vista de perfil, castaño oscuro, onda suave, tono chocolate',
    },
    category: 'wigs',
    description: {
      ru: 'Вид в профиль темно-каштанового парика с мягкой, естественной волной. Глубокий шоколадный оттенок и живая текстура создают эффект абсолютно натуральных волос. Элегантный образ, который подчеркивает черты лица.',
      en: 'Profile view of a dark chestnut wig with a soft, natural wave. The deep chocolate shade and lively texture create the effect of absolutely natural hair. An elegant look that emphasizes facial features.',
      es: 'Vista de perfil de una peluca castaño oscuro con una onda suave y natural. El tono chocolate profundo y la textura viva crean el efecto de un cabello absolutamente natural. Un look elegante que resalta los rasgos faciales.',
    },
  },

  // ============================================
  // work-21.webp — профиль каштанового парика, струящиеся волосы
  // ============================================
  {
    id: 'work-21',
    imageUrl: '/images/works/work-21.webp',
    title: {
      ru: 'Парик «Dark Chestnut» струящийся',
      en: 'Dark Chestnut Flowing Wig',
      es: 'Peluca Dark Chestnut Fluida',
    },
    altText: {
      ru: 'Парик Dark Chestnut, струящиеся волосы, профиль, темно-каштановый, гладкая текстура',
      en: 'Dark Chestnut wig, flowing hair, profile view, dark chestnut, smooth texture',
      es: 'Peluca Dark Chestnut, cabello fluido, vista de perfil, castaño oscuro, textura suave',
    },
    category: 'wigs',
    description: {
      ru: 'Темно-каштановый парик с эффектом струящихся волос. Гладкая текстура и глубокий шоколадный оттенок создают ощущение дорогого и ухоженного натурального волоса. Идеально ложится по линии лица, подчеркивая его черты.',
      en: 'A dark chestnut wig with a flowing hair effect. The smooth texture and deep chocolate shade create a feeling of expensive and well-groomed natural hair. It falls perfectly along the face line, emphasizing its features.',
      es: 'Una peluca castaño oscuro con efecto de cabello fluido. La textura suave y el tono chocolate profundo crean una sensación de cabello natural caro y bien cuidado. Cae perfectamente a lo largo de la línea del rostro, resaltando sus rasgos.',
    },
  },

  // ============================================
  // work-22.webp — вид сзади, смоляной черный парик
  // ============================================
  {
    id: 'work-22',
    imageUrl: '/images/works/work-22.webp',
    title: {
      ru: 'Парик «Obsidian Black»: вид сзади',
      en: 'Obsidian Black Wig: Back View',
      es: 'Peluca Obsidian Black: Vista Trasera',
    },
    altText: {
      ru: 'Парик Obsidian Black, смоляной черный, вид сзади, ровное полотно волос, густота по всей длине',
      en: 'Obsidian Black wig, jet black, back view, even hair sheet, density throughout',
      es: 'Peluca Obsidian Black, negro azabache, vista trasera, lámina de cabello uniforme, densidad en toda la longitud',
    },
    category: 'wigs',
    description: {
      ru: 'Вид сзади прямого парика глубокого смоляного оттенка. Демонстрирует идеально ровное полотно волос, густоту по всей длине и здоровый блеск. Естественная текстура на кончиках подчеркивает высокое качество изделия.',
      en: 'Back view of a straight wig in a deep jet-black shade. Demonstrates a perfectly even sheet of hair, density throughout the length, and a healthy shine. The natural texture at the ends highlights the high quality of the product.',
      es: 'Vista trasera de una peluca recta en un tono negro azabache profundo. Demuestra una lámina de cabello perfectamente uniforme, densidad en toda la longitud y un brillo saludable. La textura natural en las puntas resalta la alta calidad del producto.',
    },
  },
];