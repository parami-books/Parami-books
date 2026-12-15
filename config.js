// Configuración de Parami Books y enlaces de Amazon
const CONFIG = {
  brandName: "Parami Books",
  brandTagline: {
    es: "Libros para colorear <strong class='highlight-red'>bonitos</strong> y <strong class='highlight-blue'>sencillos</strong>, para regalarte <strong class='highlight-green'>calma</strong> y <strong class='highlight-purple'>desconexión</strong>.",
    en: "<strong class='highlight-red'>Cute</strong> and <strong class='highlight-blue'>easy</strong> coloring books, tailored to grant you <strong class='highlight-green'>calm</strong> and <strong class='highlight-purple'>peace</strong>."
  },
  socialLinks: {
    tiktok: "https://www.tiktok.com/@parami_records?is_from_webapp=1&sender_device=pc",
    instagram: "" // Enlace opcional
  },
  
  // Idioma inicial por defecto (es / en)
  defaultLanguage: "es",

  books: [
    {
    id: "sirenas",
    prefix: "sirenas",
    samplePages: 4,
    languages: {
    es: {
    title: "El reino submarino de las sirenas",
    subtitle: "Libro para colorear · 50 láminas mágicas",
    description: "Un reino bajo las olas. En el fondo del mar, las sirenas cultivan jardines de coral, exploran barcos hundidos y bailan en palacio. ¡Dale vida a su mundo con tus colores en 50 láminas mágicas de trazos gruesos y limpios (estilo Bold and Easy)!",
    coverImage: "sirenas_cover_es.jpg",
    asin: "B0HVW256RK"
    },
    en: {
    title: "The Underwater Kingdom of Mermaids",
    subtitle: "Coloring Book · 50 Magical Scenes",
    description: "A kingdom beneath the waves. Deep beneath the waves, mermaids tend coral gardens, explore sunken ships, and dance at the palace. Bring their world to life with 50 magical scenes featuring bold, clean lines (Bold and Easy style)!",
    coverImage: "sirenas_cover_en.jpg",
    asin: "B0HW66R2LM"
    }
    }
    },
    {
    id: "donde-viven-las-hadas",
    prefix: "donde_viven_las_hadas",
    samplePages: 4,
    languages: {
    es: {
    title: "Donde viven las hadas",
    subtitle: "Libro para colorear · 50 láminas mágicas",
    description: "Un pueblo diminuto, un mundo por colorear. Entre raíces y flores se esconde un pueblo de hadas: descubre sus casitas de setas, sus talleres y sus pequeñas aventuras en 50 láminas mágicas de trazos gruesos y limpios (estilo Bold and Easy) pensadas para relajarte y dar vida al bosque con tus colores.",
    coverImage: "donde_viven_las_hadas_cover_es.jpg",
    asin: "B0HTZWYFNW"
    }
    }
    },
    {
    id: "de-navidad-a-reyes",
    prefix: "de_navidad_a_reyes",
    samplePages: 4,
    languages: {
    es: {
    title: "De Navidad a Reyes: El regalo sin nombre",
    subtitle: "Un cuento para leer y colorear · Papá Noel y los Reyes Magos",
    description: "Acompaña a una niña en una mágica aventura navideña donde conocerá a Papá Noel, a los Reyes Magos y a sus fieles amigos. Un cuento lleno de ilusión, amistad y trabajo en equipo, con 50 preciosas ilustraciones para colorear (estilo Bold and Easy) y frases sencillas que guían la historia.",
    coverImage: "de_navidad_a_reyes_cover_es.jpg",
    asin: "B0HT536W8P"
    }
    }
    },
    {
    id: "cozy-coffee",
    prefix: "cozy_coffee",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Coffee",
    subtitle: "Libro para colorear · Cafeterías acogedoras y animales baristas",
    description: "¡Disfruta del aroma a café recién hecho y la calidez de un clásico diner vintage! Acompaña a simpáticos animalitos baristas y clientes en sus momentos de café favoritos: castores horneando cruasanes dorados, koalas apilando tazas con corazones, cervatillos leyendo junto a la ventana y cerditos camareros haciendo equilibrio con torres de café. Ilustraciones con trazos gruesos y limpios (estilo Bold and Easy), pensadas para relajarse y desconectar coloreando.",
    coverImage: "cozy_coffee_cover_es.jpg",
    asin: "B0HRR752SD"
    },
    en: {
    title: "Cozy Coffee",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Sip into the comforting aroma of fresh brews and warm retro diners! Join adorable animal baristas and café guests enjoying sweet moments: beaver bakers pulling golden croissants from the oven, koala baristas stacking cute heart mugs, little deer reading with a steaming cup by the window, and cheerful piglets balancing trays of coffee cups. Hand-drawn with bold, clean outlines designed for pure relaxation and cozy coloring.",
    coverImage: "cozy_coffee_cover_en.jpg",
    asin: "B0HRR752SD"
    }
    }
    },
    {
    id: "christmas-elves",
    prefix: "christmas_elves",
    samplePages: 4,
    languages: {
    es: {
    title: "Christmas Elves",
    subtitle: "Santa's Elf Workshop · Libro para colorear",
    description: "¡Descubre la magia del taller de Papá Noel en el Polo Norte! 50 encantadoras ilustraciones con simpáticos elfos fabricando juguetes, preparando el trineo, cuidando a los renos y viviendo aventuras en la nieve. Ilustraciones con trazos limpios pensadas para relajarse y celebrar la Navidad.",
    coverImage: "christmas_elves_cover.jpg",
    asin: "B0HMP2M3WH"
    },
    en: {
    title: "Christmas Elves",
    subtitle: "Santa's Elf Workshop · Coloring Book",
    description: "Step into the magical world of Santa's North Pole workshop! Featuring 50 delightful illustrations of cheerful elves crafting toys, caring for reindeer, sledding in the snow, and celebrating Christmas. Bold, clean outlines designed for joyful, stress-free coloring.",
    coverImage: "christmas_elves_cover.jpg",
    asin: "B0HMP2M3WH"
    }
    }
    },
    {
    id: "cozy-christmas-animals",
    prefix: "cozy_christmas_animals",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Christmas Animals",
    subtitle: "Libro para colorear · Animales acogedores en Navidad",
    description: "¡Siente la calidez y la magia de las fiestas! Acompaña a entrañables animalitos celebrando la Navidad en su pueblo nevado: ositos y conejitos decorando el árbol con guirnaldas, Papá Noel repartiendo regalos en chimeneas y madrigueras, perritos probándose su jersey navideño y alegres reuniones festivas. Ilustraciones con trazos gruesos y limpios (estilo Bold and Easy), ideales para relajarse coloreando junto al fuego.",
    coverImage: "cozy_christmas_animals_cover_es.jpg",
    asin: "B0HQY5GD76"
    },
    en: {
    title: "Cozy Christmas Animals",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Feel the warmth and festive joy of the holiday season! Join adorable animals in a snow-covered storybook town: bears and bunnies decorating the Christmas tree, Santa delivering gifts down cozy chimneys and burrow beds, little pups trying on warm holiday sweaters, and sweet winter celebrations. Hand-drawn with bold, clean outlines designed for pure festive relaxation.",
    coverImage: "cozy_christmas_animals_cover_en.jpg",
    asin: "B0HQY5GD76"
    }
    }
    },
    {
    id: "cozy-vikings",
    prefix: "cozy_vikings",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Vikings",
    subtitle: "Libro para colorear · 50 ilustraciones adorables",
    description: "¡Grandes aventuras con pequeños vikingos! Zarpa hacia un acogedor mundo invernal lleno de alegres vikingos, simpáticos animales y tiernas escenas cotidianas: relajándose en termas calientes, deslizándose en trineos-escudo, horneando pan y explorando cuevas mágicas de cristal. Con trazos gruesos y limpios (estilo Bold & Easy), ideales para relajarse y disfrutar coloreando.",
    coverImage: "cozy_vikings_cover_es.jpg",
    asin: "B0HP74DYP1"
    },
    en: {
    title: "Cozy Vikings",
    subtitle: "Bold & Easy Coloring Book · 50 Illustrations",
    description: "Big adventures, cozy little Vikings! Set sail for a snowy storybook world of cheerful Vikings, curious creatures, and everyday adventures: soaking in steaming hot springs, sledding on shields down snowy hills, baking fresh bread, and discovering magical crystal caves. Designed with bold, clean outlines for pure stress relief.",
    coverImage: "cozy_vikings_cover_en.jpg",
    asin: "B0HP74DYP1"
    }
    }
    },
    {
    id: "cozy-polar-animals",
    prefix: "cozy_polar",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Polar Animals",
    subtitle: "Libro para colorear · Animales polares y auroras boreales",
    description: "¡Abrígate para una tierna expedición polar bajo las auroras boreales! Descubre simpáticos osos polares, pingüinos, zorros árticos, búhos nivales y renos disfrutando del frío: patinando sobre hielo, compartiendo chocolate caliente frente a un iglú, paseando en trineo y observando las estrellas con telescopio. Ilustraciones adorables con trazos gruesos y limpios (estilo Bold and Easy) pensadas para relajarse.",
    coverImage: "cozy_polar_cover_es.jpg",
    asin: "B0HQ1T5RPJ"
    },
    en: {
    title: "Cozy Polar Animals",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Bundle up for an adorable Arctic adventure under the northern lights! Meet cheerful polar bears, baby penguins, arctic foxes, snowy owls, and reindeer enjoying cozy winter moments: ice skating across frozen lakes, sipping hot cocoa by an igloo, sledding through the snow, and stargazing through a telescope. Featuring bold, clean outlines designed for pure relaxation.",
    coverImage: "cozy_polar_cover_en.jpg",
    asin: "B0HQ1T5RPJ"
    }
    }
    },
    {
    id: "beneath-the-snow",
    prefix: "beneath_the_snow",
    samplePages: 3,
    comingSoon: true,
    languages: {
    es: {
    title: "Bajo la Nieve",
    subtitle: "Libro para colorear · Animales acogedores en invierno",
    description: "Sumérgete en la quietud del invierno con adorables animales del bosque que se refugian bajo la nieve. Ardillas, tejones, búhos y más comparten momentos de calidez y calma en sus acogedores hogares. Ilustraciones con trazos limpios y relajantes para disfrutar coloreando en los días más fríos del año.",
    coverImage: "beneath_the_snow_cover_es.jpg",
    asin: ""
    },
    en: {
    title: "Beneath the Snow",
    subtitle: "A Cozy Winter Coloring Book",
    description: "Dive into the stillness of winter with adorable woodland animals sheltering beneath the snow. Squirrels, badgers, owls and more share warm and cozy moments in their snug little homes. Clean, relaxing line art designed to help you unwind on the coldest days of the year.",
    coverImage: "beneath_the_snow_cover_en.jpg",
    asin: ""
    }
    }
    },
    {
    id: "cozy-fantasy",
    prefix: "cozy_fantasy",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Fantasy",
    subtitle: "Libro para colorear · Criaturas mágicas y bosques encantados",
    description: "¡Adéntrate en un reino de fantasía donde la magia y la ternura se encuentran! Acompaña a unicornios luminosos, hadas traviesas, gnomos jardineros, bebés dragón y simpáticos pegasos en sus aventuras cotidianas: regando cristales mágicos, compartiendo meriendas de fresas sobre nenúfares, chapoteando bajo arcoíris y recogiendo cestas de flores. Ilustraciones con trazos gruesos y limpios (estilo Bold and Easy), pensadas para relajarse y soñar despierto coloreando.",
    coverImage: "cozy_fantasy_cover_es.jpg",
    asin: "B0HQWCHQJP"
    },
    en: {
    title: "Cozy Fantasy",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Step into a magical fairytale world where wonder and sweetness come alive! Follow charming unicorns, playful flower fairies, crystal-gardening gnomes, baby dragons, and friendly little pegasi on whimsical adventures: watering magical crystals, sharing strawberry picnics on giant lily pads, splashing under rainbows, and delivering flower baskets. Hand-drawn with bold, clean outlines designed for pure relaxation and enchanting coloring.",
    coverImage: "cozy_fantasy_cover_en.jpg",
    asin: "B0HQWCHQJP"
    }
    }
    },
    {
    id: "cozy-patchwork",
    prefix: "cozy_patchwork",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Patchwork",
    subtitle: "Libro para colorear · Muñecos de tela y amigos de retales",
    description: "¡Entra en un mágico y entrañable mundo hecho de retales, botones y puntadas de amor! Descubre tiernas muñequitas de trapo, conejitos cosidos con parches, ositos de peluche y pequeños monstruos amistosos viviendo dulces aventuras: tendiendo bufandas al sol, viajando en trenes de juguete, arreglándose con hilo y aguja, y mirando la luna con telescopio. Ilustraciones adorables con trazos gruesos y limpios (estilo Bold and Easy), pensadas para relajarse y desconectar coloreando.",
    coverImage: "cozy_patchwork_cover_es.jpg",
    asin: "B0HPZCBV1D"
    },
    en: {
    title: "Cozy Patchwork",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Step into an enchanting storybook realm made of stitched patches, cute buttons, and cozy friendship! Meet charming ragdolls, patched bunnies, friendly plush monsters, and cuddly teddy bears on sweet everyday adventures: hanging laundry in sunny cottage gardens, riding little toy trains, mending patches with needle and thread, and stargazing under the moon. Hand-drawn with bold, clean outlines designed for pure relaxation and joyful coloring.",
    coverImage: "cozy_patchwork_cover_en.jpg",
    asin: "B0HPZCBV1D"
    }
    }
    },
    {
    id: "cozy-halloween",
    prefix: "cozy_halloween",
    samplePages: 5,
    languages: {
    es: {
    title: "Cozy Halloween",
    subtitle: "Libro para colorear",
    description: "¡Celebra el otoño y Halloween con un toque tierno y acogedor! Descubre divertidas escenas de monstruos clásicos en versión chibi: el vampirito, la momia, brujitas, hombres lobo, fantasmas y simpáticos iconos del terror compartiendo calabazas, dulces y bebidas calientes. Ilustraciones con trazos limpios pensadas para relajarse y disfrutar coloreando.",
    coverImage: "cozy_halloween_cover_es.jpg",
    asin: "B0HLX7LH8V"
    },
    en: {
    title: "Cozy Halloween",
    subtitle: "Bold & Easy Coloring Book",
    description: "Celebrate the cozy magic of spooky season! Step into a whimsical autumn world filled with adorable chibi monsters, friendly ghosts, little vampires, mummies, and sweet witches enjoying pumpkin treats and warm drinks. Features bold, clean outlines designed for relaxing, stress-free coloring.",
    coverImage: "cozy_halloween_cover_en.jpg",
    asin: "B0HLX7LH8V"
    }
    }
    },
    {
    id: "cozy-gnomes",
    prefix: "gnomes",
    languages: {
    es: {
    title: "Duendes y Gnomos Cozy en Otoño",
    subtitle: "Libro para colorear",
    description: "Adéntrate en una aldea mágica de otoño llena de gnomos simpáticos, duendecillos, calabazas y momentos acogedores. Con trazos limpios y gruesos pensados para relajarte y disfrutar coloreando.",
    coverImage: "gnomes_cover_es.jpg",
    asin: "B0HLWYGTFR"
    },
    en: {
    title: "Gnomes & Elves: Cozy Autumn",
    subtitle: "Bold & Easy Coloring Book",
    description: "Step into a magical autumn village full of cute gnomes, playful elves, pumpkins, and cozy fall adventures! Designed with bold, clean outlines perfect for stress-free coloring with markers.",
    coverImage: "gnomes_cover_en.jpg",
    asin: "B0HLWYGTFR"
    }
    }
    },
    {
    id: "cozy-animals-work",
    prefix: "cozy_work",
    samplePages: 3,
    languages: {
    es: {
    title: "Animales Cozy con Oficios",
    subtitle: "Libro para colorear",
    description: "Descubre una entrañable aldea donde adorables animalitos disfrutan de sus divertidos oficios: zorritos panaderos, osos carpinteros, nutrias floristas y artesanos. Diseñado con trazos limpios y definidos para pintar sin estrés y despertar tu creatividad.",
    coverImage: "cozy_work_cover_es.jpg",
    asin: "B0HMMMD3ST"
    },
    en: {
    title: "Cozy Animals at Work",
    subtitle: "A Coloring Book",
    description: "Step into a bustling storybook town full of adorable animals working cheerful jobs: baker foxes, carpenter bears, florist otters, and master builders! Featuring bold, clean outlines designed for relaxing, stress-free coloring.",
    coverImage: "cozy_work_cover_en.jpg",
    asin: "B0HMMMD3ST"
    }
    }
    },
    {
    id: "cozy-animals-space",
    prefix: "cozy_space",
    samplePages: 4,
    languages: {
    es: {
    title: "Cozy Animals in Space",
    subtitle: "Animales Cozy en el Espacio · Libro para colorear",
    description: "¡Despega hacia una aventura galáctica adorable! Descubre tiernos animalitos astronautas explorando el cosmos: conejitos y osos recolectando rocas lunares, nutrias cocinando en gravedad cero, mapaches reparando robots y simpáticos conejos en invernaderos espaciales. Ilustraciones con trazos gruesos y limpios (Bold & Easy) pensadas para relajarse y disfrutar coloreando.",
    coverImage: "cozy_space_cover_es.jpg",
    asin: "B0HS533SG7"
    },
    en: {
    title: "Cozy Animals in Space",
    subtitle: "A Bold & Easy Coloring Book",
    description: "Blast off into an adorable cosmic adventure! Follow cheerful animal astronauts exploring the stars: bunnies and bears collecting moon rocks, otters flipping pancakes in zero gravity, raccoons repairing space robots, and cosmic bunny gardeners. Designed with clean, bold outlines for pure, stress-free coloring.",
    coverImage: "cozy_space_cover_en.jpg",
    asin: "B0HS533SG7"
    }
    }
    },
    {
    id: "baby-animals",
    prefix: "baby_animals",
    samplePages: 4,
    languages: {
    es: {
    title: "Animales Bebés",
    subtitle: "Smiling Animals · Vol. 3",
    description: "¡Pequeños animales, grandes aventuras! Conoce a 40 adorables crías en escenas divertidas para colorear e imaginar: pangolines, ornitorrincos, quokkas y ajolotes. Diseñado con trazos limpios y simpáticos.",
    coverImage: "baby_animals_cover_es.jpg",
    asin: "B0HM6XBMCV"
    },
    en: {
    title: "Baby Animals",
    subtitle: "Smiling Animals · Vol. 3",
    description: "Big smiles, little adventures! Meet 40 adorable baby animals in playful scenes made for coloring and imagination: baby pangolins, platypuses, quokkas, and axolotls. Designed with clean lines for fun, stress-free coloring.",
    coverImage: "baby_animals_cover_en.jpg",
    asin: "B0HM6XBMCV"
    }
    }
    },
    {
    id: "jdm-nights",
    prefix: "jdm_nights",
    languages: {
    es: {
    title: "JDM Nights",
    subtitle: "Libro para colorear · Coches, cultura y estilo de vida",
    description: "Adéntrate en la fascinante cultura automovilística japonesa bajo las luces de neón de Tokio: Skylines GT-R R34, Lancers Evolution IX, Toyota Supra A80 derrapando en puertos de montaña y Celicas de rally. Con ilustraciones hiperdetalladas que capturan la esencia del tuning, las autopistas Shuto y el espíritu JDM.",
    coverImage: "jdm_nights_cover_es.jpg",
    asin: "B0HNHLK7G4"
    },
    en: {
    title: "JDM Nights",
    subtitle: "Coloring Book · Cars, Culture & Lifestyle",
    description: "Immerse yourself in legendary Japanese car culture under Tokyo's neon glow: Skyline GT-R R34, Lancer Evolution IX, Toyota Supra A80 touge drifters, and Celica rally machines! Packed with high-octane, intricately detailed illustrations capturing the heart of JDM tuning and midnight highway runs.",
    coverImage: "jdm_nights_cover_en.jpg",
    asin: "B0HNHLK7G4"
    }
    }
    },
    {
    id: "muscle-cars",
    prefix: "muscle_cars",
    languages: {
    es: {
    title: "American Muscle Cars",
    subtitle: "Libro para colorear",
    description: "Siente la potencia y la adrenalina de los legendarios deportivos clásicos americanos: Mustangs GT500, Camaros SS, Chevelles y bólidos de aceleración en la Ruta 66 y Hollywood. Con ilustraciones dinámicas y detalladas listas para cobrar vida con tus colores.",
    coverImage: "muscle_cars_cover_es.jpg",
    asin: "B0HP7ZMCNR"
    },
    en: {
    title: "American Muscle Cars",
    subtitle: "Coloring Book",
    description: "Feel the raw power and timeless attitude of iconic American muscle cars: Shelby GT500 Mustangs, Camaro SS, Chevelles, and drag strip legends roaring down Route 66 and Hollywood Blvd! Featuring bold, high-octane illustrations ready to color.",
    coverImage: "muscle_cars_cover_en.jpg",
    asin: "B0HP7ZMCNR"
    }
    }
    },
    {
    id: "mandalas-flowers",
    prefix: "mandalas",
    languages: {
    es: {
    title: "Mandalas y Flores",
    subtitle: "Libro para colorear",
    description: "Relaja tu mente con hermosos patrones simétricos y flores sencillas. Sus trazos limpios y contornos extra gruesos hacen que pintar sea una experiencia relajante y libre de frustraciones, ideal para desconectar al final del día.",
    asin: "B0HBHJNFZM"
    },
    en: {
    title: "Mandalas & Flowers",
    subtitle: "Bold & Easy Coloring Book",
    description: "Unwind with delightful symmetrical designs and uncomplicated florals. Hand-drawn with bold, heavy outlines, this page is perfect for stress relief, practicing mindfulness, and coloring with markers or gel pens.",
    asin: "B0GVB26115"
    }
    }
    },
    {
    id: "smiling-animals",
    prefix: "animals",
    languages: {
    es: {
    title: "Animalitos Adorables",
    subtitle: "Libro para colorear",
    description: "¡Colorear debe ser divertido y fácil! Disfruta de una adorable colección de perritos felices, gatitos tiernos y animalitos acogedores. Diseñado con trazos extra gruesos y limpios para mantener tus rotuladores dentro de las líneas.",
    coverImage: "animals_cover_es.png",
    asin: "B0HCP7343R"
    },
    en: {
    title: "Smiling Animals",
    subtitle: "Bold & Easy Coloring Book",
    description: "Coloring should be fun and easy! Enjoy a lovable collection of happy puppies, cute kittens, and cozy animals. Designed with thick, clean outlines to keep your markers inside the lines and bring pure joy.",
    asin: "B0GVKCPFC6"
    }
    }
    },
    {
    id: "cozy-witch",
    prefix: "cozy",
    languages: {
    es: {
    title: "Magia Cozy",
    subtitle: "Libro para colorear",
    description: "Entra en un mundo de magia acogedora, té caliente y tranquilas estancias de brujas. Con trazos limpios, gruesos y fáciles de colorear, ofrece la experiencia perfecta para descansar y desconectar.",
    coverImage: "cozy_cover_es.png",
    asin: "B0HFK37VT5"
    },
    en: {
    title: "Cozy Witch",
    subtitle: "Bold & Easy Coloring Book",
    description: "Step into a world of cozy magic, warm tea, and peaceful witchy rooms! Featuring bold, easy-to-color lines and charming magical scenes, this book offers a delightful escape into aesthetic spaces.",
    coverImage: "cozy_cover_en.png",
    asin: "B0HCYN5K71"
    }
    }
    },
    {
    id: "mandalas-3d",
    prefix: "mandalas_3d",
    samplePages: 4,
    languages: {
    es: {
    title: "Mándalas Geométricos 3D",
    subtitle: "Libro para colorear",
    description: "Descubre una colección de mándalas geométricos en 3D pensados para disfrutar del color y la creatividad. Diseños inspirados en cubos, formas isométricas y composiciones simétricas con líneas claras.",
    coverImage: "mandalas_3d_cover_es.jpg",
    asin: "B0HDD9TJGN"
    },
    en: {
    title: "3D Geometric Mandalas",
    subtitle: "Bold & Easy Coloring Book",
    description: "Discover a collection of 3D geometric mandalas designed to unleash your creativity. Featuring designs inspired by cubes, isometric shapes, and bold optical illusions.",
    coverImage: "mandalas_3d_cover_en.jpg",
    asin: "B0HDWYV8WN"
    }
    }
    },
    {
    id: "cozy-animals",
    prefix: "cozy_animals",
    languages: {
    es: {
    title: "Animales Cozy Haciendo Cosas",
    subtitle: "40 escenas divertidas para colorear",
    description: "Disfruta de una adorable colección de animales en situaciones cotidianas y divertidas: tomando café, leyendo, horneando galletas y viviendo momentos acogedores. Diseñado con trazos extra gruesos y limpios.",
    coverImage: "cozy_animals_cover_es.png",
    asin: "B0HFB5FJ5J"
    },
    en: {
    title: "Cozy Animals Doing Things",
    subtitle: "40 Fun Scenes Coloring Book",
    description: "Enjoy a lovable collection of cozy animals doing fun everyday things: drinking coffee, reading, baking cookies, and living their best cozy life! Designed with extra thick, clean lines.",
    coverImage: "cozy_animals_cover_en.png",
    asin: "B0HFGQSCKP"
    }
    }
    },
    {
    id: "cozy-fairies",
    prefix: "fairies",
    languages: {
    es: {
    title: "Hadas Cozy",
    subtitle: "40 escenas mágicas para colorear",
    description: "Adéntrate en un bosque encantado lleno de pequeñas hadas adorables, casitas de setas, desayunos en el jardín y momentos mágicos. Con trazos limpios y extra gruesos ideales para colorear y desconectar del estrés.",
    coverImage: "fairies_cover_es.png",
    asin: "B0HFKK8CMQ"
    },
    en: {
    title: "Cozy Fairy",
    subtitle: "Bold & Easy Coloring Book",
    description: "Step into an enchanted fairytale forest filled with adorable little fairies, mushroom cottages, garden picnics, and cozy moments! Features bold, clean outlines designed for stress-free coloring with markers.",
    coverImage: "fairies_cover_en.png",
    asin: "B0HGC8PX3K"
    }
    }
    },
    {
    id: "alma-salvaje",
    prefix: "alma_salvaje",
    languages: {
    es: {
    title: "Alma Salvaje: 40 Mandalas de Animales",
    subtitle: "Libro para colorear",
    description: "Explora la fuerza y belleza del reino animal a través de 40 mándalas detallados de leones, tortugas, iguanas y criaturas salvajes. Diseñados con trazos limpios para regalarte calma, concentración y desconexión.",
    coverImage: "alma_salvaje_cover_es.jpg",
    asin: "B0HKVCNJ3Z"
    },
    en: {
    title: "Wild Soul: 40 Animal Mandalas",
    subtitle: "Coloring Book",
    description: "Explore the power and beauty of the animal kingdom with 40 detailed mandalas featuring lions, turtles, iguanas, and wild creatures. Designed with clean lines for relaxation and stress relief.",
    coverImage: "alma_salvaje_cover_en.jpg",
    asin: "B0HKY9PSLN"
    }
    }
    },
    {
    id: "mandala-dragons",
    prefix: "dragons",
    languages: {
    es: {
    title: "Dragones Mandala",
    subtitle: "Libro para colorear",
    description: "Descubre el poder y la belleza de 40 majestuosos dragones mandala: dragones de cristal, criaturas celestiales, dragones de bosque y orientales. Diseñados con trazos limpios para regalarte calma, creatividad y desconexión.",
    coverImage: "dragons_cover_es.jpg",
    comingSoon: true
    },
    en: {
    title: "Mandala Dragons",
    subtitle: "Coloring Book",
    description: "Explore the power and beauty of 40 magnificent mandala dragons: ice dragons, crystal beasts, celestial wyrms, and legendary guardians. Featuring clean outlines designed for deep focus and stress relief.",
    coverImage: "dragons_cover_en.jpg",
    comingSoon: true
    }
    }
    },
    {
    id: "cozy-dragons",
    prefix: "cozy_dragons",
    languages: {
    es: {
    title: "Dragones Cozy",
    subtitle: "Libro para colorear",
    description: "Adéntrate en un reino mágico y acogedor habitado por 40 adorables dragoncitos en escenas de fantasía: jugando entre setas gigantes, explorando puentes de madera con tortugas y volando bajo la luz de las estrellas. Diseñado con trazos limpios para regalarte calma y diversión.",
    coverImage: "cozy_dragons_cover_es.jpg",
    comingSoon: true
    },
    en: {
    title: "Cozy Dragons",
    subtitle: "Coloring Book",
    description: "Step into an enchanting fairytale realm filled with 40 adorable baby dragons in cozy magical scenes: playing among giant mushrooms, making friends with woodland turtles, and soaring across starry skies! Features clean, bold outlines perfect for relaxing coloring.",
    coverImage: "cozy_dragons_cover_en.jpg",
    comingSoon: true
    }
    }
    },
    {
    id: "formula-1",
    prefix: "formula1",
    samplePages: 4,
    languages: {
    es: {
    title: "Fórmula 1: Coches y Circuitos Históricos",
    subtitle: "Libro para colorear",
    description: "Revive la época dorada del automovilismo con las mayores leyendas de la F1 y sus monoplazas míticos: el Renault R25 de Fernando Alonso en Imola, el Ferrari F2004 de Schumacher en Monza, el McLaren MP4/4 de Ayrton Senna en Suzuka y el Ferrari 312T de Niki Lauda en Mónaco. Ilustraciones detalladas con trazados de circuitos y firmas de pilotos para colorear pura velocidad.",
    coverImage: "formula1_cover_es.jpg",
    comingSoon: true
    },
    en: {
    title: "Formula 1: Historic Cars and Circuits",
    subtitle: "Coloring Book",
    description: "Relive the golden eras of motorsport with legendary F1 icons and their championship machines: Fernando Alonso's Renault R25 at Imola, Michael Schumacher's Ferrari F2004 at Monza, Ayrton Senna's McLaren MP4/4 at Suzuka, and Niki Lauda's Ferrari 312T at Monaco. Featuring authentic circuit layouts and driver signatures ready to color.",
    coverImage: "formula1_cover_en.jpg",
    comingSoon: true
    }
    }
    }
  ]
};



