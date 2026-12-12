/* ═══════════════════════════════════════════════════════════════
   MARVEL · CRONOLOGÍA MULTIVERSAL & S.H.I.E.L.D.
   Base de datos local (141 títulos) + persistencia en localStorage
   Orden cronológico aproximado según la línea temporal oficial UCM
   ═══════════════════════════════════════════════════════════════ */

const UNIS = {
    ucm: { label: 'UCM', color: '#e62429', g: 'linear-gradient(155deg,#4a0d12,#b0121d 52%,#ff7a45)' },
    shield: { label: 'AoS / Agent Carter', color: '#22d3ee', g: 'linear-gradient(155deg,#06283a,#0e7490 52%,#67e8f9)' },
    defenders: { label: 'Daredevil & Defenders', color: '#ff7849', g: 'linear-gradient(155deg,#33100a,#a6361b 52%,#ffb27a)' },
    xmen: { label: 'X-Men', color: '#fbbf24', g: 'linear-gradient(155deg,#33250a,#a17a06 52%,#ffd76a)' },
    ff: { label: '4 Fantásticos', color: '#60a5fa', g: 'linear-gradient(155deg,#0a2244,#1d4ed8 52%,#7cc4ff)' },
    sony: { label: 'Spider-Verse & Sony', color: '#f472b6', g: 'linear-gradient(155deg,#330a26,#be185d 52%,#ff9ecf)' },
    legacy: { label: 'Legacy Classics', color: '#d6b370', g: 'linear-gradient(155deg,#241a0c,#8a6a2f 52%,#ecd39a)' }
};
const TIPOS = {
    pelicula: { label: 'Película', ico: '🎬' }, serie: { label: 'Serie', ico: '📺' },
    especial: { label: 'Especial', ico: '⭐' }, corto: { label: 'Corto', ico: '🎞️' }, animacion: { label: 'Animación', ico: '✨' }
};

/* ─────────────── BASE DE DATOS ───────────────
   tipo: pelicula|serie|especial|corto|animacion
   cr: posición cronológica · eh: época de historia · fe: estreno
   prox: estreno futuro (no cuenta en el progreso)                */
const DB = [

    /* ══════════ UCM · SAGA DEL INFINITO ══════════ */
    {
        id: 'cap1', t: 'Capitán América: El primer vengador', tipo: 'pelicula', uni: 'ucm', cr: 10, eh: '1943–1945', fe: '2011-07-22',
        sin: 'Steve Rogers, un joven frailucho, se transforma en supersoldado para luchar contra HYDRA en la II Guerra Mundial.',
        ctx: 'Primera película de época del UCM: presenta el Teseracto y la semilla de S.H.I.E.L.D.',
        con: 'El Teseracto llega a Los Vengadores; Peggy funda S.H.I.E.L.D. (Agent Carter); el Cráneo Rojo acaba en Vormir (Infinity War).',
        per: ['Steve Rogers', 'Peggy Carter', 'Cráneo Rojo', 'Bucky Barnes', 'Howard Stark']
    },
    {
        id: 'cm1', t: 'Capitana Marvel', tipo: 'pelicula', uni: 'ucm', cr: 30, eh: '1995', fe: '2019-03-08',
        sin: 'Carol Danvers cae en la Tierra en plena guerra Kree-Skrull y descubre su pasado como piloto.',
        ctx: 'Primer salto a los 90: presenta a Nick Fury joven y a los Skrulls.',
        con: 'Germen de la Iniciativa Vengadores; enlaza con Endgame, The Marvels e Invasión Secreta.',
        per: ['Carol Danvers', 'Nick Fury', 'Yon-Rogg', 'Talos', 'Maria Rambeau', 'Goose']
    },
    {
        id: 'im1', t: 'Iron Man', tipo: 'pelicula', uni: 'ucm', cr: 40, eh: '2008–2010', fe: '2008-05-02',
        sin: 'Tony Stark, capturado en Afganistán, construye una armadura para escapar y se convierte en Iron Man.',
        ctx: 'La película que lo empezó todo. Post-créditos: Fury habla de la «Iniciativa Vengadores».',
        con: 'Origen del UCM; Stark Industries y el reactor atraviesan toda la saga.',
        per: ['Tony Stark', 'Pepper Potts', 'Rhodey', 'Obadiah Stane', 'Yinsen']
    },
    {
        id: 'ih1', t: 'El increíble Hulk', tipo: 'pelicula', uni: 'ucm', cr: 50, eh: '2010', fe: '2008-06-13',
        sin: 'Bruce Banner huye del ejército buscando una cura mientras Abominación emerge en Harlem.',
        ctx: 'Único film con Edward Norton; transcurre en paralelo a Iron Man 2.',
        con: 'Blonsky regresa en Shang-Chi; el general Ross vuelve en Capitán América: Un nuevo mundo.',
        per: ['Bruce Banner', 'Betty Ross', 'Emil Blonsky', 'Thunderbolt Ross']
    },
    {
        id: 'im2', t: 'Iron Man 2', tipo: 'pelicula', uni: 'ucm', cr: 60, eh: '2010–2011', fe: '2010-05-07',
        sin: 'Tony lidia con el envenenamiento del paladio mientras Whiplash busca venganza.',
        ctx: 'Debut de Viuda Negra y War Machine.',
        con: 'Post-créditos: el martillo de Thor; la Expo Stark conecta con Spider-Man: Homecoming.',
        per: ['Tony Stark', 'Natasha Romanoff', 'Rhodey', 'Whiplash', 'Justin Hammer']
    },
    {
        id: 'th1', t: 'Thor', tipo: 'pelicula', uni: 'ucm', cr: 70, eh: '2011', fe: '2011-05-06',
        sin: 'Thor es desterrado a la Tierra y Loki conspira por el trono de Asgard.',
        ctx: 'Abre el lado cósmico/místico del UCM.',
        con: 'Selvig y el Teseracto llevan directo a Los Vengadores.',
        per: ['Thor', 'Loki', 'Jane Foster', 'Odín', 'Heimdall']
    },
    {
        id: 'av1', t: 'Los Vengadores', tipo: 'pelicula', uni: 'ucm', cr: 80, eh: '2012', fe: '2012-05-04',
        sin: 'Loki invade Nueva York con el ejército Chitauri y los Vengadores se reúnen por primera vez.',
        ctx: 'El primer gran evento; la Batalla de Nueva York se cita durante una década.',
        con: 'Post-créditos: Thanos. Referenciada en AoS, Netflix y Homecoming (Damage Control).',
        per: ['Tony Stark', 'Steve Rogers', 'Thor', 'Natasha', 'Clint', 'Hulk', 'Fury', 'Loki']
    },
    {
        id: 'im3', t: 'Iron Man 3', tipo: 'pelicula', uni: 'ucm', cr: 90, eh: '2012', fe: '2013-05-03',
        sin: 'Tony, con estrés post-Batalla de Nueva York, se enfrenta al Mandarín y a Extremis.',
        ctx: 'Cierra la trilogía de Stark en solitario.',
        con: 'Trevor Slattery y los Diez Anillos llevan a Shang-Chi; Killian y Extremis reaparecen en el UCM.',
        per: ['Tony Stark', 'Pepper Potts', 'Killian', 'Trevor Slattery', 'Happy']
    },
    {
        id: 'dw1', t: 'Thor: El mundo oscuro', tipo: 'pelicula', uni: 'ucm', cr: 100, eh: '2013', fe: '2013-11-08',
        sin: 'Los Elfos Oscuros buscan el Éter y Jane Foster queda en medio.',
        ctx: 'Presenta las Gemas del Infinito con nombre y apellido (Realidad).',
        con: 'La Gema acaba en Knowhere; clave en el atraco temporal de Endgame (2013).',
        per: ['Thor', 'Loki', 'Jane Foster', 'Malekith', 'Frigga']
    },
    {
        id: 'ws1', t: 'Capitán América: El soldado de invierno', tipo: 'pelicula', uni: 'ucm', cr: 110, eh: '2014', fe: '2014-04-04',
        sin: 'S.H.I.E.L.D. cae infiltrada por HYDRA y el Soldado de Invierno resulta ser Bucky.',
        ctx: 'El giro que redefine el UCM y la serie de Agents of S.H.I.E.L.D.',
        con: 'Nace Falcon; la caída de S.H.I.E.L.D. vertebra AoS T1-T2.',
        per: ['Steve Rogers', 'Natasha', 'Sam Wilson', 'Bucky', 'Nick Fury', 'Pierce']
    },
    {
        id: 'g1', t: 'Guardianes de la Galaxia', tipo: 'pelicula', uni: 'ucm', cr: 120, eh: '2014', fe: '2014-08-01',
        sin: 'Star-Lord y unos forajidos cósmicos plantan cara a Ronan por el Orbe.',
        ctx: 'Abre el cosmos UCM con humor y corazón.',
        con: 'La Gema del Poder y Thanos conducen a Infinity War.',
        per: ['Peter Quill', 'Gamora', 'Drax', 'Rocket', 'Groot', 'Thanos']
    },
    {
        id: 'g2', t: 'Guardianes de la Galaxia vol. 2', tipo: 'pelicula', uni: 'ucm', cr: 125, eh: '2014', fe: '2017-05-05',
        sin: 'Quill descubre que su padre es Ego, un Celestial vivo.',
        ctx: 'Secuencia directa: transcurre meses después del vol. 1.',
        con: 'Siembra a Adam Warlock y el trasfondo de Guardianes vol. 3.',
        per: ['Peter Quill', 'Yondu', 'Ego', 'Mantis', 'Nebula', 'Rocket']
    },
    {
        id: 'aou', t: 'Vengadores: La era de Ultron', tipo: 'pelicula', uni: 'ucm', cr: 140, eh: '2015', fe: '2015-05-01',
        sin: 'Tony crea a Ultron para proteger el mundo y acaba desatándolo sobre Sokovia.',
        ctx: 'Nacen Visión y los gemelos Maximoff.',
        con: 'Los Acuerdos de Sokovia (Civil War) nacen aquí; Utron inspira ¿Qué pasaría si…?.',
        per: ['Tony Stark', 'Steve Rogers', 'Ultron', 'Wanda', 'Pietro', 'Visión', 'Fury']
    },
    {
        id: 'am1', t: 'Ant-Man', tipo: 'pelicula', uni: 'ucm', cr: 145, eh: '2015', fe: '2015-07-17',
        sin: 'Scott Lang roba el traje de Hank Pym y se convierte en el nuevo Ant-Man.',
        ctx: 'El golpe maestro antes de la guerra civil heroica.',
        con: 'El Reino Cuántico es la llave de Endgame y Quantumanía.',
        per: ['Scott Lang', 'Hope van Dyne', 'Hank Pym', 'Darren Cross']
    },
    {
        id: 'cw1', t: 'Capitán América: Civil War', tipo: 'pelicula', uni: 'ucm', cr: 170, eh: '2016', fe: '2016-05-06',
        sin: 'Los Acuerdos de Sokovia parten a los Vengadores: Team Cap contra Team Iron Man.',
        ctx: 'Debut UCM de Black Panther y Spider-Man.',
        con: 'Todo el UCM posterior arranca de esta fractura.',
        per: ['Steve Rogers', 'Tony Stark', 'Zemo', 'Bucky', 'T\u2019Challa', 'Peter Parker']
    },
    {
        id: 'bw1', t: 'Viuda Negra', tipo: 'pelicula', uni: 'ucm', cr: 172, eh: '2016', fe: '2021-07-09',
        sin: 'Natasha, fugitiva tras Civil War, ajusta cuentas con el Cuarto Rojo y Taskmaster.',
        ctx: 'Precuela tardía ambientada justo después de Civil War.',
        con: 'Post-créditos: Yelena mira hacia Hawkeye.',
        per: ['Natasha Romanoff', 'Yelena', 'Red Guardian', 'Melina', 'Taskmaster']
    },
    {
        id: 'bp1', t: 'Black Panther', tipo: 'pelicula', uni: 'ucm', cr: 175, eh: '2016–2017', fe: '2018-02-16',
        sin: 'T\u2019Challa regresa a Wakanda y Killmonger disputa el trono.',
        ctx: 'Fenómeno cultural; un mes después de Civil War.',
        con: 'El vibranium y post-créditos enlazan con Infinity War.',
        per: ['T\u2019Challa', 'Killmonger', 'Shuri', 'Nakia', 'Okoye']
    },
    {
        id: 'hom', t: 'Spider-Man: Homecoming', tipo: 'pelicula', uni: 'ucm', cr: 180, eh: '2016–2017', fe: '2017-07-07',
        sin: 'Peter Parker intenta equilibrar el instituto con la caza del Buitre.',
        ctx: 'Damage Control limpia la Batalla de Nueva York: de ahí sale el villano.',
        con: 'Stark como mentor; prepara Lejos de casa y el resto de la trilogía.',
        per: ['Peter Parker', 'MJ', 'Ned', 'El Buitre', 'Tony Stark', 'Happy']
    },
    {
        id: 'ds1', t: 'Doctor Strange', tipo: 'pelicula', uni: 'ucm', cr: 183, eh: '2016–2017', fe: '2016-11-04',
        sin: 'Un cirujano arrogante se convierte en Hechicero Supremo tras perder sus manos.',
        ctx: 'Introduce la magia y la Gema del Tiempo.',
        con: 'Post-créditos con Thor rumbo a Ragnarok; el multiverso nace conceptualmente aquí.',
        per: ['Stephen Strange', 'Anciana', 'Mordo', 'Wong', 'Kaecilius']
    },
    {
        id: 'rag', t: 'Thor: Ragnarok', tipo: 'pelicula', uni: 'ucm', cr: 190, eh: '2017', fe: '2017-11-03',
        sin: 'Hela destruye el martillo y Asgard; Thor acaba de gladiador con Hulk.',
        ctx: 'Reinvención cómica de Thor con Taika Waititi.',
        con: 'La escena post-créditos (nave de Thanos) es el prólogo de Infinity War.',
        per: ['Thor', 'Hulk', 'Loki', 'Hela', 'Valkiria', 'Grandmaster']
    },
    {
        id: 'amw', t: 'Ant-Man y la Avispa', tipo: 'pelicula', uni: 'ucm', cr: 192, eh: '2017–2018', fe: '2018-07-06',
        sin: 'Scott y Hope rescatan a Janet van Dyne del Reino Cuántico.',
        ctx: 'Ocurre en paralelo a Infinity War: el chasquido sorprende a los protagonistas.',
        con: 'El Reino Cuántico se convierte en la salida de Endgame.',
        per: ['Scott Lang', 'Hope', 'Janet van Dyne', 'Ghost', 'Sonny Burch']
    },
    {
        id: 'iw', t: 'Vengadores: Infinity War', tipo: 'pelicula', uni: 'ucm', cr: 195, eh: '2018', fe: '2018-04-27',
        sin: 'Thanos reúne las seis Gemas del Infinito y borra la mitad de la vida.',
        ctx: 'El evento culminante de la Saga del Infinito.',
        con: 'El chasquido define AoS T5-T7, Endgame y toda la Fase 4.',
        per: ['Thanos', 'Tony Stark', 'Thor', 'Strange', 'Gamora', 'Wanda', 'Visión']
    },
    {
        id: 'eg', t: 'Vengadores: Endgame', tipo: 'pelicula', uni: 'ucm', cr: 200, eh: '2018–2023', fe: '2019-04-26',
        sin: 'Los Vengadores atracan el tiempo para deshacer el chasquido y enfrentan a Thanos en la batalla final.',
        ctx: 'Cierre épico de 22 películas; sacrificio de Iron Man.',
        con: 'La variante Loki capturada por la TVA nace aquí (Loki T1).',
        per: ['Tony Stark', 'Steve Rogers', 'Thor', 'Natasha', 'Clint', 'Scott', 'Nebula']
    },

    /* ══════════ UCM · SAGA DEL MULTIVERSO ══════════ */
    {
        id: 'wv', t: 'WandaVision', tipo: 'serie', uni: 'ucm', cr: 210, eh: '2023', fe: '2021-01-15', tem: 1, ep: 9,
        sin: 'Wanda crea una burbuja de sitcom sobre Westview con Visión dentro.',
        ctx: 'Primera serie Disney+ del UCM; experimento formal por décadas televisivas.',
        con: 'Visión Blanco → Vision Quest; Agatha → spin-off; Monica → The Marvels.',
        per: ['Wanda Maximoff', 'Visión', 'Agatha Harkness', 'Monica Rambeau', 'Darcy', 'Hayward']
    },
    {
        id: 'lk1', t: 'Loki · Temporada 1', tipo: 'serie', uni: 'ucm', cr: 212, eh: 'Fuera del tiempo (TVA)', fe: '2021-06-09', tem: 1, ep: 6,
        sin: 'La variante de Loki es capturada por la TVA y descubre quién gobierna el tiempo.',
        ctx: 'Serie bisagra: explica las ramas temporales y a Quien Permanece.',
        con: 'Abre oficialmente la Saga del Multiverso.',
        per: ['Loki', 'Sylvie', 'Mobius', 'Renslayer', 'Quien Permanece']
    },
    {
        id: 'wi1', t: '¿Qué pasaría si…? · Temporada 1', tipo: 'animacion', uni: 'ucm', cr: 214, eh: 'Multiverso', fe: '2021-08-11', tem: 1, ep: 9,
        sin: 'El Vigilante narra realidades alternativas del UCM.',
        ctx: 'Antología animada; introduce a la Capitana Carter y los zombis Marvel.',
        con: 'Su capítulo de zombis genera la serie Marvel Zombies.',
        per: ['El Vigilante', 'Capitana Carter', 'Star-Lord T\u2019Challa', 'Strange Supremo']
    },
    {
        id: 'fws', t: 'Halcón y el Soldado de Invierno', tipo: 'serie', uni: 'ucm', cr: 216, eh: '2024', fe: '2021-03-19', tem: 1, ep: 6,
        sin: 'Sam Wilson decide si tomar el escudo mientras los Flag Smashers golpean.',
        ctx: 'Explora el mundo tras el Blip y el GRC.',
        con: 'John Walker → Thunderbolts*; Sharon → el poder en Madripoor.',
        per: ['Sam Wilson', 'Bucky', 'Zemo', 'John Walker', 'Sharon Carter']
    },
    {
        id: 'sc', t: 'Shang-Chi y la leyenda de los Diez Anillos', tipo: 'pelicula', uni: 'ucm', cr: 218, eh: '2024', fe: '2021-09-03',
        sin: 'Shang-Chi enfrenta a su padre Wenwu y al origen de los Diez Anillos.',
        ctx: 'Primer héroe asiático del UCM en cabecera.',
        con: 'Post-créditos con Wong y Capitana Marvel; los anillos siguen «llamando».',
        per: ['Shang-Chi', 'Katy', 'Xialing', 'Wenwu', 'Razor-Fist']
    },
    {
        id: 'etn', t: 'Eternals', tipo: 'pelicula', uni: 'ucm', cr: 220, eh: 'Hace 50 millones de años – 2024', fe: '2021-11-05',
        sin: 'Los Eternos descubren el verdadero propósito de su misión: el Surgimiento.',
        ctx: 'Chloé Zhao expande la escala cósmica del UCM.',
        con: 'Arishem volverá; Dane Whitman y la Espada de Ébano miran al futuro.',
        per: ['Sersi', 'Ikaris', 'Kingo', 'Thena', 'Druig', 'Phastos', 'Sprite']
    },
    {
        id: 'ffh', t: 'Spider-Man: Lejos de casa', tipo: 'pelicula', uni: 'ucm', cr: 222, eh: '2024', fe: '2019-07-02',
        sin: 'El viaje europeo de Peter se tuerce con Mysterio y los drones de EDITH.',
        ctx: 'Epílogo emocional de Endgame: el mundo post-Blip.',
        con: 'La identidad revelada conduce directo a No Way Home.',
        per: ['Peter Parker', 'MJ', 'Mysterio', 'Nick Fury', 'Happy Hogan']
    },
    {
        id: 'nwh', t: 'Spider-Man: No Way Home', tipo: 'pelicula', uni: 'ucm', cr: 224, eh: '2024–2025', fe: '2021-12-17',
        sin: 'Un hechizo roto trae a los villanos (y Spider-Men) de otros universos.',
        ctx: 'El nudo central de la Saga del Multiverso; reunión de tres sagas arácnidas.',
        con: 'Post-créditos: el simbionte de Venom queda en el UCM; lanza Doctor Strange 2.',
        per: ['Peter Parker', 'MJ', 'Ned', 'Doctor Strange', 'Duende Verde', 'Doc Ock', 'Otto']
    },
    {
        id: 'mom', t: 'Doctor Strange en el Multiverso de la Locura', tipo: 'pelicula', uni: 'ucm', cr: 225, eh: '2025', fe: '2022-05-06',
        sin: 'Strange cruza universos con America Chavez mientras la Bruja Escarlata los persigue.',
        ctx: 'Sam Raimi dirige el terror multiversal; aparecen los Illuminati.',
        con: 'Secuela de WandaVision y No Way Home; introduce las incursiones.',
        per: ['Doctor Strange', 'Wanda', 'America Chavez', 'Wong', 'Capitana Carter']
    },
    {
        id: 'hk', t: 'Hawkeye', tipo: 'serie', uni: 'ucm', cr: 226, eh: 'Navidad de 2024', fe: '2021-11-24', tem: 1, ep: 6,
        sin: 'Clint Barton quiere llegar a Nochebuena; Kate Bishop no se lo pone fácil.',
        ctx: 'Relevo generacional del arquero en clave navideña.',
        con: 'Yelena (post-Viuda Negra), Maya López → Echo, y el regreso de Kingpin.',
        per: ['Clint Barton', 'Kate Bishop', 'Maya López', 'Kingpin', 'Yelena']
    },
    {
        id: 'mk', t: 'Caballero Luna', tipo: 'serie', uni: 'ucm', cr: 228, eh: '2025', fe: '2022-03-30', tem: 1, ep: 6,
        sin: 'Marc Spector y Steven Grant, avatares de Khonshu, persiguen a Harrow.',
        ctx: 'Egyptian noir con identidad disociada; mundo aparte dentro del UCM.',
        con: 'La tercera personalidad (Jake Lockley) queda sembrada.',
        per: ['Marc Spector', 'Steven Grant', 'Layla', 'Harrow', 'Ammit']
    },
    {
        id: 'shu', t: 'She-Hulk: Abogada Hulka', tipo: 'serie', uni: 'ucm', cr: 230, eh: '2025', fe: '2022-08-18', tem: 1, ep: 9,
        sin: 'Jennifer Walters, abogada y Hulka, rompe la cuarta pared entre casos.',
        ctx: 'Comedia legal meta; cruces con Hulk, Wong y Daredevil.',
        con: 'Post-créditos: Skaar, hijo de Hulk.',
        per: ['Jennifer Walters', 'Bruce Banner', 'Wong', 'Titania', 'Daredevil']
    },
    {
        id: 'msm', t: 'Ms. Marvel', tipo: 'serie', uni: 'ucm', cr: 232, eh: '2025', fe: '2022-06-08', tem: 1, ep: 6,
        sin: 'Kamala Khan, fan de Capitana Marvel, descubre el poder de su brazalete.',
        ctx: 'Coming-of-age con raíces paquistaníes y la Dimensión Noor.',
        con: 'El brazalete conecta con The Marvels.',
        per: ['Kamala Khan', 'Bruno', 'Nakia', 'Red Dagger']
    },
    {
        id: 'wbn', t: 'Licántropo', tipo: 'especial', uni: 'ucm', cr: 234, eh: '2025 (aprox.)', fe: '2022-10-07',
        sin: 'Cazadores de monstruos compiten por la Piedra de Sangre en una mansión truculenta.',
        ctx: 'Especial en blanco y negro estilo horror clásico.',
        con: 'Introduce a Man-Thing en el UCM; esquina de terror de Marvel.',
        per: ['Jack Russell', 'Elsa Bloodstone', 'Verussa']
    },
    {
        id: 'hol', t: 'Guardianes de la Galaxia: Especial Felices Fiestas', tipo: 'especial', uni: 'ucm', cr: 236, eh: 'Navidad de 2025', fe: '2022-11-25',
        sin: 'Mantis y Drax secuestran a Kevin Bacon como regalo para Quill.',
        ctx: 'Puente directo hacia Guardianes vol. 3.',
        con: 'Knowhere ya es base de los Guardianes.',
        per: ['Peter Quill', 'Mantis', 'Drax', 'Kevin Bacon', 'Nebula']
    },
    {
        id: 'qtm', t: 'Ant-Man y la Avispa: Quantumanía', tipo: 'pelicula', uni: 'ucm', cr: 238, eh: '2026', fe: '2023-02-17',
        sin: 'La familia Lang-Pym cae al Reino Cuántico y despierta a Kang el Conquistador.',
        ctx: 'Presentación del gran villano de la Saga del Multiverso.',
        con: 'Kang → Loki T2 y la guerra multiversal; Victor Timely incluido.',
        per: ['Scott Lang', 'Hope', 'Cassie', 'Janet', 'Kang', 'MODOK']
    },
    {
        id: 'g3', t: 'Guardianes de la Galaxia vol. 3', tipo: 'pelicula', uni: 'ucm', cr: 240, eh: '2026', fe: '2023-05-05',
        sin: 'El pasado de Rocket lo condena el Alto Evolucionador.',
        ctx: 'Cierre emotivo de la trilogía de James Gunn.',
        con: 'Adam Warlock en construcción; los Guardianes se reformulan.',
        per: ['Rocket', 'Peter Quill', 'Alto Evolucionador', 'Adam Warlock', 'Gamora']
    },
    {
        id: 'mvs', t: 'The Marvels', tipo: 'pelicula', uni: 'ucm', cr: 241, eh: '2026', fe: '2023-11-10',
        sin: 'Carol, Monica y Kamala intercambian lugares al usar sus poderes entrelazados.',
        ctx: 'Secuela conjunta de Capitana Marvel, WandaVision y Ms. Marvel.',
        con: 'Post-créditos: incursión con un universo donde aparece Bestia (X-Men).',
        per: ['Carol Danvers', 'Monica Rambeau', 'Kamala Khan', 'Dar-Benn']
    },
    {
        id: 'lk2', t: 'Loki · Temporada 2', tipo: 'serie', uni: 'ucm', cr: 242, eh: 'Fuera del tiempo (TVA)', fe: '2023-10-06', tem: 1, ep: 6,
        sin: 'Loki aprende a controlar sus saltos temporales mientras el Telar colapsa.',
        ctx: 'Cierre de la serie bisagra del multiverso.',
        con: 'Loki como «dios de las historias» sostiene las ramas del multiverso.',
        per: ['Loki', 'Mobius', 'Sylvie', 'Ouroboros', 'Renslayer']
    },
    {
        id: 'wi2', t: '¿Qué pasaría si…? · Temporada 2', tipo: 'animacion', uni: 'ucm', cr: 244, eh: 'Multiverso', fe: '2023-12-22', tem: 1, ep: 9,
        sin: 'Nuevas ramas del multiverso, incluida la historia de Kahhori.',
        ctx: 'Segunda entrega de la antología animada.',
        con: 'Alimenta la guerra multiversal en ciernes.',
        per: ['El Vigilante', 'Kahhori', 'Capitana Carter', 'Peggy']
    },
    {
        id: 'si', t: 'Invasión Secreta', tipo: 'serie', uni: 'ucm', cr: 246, eh: '2025–2026', fe: '2023-06-21', tem: 1, ep: 6,
        sin: 'Fury regresa a la Tierra para frenar una rebelión Skrull infiltrada.',
        ctx: 'Thriller de espías; secuela directa de The Marvels.',
        con: 'El atentado final desestabiliza la geopolítica del UCM.',
        per: ['Nick Fury', 'Talos', 'Gravik', 'G\u2019iah', 'Ritson']
    },
    {
        id: 'echo', t: 'Echo', tipo: 'serie', uni: 'ucm', cr: 248, eh: '2025', fe: '2024-01-10', tem: 1, ep: 5,
        sin: 'Maya López vuelve a sus raíces choctaw mientras Kingpin la reclama.',
        ctx: 'Primer sello «Marvel Spotlight»: tono adulto y callejero.',
        con: 'Spin-off de Hawkeye; Kingpin sigue escalando hacia Born Again.',
        per: ['Maya López', 'Kingpin', 'Chula', 'Bonnie']
    },
    {
        id: 'lt', t: 'Thor: Amor y trueno', tipo: 'pelicula', uni: 'ucm', cr: 250, eh: '2024–2025', fe: '2022-07-08',
        sin: 'Gorr el Carnicero de Dioses amenaza a todos los panteones; Jane empuña el Mjolnir.',
        ctx: 'Thor y los Guardianes tras Endgame.',
        con: 'Post-créditos: Hércules; el más allá de Jane abre futuro.',
        per: ['Thor', 'Jane Foster', 'Gorr', 'Valkiria', 'Zeus']
    },
    {
        id: 'wf', t: 'Black Panther: Wakanda Forever', tipo: 'pelicula', uni: 'ucm', cr: 252, eh: '2025–2026', fe: '2022-11-11',
        sin: 'Wakanda llora a T\u2019Challa mientras Namor declara la guerra desde Talokan.',
        ctx: 'Homenaje a Chadwick Boseman dentro de la historia.',
        con: 'Shuri asume el manto; Riri Williams → Ironheart.',
        per: ['Shuri', 'Namor', 'Ramonda', 'Okoye', 'Riri Williams']
    },
    {
        id: 'irh', t: 'Ironheart', tipo: 'serie', uni: 'ucm', cr: 254, eh: '2025–2026', fe: '2025-06-24', tem: 1, ep: 6,
        sin: 'Riri Williams regresa a Chicago y choca con La Capucha: tecnología contra magia.',
        ctx: 'Spin-off de Wakanda Forever.',
        con: 'Parker Robbins queda sembrado para el futuro mágico del UCM.',
        per: ['Riri Williams', 'La Capucha / Parker Robbins', 'Xavier Washington']
    },
    {
        id: 'aga', t: 'Agatha: Culpable', tipo: 'serie', uni: 'ucm', cr: 256, eh: '2025', fe: '2024-09-18', tem: 1, ep: 9,
        sin: 'Agatha Harkness recorre el Camino de las Brujas con un misterioso «Adolescente».',
        ctx: 'Spin-off musical y brujeril de WandaVision.',
        con: 'Billy Maximoff vivo… en algún cuerpo: Young Avengers en el horizonte.',
        per: ['Agatha Harkness', 'Adolescente / Billy', 'Lilia', 'Jennifer Kale', 'Rio Vidal']
    },
    {
        id: 'wi3', t: '¿Qué pasaría si…? · Temporada 3', tipo: 'animacion', uni: 'ucm', cr: 258, eh: 'Multiverso', fe: '2024-12-22', tem: 1, ep: 8,
        sin: 'Última tanda de ramas alternativas con consecuencias acumuladas.',
        ctx: 'Cierre de la trilogía animada del multiverso.',
        con: 'Conecta con los grandes eventos multiversales.',
        per: ['El Vigilante', 'Capitana Carter', 'Strange Supremo']
    },
    {
        id: 'eyw', t: 'Ojos de Wakanda', tipo: 'animacion', uni: 'ucm', cr: 260, eh: 'Siglos de historia wakandiana', fe: '2025-08-01', tem: 1, ep: 4,
        sin: 'Los Hatut Zeraze recuperan vibranium robado a lo largo de la historia.',
        ctx: 'Antología animada wakandiana: Creta, Escocia, el Lejano Oeste…',
        con: 'Profundiza en los Perros de Guerra y el legado de Wakanda.',
        per: ['Hatut Zeraze', 'Noni', 'Basha']
    },
    {
        id: 'mz', t: 'Marvel Zombies', tipo: 'animacion', uni: 'ucm', cr: 262, eh: 'Universo alternativo (2025)', fe: '2025-09-24', tem: 1, ep: 4,
        sin: 'Un apocalipsis zombi devora el UCM; los supervivientes buscan una cura.',
        ctx: 'Clasificación adulta; expansión del capítulo zombi de ¿Qué pasaría si…?.',
        con: 'Ese universo sigue ramificándose: ¿hacia Secret Wars?',
        per: ['Kamala Khan', 'Katy', 'Valkiria', 'Shang-Chi']
    },
    {
        id: 'yfs', t: 'Tu amistoso vecino Spider-Man', tipo: 'animacion', uni: 'ucm', cr: 264, eh: 'Línea temporal alternativa', fe: '2025-01-29', tem: 1, ep: 10,
        sin: 'En otra rama, Peter Parker tiene a Norman Osborn como mentor en lugar de Stark.',
        ctx: 'Animación con estética cómic clásica; segunda temporada anunciada.',
        con: 'Rama nacida del UCM; Strange y Daredevil asoman.',
        per: ['Peter Parker', 'Norman Osborn', 'Harry Osborn', 'Tía May']
    },
    {
        id: 'bna1', t: 'Daredevil: Born Again', tipo: 'serie', uni: 'ucm', cr: 265, eh: '2026–2027', fe: '2025-03-04', tem: 1, ep: 9,
        sin: 'Matt Murdock ejerce de abogado mientras Fisk se convierte en alcalde de Nueva York.',
        ctx: 'Continuación canónica de la saga Netflix dentro del UCM.',
        con: 'Muse, Kingpin y Punisher; puente directo con los especiales callejeros.',
        per: ['Matt Murdock', 'Wilson Fisk', 'Karen Page', 'Foggy Nelson', 'Muse']
    },
    {
        id: 'thb', t: 'Thunderbolts*', tipo: 'pelicula', uni: 'ucm', cr: 266, eh: '2027', fe: '2025-05-02',
        sin: 'Antihéroes descartables quedan atrapados en una trampa de la CIA de Valentina.',
        ctx: 'El «escuadrón suicida» del UCM con piezas de Viuda Negra, FatWS y Shang-Chi.',
        con: 'El Vacío/Sentry; post-créditos: «Nuevos Vengadores» de cara a Doomsday.',
        per: ['Yelena', 'Bucky', 'John Walker', 'Ava', 'Red Guardian', 'Bob / Sentry']
    },
    {
        id: 'bna2', t: 'Daredevil: Born Again · Temporada 2', tipo: 'serie', uni: 'ucm', cr: 267, eh: '2027', fe: '2026-03', tem: 1, ep: 8,
        sin: 'La guerra de Matt contra la administración Fisk sube de nivel con Bullseye suelto.',
        ctx: 'Renovada antes del estreno de la T1; tono aún más oscuro.',
        con: 'Bullseye (Wilson Bethel) cobra protagonismo total.',
        per: ['Matt Murdock', 'Wilson Fisk', 'Bullseye', 'Karen Page']
    },
    {
        id: 'bnw', t: 'Capitán América: Un nuevo mundo', tipo: 'pelicula', uni: 'ucm', cr: 268, eh: '2027', fe: '2025-02-14',
        sin: 'Sam Wilson, nuevo Capitán América, destapa la conspiración del presidente Ross.',
        ctx: 'Thriller político setentero; regreso del General Ross (ahora Red Hulk).',
        con: 'La isla del Celestial y el Líder atan cabos de Eternals y El increíble Hulk.',
        per: ['Sam Wilson', 'Thunderbolt Ross / Red Hulk', 'Isaiah Bradley', 'El Líder']
    },
    {
        id: 'pun1', t: 'El Castigador (Especial)', tipo: 'especial', uni: 'ucm', cr: 269, eh: '2026', fe: '2026', prox: true,
        sin: 'Frank Castle regresa en un especial crudo dentro del UCM.',
        ctx: 'Jon Bernthal vuelve tras Born Again; formato «Presentación Especial».',
        con: 'Pieza callejera previa o posterior a Spider-Man: Brand New Day.',
        per: ['Frank Castle']
    },
    {
        id: 'dwv', t: 'Deadpool y Lobezno', tipo: 'pelicula', uni: 'ucm', cr: 273, eh: 'Fuera del tiempo (TVA)', fe: '2024-07-26',
        sin: 'Deadpool recluta a un Lobezno quemado para salvar su universo de la TVA.',
        ctx: 'Absorción festiva del legado Fox dentro del UCM.',
        con: 'Cameos de todas las sagas; Cassandra Nova y la puerta a Doomsday.',
        per: ['Deadpool', 'Lobezno', 'Cassandra Nova', 'Blind Al']
    },
    {
        id: 'bnd', t: 'Spider-Man: Brand New Day', tipo: 'pelicula', uni: 'ucm', cr: 271, eh: '2026–2027', fe: '2026-07-31',
        sin: 'Olvidado por todos tras el hechizo, Peter reconstruye su vida como héroe de barrio.',
        ctx: 'Cuarta entrega UCM/Sony: vuelta a la calle tras la escala multiversal.',
        con: 'Aparición de Punisher y Hulk; nueva trilogía arácnida en marcha.',
        per: ['Peter Parker', 'El Castigador', 'Hulk', 'Escorpión']
    },
    {
        id: 'wm', t: 'Wonder Man', tipo: 'serie', uni: 'ucm', cr: 275, eh: '2025–2026', fe: '2025-12', tem: 1, ep: 8,
        sin: 'Simon Williams, actor y especialista, intenta ser superhéroe en el Hollywood del UCM.',
        ctx: 'Sátira meta del propio universo Marvel con destino DePauw y Cretton.',
        con: 'Regresa Trevor Slattery; guiños constantes al «universo dentro del universo».',
        per: ['Simon Williams', 'Trevor Slattery']
    },
    {
        id: 'vq', t: 'Vision Quest', tipo: 'serie', uni: 'ucm', cr: 272, eh: '2026–2027', fe: '2026', prox: true,
        sin: 'Visión Blanco busca recuperar sus recuerdos y su identidad.',
        ctx: 'Cierre de la trilogía iniciada en WandaVision.',
        con: 'Terry Kinney showrunner; conecta con el legado de Wanda y los gemelos.',
        per: ['Visión Blanco']
    },
    {
        id: 'dooms', t: 'Vengadores: Doomsday', tipo: 'pelicula', uni: 'ucm', cr: 277, eh: '2026 (inminente)', fe: '2026-12-18', prox: true,
        sin: 'Héroes de todos los universos chocan con el Doctor Muerte.',
        ctx: 'Los Russo regresan; RDJ vuelve al UCM… como Muerte.',
        con: 'Culminación de la Fase 6; convergen UCM, Fox y 4 Fantásticos.',
        per: ['Doctor Muerte', 'Steve Rogers', 'Thor', 'Los 4 Fantásticos', 'X-Men']
    },
    {
        id: 'sw', t: 'Vengadores: Secret Wars', tipo: 'pelicula', uni: 'ucm', cr: 279, eh: '2027', fe: '2027-12-17', prox: true,
        sin: 'Battleworld: todo el multiverso colapsa y se reconstruye.',
        ctx: 'Cierre anunciado de la Saga del Multiverso.',
        con: 'El evento definitivo; todo lo anterior desemboca aquí.',
        per: ['Doctor Muerte', 'Battleworld', 'Todos los universos']
    },

    /* ══════════ UCM · ONE-SHOTS & CORTOS ══════════ */
    {
        id: 'ac0', t: 'One-Shot: Agente Carter', tipo: 'corto', uni: 'ucm', cr: 20, eh: '1946', fe: '2013-09-03',
        sin: 'Peggy Carter desmantela en solitario al Zodíaco.',
        ctx: 'Corto incluido en el Blu-ray de Iron Man 3.',
        con: 'Semilla directa de la serie Agent Carter.',
        per: ['Peggy Carter']
    },
    {
        id: 'os1', t: 'One-Shot: El consultor', tipo: 'corto', uni: 'ucm', cr: 65, eh: '2011', fe: '2011-09-13',
        sin: 'Coulson y Sitwell discuten cómo meter a Abominación en los Vengadores.',
        ctx: 'Minihistoria entre Iron Man 2 y Los Vengadores.',
        con: 'Enlaza El increíble Hulk con Los Vengadores.',
        per: ['Coulson', 'Sitwell']
    },
    {
        id: 'os2', t: 'One-Shot: Algo divertido…', tipo: 'corto', uni: 'ucm', cr: 72, eh: '2011', fe: '2011-10-25',
        sin: 'Coulson detiene un atraco de camino al cráter de Nuevo México.',
        ctx: 'Precuela inmediata de Thor.',
        con: 'El martillo ya está allí.',
        per: ['Coulson']
    },
    {
        id: 'os3', t: 'One-Shot: Objeto 47', tipo: 'corto', uni: 'ucm', cr: 85, eh: '2012', fe: '2012-09-25',
        sin: 'Una pareja encuentra un arma Chitauri y decide atracar bancos.',
        ctx: 'Post-Batalla de Nueva York.',
        con: 'Acaban reclutados por S.H.I.E.L.D.',
        per: ['Benny', 'Claire']
    },
    {
        id: 'os4', t: 'One-Shot: Larga vida al rey', tipo: 'corto', uni: 'ucm', cr: 93, eh: '2013–2014', fe: '2014-02-04',
        sin: 'Trevor Slattery sobrevive en prisión… hasta que los Diez Anillos lo localizan.',
        ctx: 'Post-Iron Man 3.',
        con: 'Conecta con Shang-Chi y el verdadero Mandarín.',
        per: ['Trevor Slattery']
    },
    {
        id: 'os5', t: 'Team Thor (mockumentales)', tipo: 'corto', uni: 'ucm', cr: 184, eh: '2016–2017', fe: '2016-08-28',
        sin: '¿Qué hizo Thor durante Civil War? Vivir con Darryl, escribir cartas y hacer la colada.',
        ctx: 'Falsos documentales cómicos de Waititi.',
        con: 'Alivio cómico entre Ragnarok e Infinity War.',
        per: ['Thor', 'Darryl']
    },
    {
        id: 'grt', t: 'Yo soy Groot', tipo: 'corto', uni: 'ucm', cr: 126, eh: 'Entre Guardianes vol. 2 y vol. 3', fe: '2022-08-10', tem: 2, ep: 10,
        sin: 'Baby Groot mete la pata por la galaxia en cortos animados.',
        ctx: 'Dos tandas de cortos Disney+.',
        con: 'Expande el día a día de los Guardianes.',
        per: ['Baby Groot', 'Rocket']
    },

    /* ══════════ S.H.I.E.L.D. & TELEVISIÓN MARVEL ══════════ */
    {
        id: 'acs', t: 'Agent Carter', tipo: 'serie', uni: 'shield', cr: 21, eh: '1946–1947', fe: '2015-01-06', tem: 2, ep: 18,
        sin: 'Peggy Carter trabaja en la SSR mientras la Materia Cero amenaza.',
        ctx: 'Serie puente entre El primer vengador y el UCM moderno.',
        con: 'Howard Stark, Edwin Jarvis y los cimientos de S.H.I.E.L.D.',
        per: ['Peggy Carter', 'Edwin Jarvis', 'Howard Stark', 'Daniel Sousa']
    },
    {
        id: 'aos1', t: 'Agents of S.H.I.E.L.D. · Temporada 1', tipo: 'serie', uni: 'shield', cr: 95, eh: '2013–2014', fe: '2013-09-24', tem: 1, ep: 22,
        sin: 'El equipo de Coulson investiga el Proyecto Ciempiés y al Clarividente.',
        ctx: 'Arranca tras Los Vengadores; conexión total con las películas.',
        con: 'El giro de El soldado de invierno («¡Hail Hydra!») sacude la serie.',
        per: ['Coulson', 'May', 'Fitz', 'Simmons', 'Skye', 'Ward']
    },
    {
        id: 'aos2', t: 'Agents of S.H.I.E.L.D. · Temporada 2', tipo: 'serie', uni: 'shield', cr: 135, eh: '2014–2015', fe: '2014-09-23', tem: 2, ep: 22,
        sin: 'Reconstrucción de S.H.I.E.L.D. y despertar Inhumano: Skye se convierte en Daisy.',
        ctx: 'La Ciudad Kree y las Nieblas Terrígenas.',
        con: 'En paralelo a La era de Ultron.',
        per: ['Coulson', 'Daisy Quake', 'Fitz', 'Simmons', 'Cal']
    },
    {
        id: 'aos3', t: 'Agents of S.H.I.E.L.D. · Temporada 3', tipo: 'serie', uni: 'shield', cr: 155, eh: '2015–2016', fe: '2015-09-29', tem: 3, ep: 22,
        sin: 'Guerra Inhumana, los Guerreros Secretos y el parásito Hive.',
        ctx: 'Temporada de espionaje y facciones.',
        con: 'Refleja el auge Inhumano del UCM.',
        per: ['Coulson', 'Daisy', 'Lincoln', 'Hive', 'Rosalind']
    },
    {
        id: 'aos4', t: 'Agents of S.H.I.E.L.D. · Temporada 4', tipo: 'serie', uni: 'shield', cr: 164, eh: '2016–2017', fe: '2016-09-20', tem: 4, ep: 22,
        sin: 'Ghost Rider, los LMD y el mundo virtual del Framework.',
        ctx: 'La temporada más ambiciosa: tres arcos en una.',
        con: 'Robbie Reyes es el Espíritu de la Venganza.',
        per: ['Coulson', 'Ghost Rider', 'Daisy', 'Aida', 'Mack']
    },
    {
        id: 'aos5', t: 'Agents of S.H.I.E.L.D. · Temporada 5', tipo: 'serie', uni: 'shield', cr: 196, eh: '2017–2018', fe: '2017-12-01', tem: 5, ep: 22,
        sin: 'El equipo viaja a un futuro donde la Tierra está destruida.',
        ctx: 'Ciencia ficción pura con bucles temporales.',
        con: 'La sombra de Thanos se menciona en pantalla.',
        per: ['Coulson', 'Daisy', 'Fitz', 'Simmons', 'Deke']
    },
    {
        id: 'aos6', t: 'Agents of S.H.I.E.L.D. · Temporada 6', tipo: 'serie', uni: 'shield', cr: 206, eh: '2019', fe: '2019-05-10', tem: 6, ep: 13,
        sin: 'Sin Coulson, el equipo enfrenta a Sarge y a los Confederaos.',
        ctx: 'Era post-chasquido con tono de space western.',
        con: 'Pachakutik y el misterio del «otro» Coulson.',
        per: ['May', 'Daisy', 'Mack', 'Sarge', 'Izel']
    },
    {
        id: 'aos7', t: 'Agents of S.H.I.E.L.D. · Temporada 7', tipo: 'serie', uni: 'shield', cr: 208, eh: '1931–2019 (viajes en el tiempo)', fe: '2020-05-27', tem: 7, ep: 13,
        sin: 'Los Chronicoms viajan por la historia para borrar S.H.I.E.L.D.',
        ctx: 'Gran final: homenaje a 75 años de Marvel en TV.',
        con: 'Versiones jóvenes de personajes clásicos.',
        per: ['Daisy', 'Mack', 'Deke', 'Coulson LMD', 'Sousa']
    },
    {
        id: 'inh', t: 'Inhumans', tipo: 'serie', uni: 'shield', cr: 186, eh: '2017', fe: '2017-09-29', tem: 1, ep: 8,
        sin: 'La familia real de Attilan se exilia en Hawái tras el golpe de Maximus.',
        ctx: 'Estreno en cines IMAX; producción accidentada.',
        con: 'Comparte mitología Inhumana con AoS.',
        per: ['Rayo Negro', 'Medusa', 'Maximus', 'Karnak', 'Lockjaw']
    },

    /* ══════════ DAREDEVIL & DEFENDERS (Netflix) ══════════ */
    {
        id: 'dd1', t: 'Daredevil · Temporada 1', tipo: 'serie', uni: 'defenders', cr: 130, eh: '2015', fe: '2015-04-10', tem: 1, ep: 13,
        sin: 'Matt Murdock, abogado ciego, planta cara a Kingpin en la Cocina del Infierno.',
        ctx: 'Nueva York tras la Batalla; tono adulto y callejero.',
        con: 'Fisk regresa en Hawkeye y Born Again.',
        per: ['Matt Murdock', 'Foggy Nelson', 'Karen Page', 'Wilson Fisk', 'Stick']
    },
    {
        id: 'jj1', t: 'Jessica Jones · Temporada 1', tipo: 'serie', uni: 'defenders', cr: 150, eh: '2015', fe: '2015-11-20', tem: 1, ep: 13,
        sin: 'Jessica, detective con fuerza sobrehumana, huye del control mental de Kilgrave.',
        ctx: 'Neo-noir con trauma y resistencia.',
        con: 'Presenta a Luke Cage al mundo Netflix.',
        per: ['Jessica Jones', 'Kilgrave', 'Trish Walker', 'Luke Cage']
    },
    {
        id: 'lc1', t: 'Luke Cage · Temporada 1', tipo: 'serie', uni: 'defenders', cr: 160, eh: '2016', fe: '2016-09-30', tem: 1, ep: 13,
        sin: 'Luke Cage protege Harlem de Cottonmouth y Mariah Dillard.',
        ctx: 'Blaxploitation con banda sonora de Adrian Younge.',
        con: 'Misty Knight cruza toda la saga.',
        per: ['Luke Cage', 'Claire Temple', 'Misty Knight', 'Mariah']
    },
    {
        id: 'dd2', t: 'Daredevil · Temporada 2', tipo: 'serie', uni: 'defenders', cr: 165, eh: '2016', fe: '2016-03-18', tem: 2, ep: 13,
        sin: 'Llegan el Castigador y Elektra, y La Mano mueve hilos bajo la ciudad.',
        ctx: 'Doble frente: Frank Castle y el pasado de Stick.',
        con: 'Frank Castle vuelve en Born Again y su especial.',
        per: ['Matt Murdock', 'Frank Castle', 'Elektra', 'Stick']
    },
    {
        id: 'if1', t: 'Iron Fist · Temporada 1', tipo: 'serie', uni: 'defenders', cr: 185, eh: '2016–2017', fe: '2017-03-17', tem: 1, ep: 13,
        sin: 'Danny Rand regresa a Nueva York como el Puño de Hierro inmortal.',
        ctx: 'La Mano y las corporaciones Rand.',
        con: 'Prepara Los Defensores.',
        per: ['Danny Rand', 'Colleen Wing', 'Joy Meachum', 'Bakuto']
    },
    {
        id: 'def', t: 'Los Defensores', tipo: 'serie', uni: 'defenders', cr: 187, eh: '2017', fe: '2017-08-18', tem: 1, ep: 8,
        sin: 'Daredevil, Jessica, Luke y Danny se unen contra Alexandra y La Mano.',
        ctx: 'Miniserie evento del universo Netflix.',
        con: 'El hundimiento de Midland Circle lleva a DD T3.',
        per: ['Matt Murdock', 'Jessica Jones', 'Luke Cage', 'Danny Rand', 'Alexandra']
    },
    {
        id: 'pun', t: 'The Punisher · Temporada 1', tipo: 'serie', uni: 'defenders', cr: 188, eh: '2017', fe: '2017-11-17', tem: 1, ep: 13,
        sin: 'Frank Castle descubre la conspiración que mató a su familia.',
        ctx: 'Spin-off tras Daredevil T2; tono bélico.',
        con: 'Micro y el programa clandestino.',
        per: ['Frank Castle', 'Micro', 'Billy Russo', 'Dinah Madani']
    },
    {
        id: 'jj2', t: 'Jessica Jones · Temporada 2', tipo: 'serie', uni: 'defenders', cr: 189, eh: '2017–2018', fe: '2018-03-08', tem: 2, ep: 13,
        sin: 'Jessica investiga IGH y el origen de sus poderes.',
        ctx: 'Más íntima y psicológica.',
        con: 'La madre de Jessica y Alisa.',
        per: ['Jessica Jones', 'Trish Walker', 'Alisa']
    },
    {
        id: 'lc2', t: 'Luke Cage · Temporada 2', tipo: 'serie', uni: 'defenders', cr: 191, eh: '2018', fe: '2018-06-22', tem: 2, ep: 13,
        sin: 'Bushmaster desafía a Luke por el alma de Harlem.',
        ctx: 'Guerra familiar jamaicana.',
        con: 'El traje de Iron Fist asoma.',
        per: ['Luke Cage', 'Bushmaster', 'Mariah', 'Misty Knight']
    },
    {
        id: 'if2', t: 'Iron Fist · Temporada 2', tipo: 'serie', uni: 'defenders', cr: 193, eh: '2018', fe: '2018-09-07', tem: 2, ep: 10,
        sin: 'Davos reclama el Puño de Hierro con armadura y furia.',
        ctx: 'Temporada corta y más oscura.',
        con: 'El destino del puño queda abierto.',
        per: ['Danny Rand', 'Colleen Wing', 'Davos', 'Mary Walker']
    },
    {
        id: 'dd3', t: 'Daredevil · Temporada 3', tipo: 'serie', uni: 'defenders', cr: 194, eh: '2017–2018', fe: '2018-10-19', tem: 3, ep: 13,
        sin: 'Matt, dado por muerto, vuelve mientras Fisk manipula al FBI y a Bullseye.',
        ctx: 'Considerada la cima de la saga Netflix.',
        con: 'Adaptación de «Born Again» de Miller; base de la serie UCM.',
        per: ['Matt Murdock', 'Wilson Fisk', 'Bullseye', 'Nadeem']
    },
    {
        id: 'pun2', t: 'The Punisher · Temporada 2', tipo: 'serie', uni: 'defenders', cr: 197, eh: '2018–2019', fe: '2019-01-18', tem: 2, ep: 13,
        sin: 'Frank protege a Amy mientras Jigsaw renace.',
        ctx: 'Última temporada de la saga.',
        con: 'Cierre del arco Billy Russo.',
        per: ['Frank Castle', 'Jigsaw', 'Amy']
    },
    {
        id: 'jj3', t: 'Jessica Jones · Temporada 3', tipo: 'serie', uni: 'defenders', cr: 198, eh: '2019', fe: '2019-06-14', tem: 3, ep: 13,
        sin: 'Jessica y Trish se enfrentan al asesino Sallinger… y entre ellas.',
        ctx: 'Final de saga: los derechos volvieron a Marvel.',
        con: 'Trish como antagonista trágica.',
        per: ['Jessica Jones', 'Trish Walker', 'Sallinger']
    },

    /* ══════════ X-MEN ══════════ */
    {
        id: 'x92', t: 'X-Men: La serie animada (1992)', tipo: 'animacion', uni: 'xmen', cr: 335, eh: '1992–1997', fe: '1992-10-31', tem: 5, ep: 76,
        sin: 'La Patrulla-X clásica en su serie animada de referencia.',
        ctx: 'La base nostálgica de X-Men \u201997.',
        con: 'Continuada directamente por X-Men \u201997.',
        per: ['Cíclope', 'Lobezno', 'Tormenta', 'Xavier', 'Magneto']
    },
    {
        id: 'xfc', t: 'X-Men: Primera generación', tipo: 'pelicula', uni: 'xmen', cr: 310, eh: '1962', fe: '2011-06-03',
        sin: 'Xavier y Magneto, aún aliados, durante la crisis de los misiles de Cuba.',
        ctx: 'Precuela que reinicia la franquicia.',
        con: 'Origen de la escuela y de la enemistad Charles/Erik.',
        per: ['Charles Xavier', 'Magneto', 'Mystique', 'Bestia']
    },
    {
        id: 'xdofp', t: 'X-Men: Días del futuro pasado', tipo: 'pelicula', uni: 'xmen', cr: 320, eh: '1973 / 2023', fe: '2014-05-23',
        sin: 'Lobezno viaja a 1973 para impedir el futuro dominado por los Centinelas.',
        ctx: 'Reúne a ambas generaciones y reinicia la línea temporal.',
        con: 'Los viajes temporales explican las paradojas de la saga.',
        per: ['Lobezno', 'Xavier joven', 'Magneto joven', 'Mystique']
    },
    {
        id: 'xap', t: 'X-Men: Apocalipsis', tipo: 'pelicula', uni: 'xmen', cr: 330, eh: '1983', fe: '2016-05-27',
        sin: 'El primer mutante, Apocalipsis, despierta y recluta jinetes.',
        ctx: 'Los 80 con la nueva escuela.',
        con: 'Presenta a Jean Grey joven (Fénix).',
        per: ['Apocalipsis', 'Xavier', 'Magneto', 'Jean Grey', 'Cíclope']
    },
    {
        id: 'x97', t: 'X-Men \u201997', tipo: 'animacion', uni: 'xmen', cr: 342, eh: '1997–1998', fe: '2024-03-20', tem: 1, ep: 10,
        sin: 'Los X-Men siguen tras la caída de Xavier… y Magneto toma el mando.',
        ctx: 'Secuela directa de la serie de los 90, producida por Marvel Studios.',
        con: 'Canon multiversal confirmado: todo conecta con el futuro del UCM.',
        per: ['Cíclope', 'Tormenta', 'Gambito', 'Rogue', 'Magneto', 'Señor Siniestro']
    },
    {
        id: 'xph', t: 'X-Men: Fénix Oscura', tipo: 'pelicula', uni: 'xmen', cr: 340, eh: '1992', fe: '2019-06-07',
        sin: 'Jean Grey absorbe una fuerza cósmica y se transforma en Fénix.',
        ctx: 'Cierre (Fox) de la saga principal.',
        con: 'Última película «de línea» antes de la absorción Disney.',
        per: ['Jean Grey', 'Xavier', 'Magneto', 'Vuk']
    },
    {
        id: 'x1', t: 'X-Men', tipo: 'pelicula', uni: 'xmen', cr: 350, eh: '2000', fe: '2000-07-14',
        sin: 'Rogue y Lobezno llegan a la escuela mientras Magneto ataca.',
        ctx: 'El film que abrió el cine de superhéroes moderno.',
        con: 'Base de toda la franquicia mutante.',
        per: ['Lobezno', 'Rogue', 'Xavier', 'Magneto', 'Mystique']
    },
    {
        id: 'x2', t: 'X2', tipo: 'pelicula', uni: 'xmen', cr: 360, eh: '2003', fe: '2003-05-02',
        sin: 'Stryker asalta la mansión; X-Men y Hermandad se alían.',
        ctx: 'Aclamada secuela de Bryan Singer.',
        con: 'El sacrificio de Jean prepara La decisión final.',
        per: ['Lobezno', 'Xavier', 'Magneto', 'Stryker', 'Nocturna']
    },
    {
        id: 'x3', t: 'X-Men: La decisión final', tipo: 'pelicula', uni: 'xmen', cr: 370, eh: '2006', fe: '2006-05-26',
        sin: 'La «cura» mutante divide al mundo y Fénix despierta.',
        ctx: 'Polémico cierre de la trilogía original.',
        con: 'La muerte de Jean y Xavier resuena hasta DoFP.',
        per: ['Jean Grey', 'Lobezno', 'Tormenta', 'Bestia']
    },
    {
        id: 'xwo', t: 'X-Men Orígenes: Lobezno', tipo: 'pelicula', uni: 'xmen', cr: 375, eh: '1979–1987', fe: '2009-05-01',
        sin: 'El pasado de Logan: Victor Creed, el Arma X y el adamantium.',
        ctx: 'Primer spin-off de la saga.',
        con: 'Sus contradicciones se «arreglan» en Días del futuro pasado.',
        per: ['Lobezno', 'Dientes de Sable', 'Dientes de Sable', 'Arma X']
    },
    {
        id: 'xwv', t: 'Lobezno inmortal', tipo: 'pelicula', uni: 'xmen', cr: 380, eh: '2013', fe: '2013-07-26',
        sin: 'Logan viaja a Japón y pierde sus garras.',
        ctx: 'Secuela tras La decisión final.',
        con: 'Post-créditos: la llamada de Xavier y Magneto (DoFP).',
        per: ['Lobezno', 'Mariko', 'Yashida', 'Viper']
    },
    {
        id: 'dp1', t: 'Deadpool', tipo: 'pelicula', uni: 'xmen', cr: 390, eh: '2016', fe: '2016-02-12',
        sin: 'Wade Wilson, experimento fallido, se venga de Ajax con katana y cuarta pared.',
        ctx: 'El fenómeno R que cambió el cine de superhéroes.',
        con: 'Los X-Men (Coloso, Negasonic) aparecen como anclas.',
        per: ['Deadpool', 'Ajax', 'Coloso', 'Negasonic', 'Vanessa']
    },
    {
        id: 'dp2', t: 'Deadpool 2', tipo: 'pelicula', uni: 'xmen', cr: 400, eh: '2018', fe: '2018-05-18',
        sin: 'Cable viaja a matar a Russell; Deadpool funda la X-Force.',
        ctx: 'Más cuarta pared, más caos.',
        con: 'El viaje temporal final siembra Deadpool y Lobezno.',
        per: ['Deadpool', 'Cable', 'Russell', 'Domino']
    },
    {
        id: 'xnm', t: 'Los Nuevos Mutantes', tipo: 'pelicula', uni: 'xmen', cr: 410, eh: '2018', fe: '2020-08-28',
        sin: 'Cinco jóvenes mutantes descubren sus poderes en un hospital siniestro.',
        ctx: 'Terror juvenil; estreno pandémico.',
        con: 'Independiente dentro del universo Fox.',
        per: ['Magik', 'Loba Venenosa', 'Mancha Solar', 'Cannonball']
    },
    {
        id: 'xlg', t: 'Logan', tipo: 'pelicula', uni: 'xmen', cr: 420, eh: '2029', fe: '2017-03-03',
        sin: 'Un Lobezno envejecido protege a Laura en un futuro sin mutantes.',
        ctx: 'Western crepuscular; adiós de Jackman… hasta D&W.',
        con: 'Laura (X-23) regresa en Deadpool y Lobezno.',
        per: ['Logan', 'Laura / X-23', 'Xavier', 'Pierce']
    },

    /* ══════════ 4 FANTÁSTICOS ══════════ */
    {
        id: 'ff94', t: 'Los 4 Fantásticos (1994)', tipo: 'pelicula', uni: 'ff', cr: 750, eh: '—', fe: '1994',
        sin: 'Producción de Roger Corman rodada solo para conservar los derechos.',
        ctx: 'Jamás estrenada oficialmente; pieza de culto pirata.',
        con: 'Curiosidad histórica de Marvel en el cine.',
        per: ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm']
    },
    {
        id: 'ff05', t: 'Los 4 Fantásticos (2005)', tipo: 'pelicula', uni: 'ff', cr: 810, eh: '2005', fe: '2005-07-08',
        sin: 'La misión espacial dota de poderes al cuarteto; Doom conspira.',
        ctx: 'El blockbuster amable de Fox.',
        con: 'Sentó la base comercial del cuarteto.',
        per: ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Doctor Doom']
    },
    {
        id: 'ff07', t: 'Los 4 Fantásticos y Silver Surfer', tipo: 'pelicula', uni: 'ff', cr: 820, eh: '2007', fe: '2007-06-15',
        sin: 'La llegada de Silver Surfer anuncia a Galactus.',
        ctx: 'Secuela con el heraldode plata.',
        con: 'Primera aparición cinematográfica de Galactus.',
        per: ['Silver Surfer', 'Galactus', 'Doctor Doom']
    },
    {
        id: 'ff15', t: 'Los 4 Fantásticos (2015)', tipo: 'pelicula', uni: 'ff', cr: 830, eh: '2015', fe: '2015-08-07',
        sin: 'Reboot oscuro: el teleportador a la Zona N transforma al cuarteto.',
        ctx: 'Reinicio fallido de Josh Trank.',
        con: 'Última etapa Fox antes del regreso al UCM.',
        per: ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Doom']
    },
    {
        id: 'ff26', t: 'Los 4 Fantásticos: Primeros pasos', tipo: 'pelicula', uni: 'ff', cr: 270, eh: '1964 (Tierra-828) → UCM', fe: '2026-07-25',
        sin: 'En un retrofuturista 1964, la primera familia enfrenta a Galactus y su heraldo.',
        ctx: 'Debut UCM del cuarteto con estética de la era espacial.',
        con: 'El final conecta con la línea sagrada: confirmados en Doomsday.',
        per: ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Galactus', 'Shalla-Bal']
    },

    /* ══════════ SPIDER-VERSE & SONY ══════════ */
    {
        id: 'sp1', t: 'Spider-Man', tipo: 'pelicula', uni: 'sony', cr: 510, eh: '2002', fe: '2002-05-03',
        sin: 'Peter Parker es picado y se enfrenta al Duende Verde.',
        ctx: 'El origen de Raimi que definió una generación.',
        con: 'Tobey Maguire regresa en No Way Home.',
        per: ['Peter Parker', 'Mary Jane', 'Duende Verde', 'Harry Osborn']
    },
    {
        id: 'sp2', t: 'Spider-Man 2', tipo: 'pelicula', uni: 'sony', cr: 520, eh: '2004', fe: '2004-06-30',
        sin: 'El Doctor Octopus amenaza Nueva York mientras Peter duda.',
        ctx: 'Para muchos, la mejor película de superhéroes de los 2000.',
        con: 'Otto Octavius regresa en No Way Home.',
        per: ['Peter Parker', 'Doc Ock', 'Mary Jane', 'Harry Osborn']
    },
    {
        id: 'mw', t: 'Madame Web', tipo: 'pelicula', uni: 'sony', cr: 525, eh: '2003', fe: '2024-02-14',
        sin: 'Cassandra Webb, paramédica clarividente, protege a las futuras mujeres araña.',
        ctx: 'Ambientada en 2003 dentro del universo Sony.',
        con: 'Introduce el concepto de visiones multiversales.',
        per: ['Cassandra Webb', 'Ezekiel Sims', 'Julia', 'Anya', 'Mattie']
    },
    {
        id: 'sp3', t: 'Spider-Man 3', tipo: 'pelicula', uni: 'sony', cr: 530, eh: '2007', fe: '2007-05-04',
        sin: 'El simbionte, el Hombre de Arena y la caída de Harry cierran la trilogía.',
        ctx: 'Cierre de la trilogía Raimi.',
        con: 'Venom debutó aquí en imagen real.',
        per: ['Peter Parker', 'Venom', 'Hombre de Arena', 'Harry Osborn']
    },
    {
        id: 'asm1', t: 'The Amazing Spider-Man', tipo: 'pelicula', uni: 'sony', cr: 540, eh: '2012', fe: '2012-07-03',
        sin: 'Reboot: Peter busca la verdad de sus padres y al Lagarto.',
        ctx: 'La era Andrew Garfield.',
        con: 'Andrew Garfield regresa en No Way Home.',
        per: ['Peter Parker', 'Gwen Stacy', 'El Lagarto', 'Tía May']
    },
    {
        id: 'asm2', t: 'The Amazing Spider-Man 2', tipo: 'pelicula', uni: 'sony', cr: 550, eh: '2014', fe: '2014-05-02',
        sin: 'Electro apaga Manhattan y el destino de Gwen marca a Peter.',
        ctx: 'El final que cerró esta línea… hasta el multiverso.',
        con: 'Su eco emocional resuena en No Way Home.',
        per: ['Peter Parker', 'Gwen Stacy', 'Electro', 'Harry Osborn']
    },
    {
        id: 'vn1', t: 'Venom', tipo: 'pelicula', uni: 'sony', cr: 560, eh: '2018', fe: '2018-10-05',
        sin: 'Eddie Brock se une al simbionte y enfrenta a Riot.',
        ctx: 'Nace el Universo Spider-Man de Sony.',
        con: 'La saga Venom cruza al UCM vía el hechizo de No Way Home.',
        per: ['Eddie Brock', 'Venom', 'Riot', 'Anne']
    },
    {
        id: 'sv1', t: 'Spider-Man: Un nuevo universo', tipo: 'animacion', uni: 'sony', cr: 570, eh: '2018', fe: '2018-12-14',
        sin: 'Miles Morales descubre que hay infinitos Spider-People.',
        ctx: 'Revolución visual y emocional de la animación.',
        con: 'El colisionador de Kingpin popularizó el multiverso.',
        per: ['Miles Morales', 'Peter B. Parker', 'Gwen Stacy', 'Spider-Ham', 'Kingpin']
    },
    {
        id: 'vn2', t: 'Venom: Habrá matanza', tipo: 'pelicula', uni: 'sony', cr: 580, eh: '2021', fe: '2021-10-01',
        sin: 'Carnage se libera con Cletus Kasady.',
        ctx: 'Secuela desaforada de Andy Serkis.',
        con: 'Post-créditos: el hechizo multiversal arrastra a Eddie.',
        per: ['Eddie Brock', 'Venom', 'Carnage', 'Shriek']
    },
    {
        id: 'mrb', t: 'Morbius', tipo: 'pelicula', uni: 'sony', cr: 590, eh: '2022', fe: '2022-04-01',
        sin: 'Michael Morbius se transforma en vampiro viviente buscando curarse.',
        ctx: 'Expansión del universo Sony.',
        con: 'Post-créditos: el Buitre propone «reunirse».',
        per: ['Morbius', 'Milo', 'Martine', 'Buitre']
    },
    {
        id: 'sv2', t: 'Spider-Man: Cruzando el multiverso', tipo: 'animacion', uni: 'sony', cr: 600, eh: '2023', fe: '2023-06-02',
        sin: 'Miles se enfrenta a la Sociedad Araña y a la Mancha.',
        ctx: 'Continuación directa; tres películas planificadas.',
        con: 'Spider-Punk, 2099 y cientos de arañas; cierra en Beyond.',
        per: ['Miles Morales', 'Gwen Stacy', 'Spider-Man 2099', 'La Mancha', 'Spider-Punk']
    },
    {
        id: 'vn3', t: 'Venom: El último baile', tipo: 'pelicula', uni: 'sony', cr: 620, eh: '2024', fe: '2024-10-25',
        sin: 'Eddie y Venom, fugitivos de dos mundos, enfrentan a Knull.',
        ctx: 'Cierre de la trilogía Venom.',
        con: 'Los Xenófagos y Knull amplían el lore del simbionte.',
        per: ['Eddie Brock', 'Venom', 'Knull']
    },
    {
        id: 'krv', t: 'Kraven el cazador', tipo: 'pelicula', uni: 'sony', cr: 630, eh: '2024', fe: '2024-12-13',
        sin: 'Sergei Kravinoff se convierte en el cazador definitivo.',
        ctx: 'Otro pilar del universo Sony en solitario.',
        con: 'Rhino y la familia Kravinoff.',
        per: ['Kraven', 'Calypso', 'Rhino', 'El Extranjero']
    },
    {
        id: 'sv3', t: 'Spider-Man: Más allá del Spider-Verso', tipo: 'animacion', uni: 'sony', cr: 640, eh: '2027', fe: '2027', prox: true,
        sin: 'El desenlace de la odisea multiversal de Miles Morales.',
        ctx: 'Tercera parte de la saga animada.',
        con: 'Cierre del arco de Miles contra la Sociedad.',
        per: ['Miles Morales', 'Gwen Stacy', 'Spider-Man 2099']
    },

    /* ══════════ LEGACY CLASSICS ══════════ */
    {
        id: 'lds', t: 'Dr. Extraño (TV)', tipo: 'pelicula', uni: 'legacy', cr: 710, eh: '1978', fe: '1978-09-06',
        sin: 'Piloto televisivo: Stephen Strange contra Morgan le Fay.',
        ctx: 'Primer intento de Marvel en TV con magia.',
        con: 'Precursor conceptual del Hechicero Supremo del UCM.',
        per: ['Stephen Strange', 'Morgan le Fay']
    },
    {
        id: 'lhk', t: 'El increíble Hulk (CBS)', tipo: 'serie', uni: 'legacy', cr: 715, eh: '1977–1982', fe: '1977-11-04', tem: 5, ep: 82,
        sin: 'David Banner recorre América transformándose en Hulk mientras un periodista lo persigue.',
        ctx: 'Icono televisivo con Bill Bixby y Lou Ferrigno.',
        con: 'Tres TV movies continuaron la historia (1988-1990).',
        per: ['David Banner', 'Hulk', 'Jack McGee']
    },
    {
        id: 'how', t: 'Howard, un nuevo héroe', tipo: 'pelicula', uni: 'legacy', cr: 720, eh: '1986', fe: '1986-08-01',
        sin: 'Un pato de otro mundo cae en Cleveland y se lía con el rock y el Láser Oscuro.',
        ctx: 'El gran tropiezo de Marvel en los 80 producido por Lucas.',
        con: 'Cameo en Guardianes de la Galaxia.',
        per: ['Howard el pato', 'Beverly', 'Phil']
    },
    {
        id: 'lhk2', t: 'El regreso del increíble Hulk', tipo: 'pelicula', uni: 'legacy', cr: 725, eh: '1988', fe: '1988-02-20',
        sin: 'Banner vuelve a transformarse y aparece Thor.',
        ctx: 'TV movie con intento de spin-off de Thor.',
        con: 'Primera aparición TV de Thor (Marvel).',
        per: ['David Banner', 'Thor', 'Donald Blake']
    },
    {
        id: 'pun89', t: 'El Castigador (1989)', tipo: 'pelicula', uni: 'legacy', cr: 730, eh: '1989', fe: '1989',
        sin: 'Frank Castle (Dolph Lundgren) vive en las alcantarillas y ajusta cuentas.',
        ctx: 'Sin logo calavera por derechos; cine de videoclub.',
        con: 'Primera versión cinematográfica de Punisher.',
        per: ['Frank Castle']
    },
    {
        id: 'lhk3', t: 'El juicio del increíble Hulk', tipo: 'pelicula', uni: 'legacy', cr: 735, eh: '1989', fe: '1989-05-01',
        sin: 'Banner es detenido y Daredevil entra en escena.',
        ctx: 'TV movie con Rex Smith como Daredevil.',
        con: 'Intento de serie propia del hombre sin miedo.',
        per: ['David Banner', 'Daredevil', 'Kingpin']
    },
    {
        id: 'lhk4', t: 'La muerte del increíble Hulk', tipo: 'pelicula', uni: 'legacy', cr: 740, eh: '1990', fe: '1990-02-18',
        sin: 'Última TV movie: Banner busca cura definitiva.',
        ctx: 'Cierre del ciclo Ferrigno/Bixby.',
        con: 'Final abierto que nunca continuó.',
        per: ['David Banner', 'Hulk']
    },
    {
        id: 'cap90', t: 'Capitán América (1990)', tipo: 'pelicula', uni: 'legacy', cr: 745, eh: '1990', fe: '1990',
        sin: 'Matt Salinger contra el Cráneo Rojo en clave noventera.',
        ctx: 'Directa a vídeo; culto kitsch.',
        con: 'Precedente directo del Capitán América del UCM.',
        per: ['Capitán América', 'Cráneo Rojo']
    },
    {
        id: 'bl1', t: 'Blade', tipo: 'pelicula', uni: 'legacy', cr: 755, eh: '1998', fe: '1998-08-21',
        sin: 'El caminante diurno caza a Deacon Frost.',
        ctx: 'El éxito R que sostuvo a Marvel en el cine antes del UCM.',
        con: 'Mahershala Ali interpreta ahora al Blade del UCM.',
        per: ['Blade', 'Deacon Frost', 'Whistler']
    },
    {
        id: 'bl2', t: 'Blade II', tipo: 'pelicula', uni: 'legacy', cr: 760, eh: '2002', fe: '2002-03-22',
        sin: 'Los Segadores amenazan a humanos y vampiros; del Toro dirige.',
        ctx: 'Secuela de culto.',
        con: 'Reinventa el cine de acción vampírico.',
        per: ['Blade', 'Nomak', 'Whistler']
    },
    {
        id: 'hlk', t: 'Hulk', tipo: 'pelicula', uni: 'legacy', cr: 765, eh: '2003', fe: '2003-06-20',
        sin: 'Ang Lee dirige el origen de Banner y la sombra de su padre.',
        ctx: 'Experimento autoral con montaje de viñetas.',
        con: 'Reinicio posterior: El increíble Hulk (2008) ya en el UCM.',
        per: ['Bruce Banner', 'Betty Ross', 'Nick Nolte']
    },
    {
        id: 'dd03', t: 'Daredevil (2003)', tipo: 'pelicula', uni: 'legacy', cr: 770, eh: '2003', fe: '2003-02-14',
        sin: 'Ben Affleck es el hombre sin miedo contra Bullseye y Kingpin.',
        ctx: 'La era Fox de Marvel; montaje del director en 2004.',
        con: 'Su espíritu renace en la serie Netflix y Born Again.',
        per: ['Matt Murdock', 'Bullseye', 'Kingpin', 'Elektra']
    },
    {
        id: 'bl3', t: 'Blade: Trinity', tipo: 'pelicula', uni: 'legacy', cr: 775, eh: '2004', fe: '2004-12-08',
        sin: 'Drácula (Drake) despierta; llegan los Cazadores de la Noche.',
        ctx: 'Cierre de trilogía con Reynolds y Biel.',
        con: 'Semilla del tono Deadpool para Reynolds.',
        per: ['Blade', 'Drake', 'Hannibal King', 'Abigail']
    },
    {
        id: 'elk', t: 'Elektra', tipo: 'pelicula', uni: 'legacy', cr: 780, eh: '2005', fe: '2005-01-14',
        sin: 'Elektra, asesina redimida, protege a sus objetivos.',
        ctx: 'Spin-off de Daredevil (2003).',
        con: 'Jennifer Garner volvió en Deadpool y Lobezno.',
        per: ['Elektra', 'Stick', 'Typhoid']
    },
    {
        id: 'mtx', t: 'Man-Thing', tipo: 'pelicula', uni: 'legacy', cr: 785, eh: '2005', fe: '2005-04-30',
        sin: 'La criatura del pantano protege su pantano sagrado.',
        ctx: 'Serie B estrenada en TV; producción de bajo presupuesto.',
        con: 'Man-Thing reaparece en el especial Licántropo (UCM).',
        per: ['Man-Thing']
    },
    {
        id: 'gr1', t: 'Ghost Rider', tipo: 'pelicula', uni: 'legacy', cr: 790, eh: '2007', fe: '2007-02-16',
        sin: 'Johnny Blaze vende su alma y se convierte en el Espíritu de la Venganza.',
        ctx: 'Nic Cage cumple su sueño motero.',
        con: 'El concepto regresa en AoS (Robbie Reyes).',
        per: ['Johnny Blaze', 'Mefistófeles', 'Blackheart', 'Roxanne']
    },
    {
        id: 'gr2', t: 'Ghost Rider: Espíritu de venganza', tipo: 'pelicula', uni: 'legacy', cr: 795, eh: '2012', fe: '2012-02-17',
        sin: 'Blaze protege a un niño del propio Diablo.',
        ctx: 'Secuela con estética found-footage de Neveldine/Taylor.',
        con: 'Última aparición del Rider de Cage… hasta ahora.',
        per: ['Johnny Blaze', 'Roarke', 'Danny']
    }
];

/* ═══════════════════ ESTADO & PERSISTENCIA ═══════════════════ */
const LS = { seen: 'mmx_seen_v3', notes: 'mmx_notes_v3', prefs: 'mmx_prefs_v3' };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let seen = new Set(load(LS.seen, []));
let notes = load(LS.notes, {});
let state = Object.assign({ uni: 'all', tipo: 'all', estado: 'all', orden: 'cron', q: '' }, load(LS.prefs, {}));
let firstPaint = true, currentId = null;

const $ = s => document.querySelector(s);
const byId = id => DB.find(d => d.id === id);
const released = DB.filter(d => !d.prox);

function dateVal(fe) {
    const s = String(fe);
    const iso = s.length === 4 ? s + '-07-01' : s.length === 7 ? s + '-15' : s;
    return new Date(iso + 'T12:00:00').getTime();
}
function fmtFecha(fe) {
    const s = String(fe), p = s.split('-');
    if (p.length === 1) return p[0];
    const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    if (p.length === 2) return meses[+p[1] - 1] + ' ' + p[0];
    return new Date(s + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ═══════════════════ FILTRADO & RENDER ═══════════════════ */
function getFiltered() {
    const q = state.q.trim().toLowerCase();
    let arr = DB.filter(d => {
        if (state.uni !== 'all' && d.uni !== state.uni) return false;
        if (state.tipo !== 'all' && d.tipo !== state.tipo) return false;
        const s = seen.has(d.id);
        if (state.estado === 'seen' && !s) return false;
        if (state.estado === 'pend' && s) return false;
        if (q) {
            const hay = (d.t + ' ' + d.sin + ' ' + d.ctx + ' ' + d.con + ' ' + d.per.join(' ')).toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
    arr.sort(state.orden === 'cron' ? (a, b) => a.cr - b.cr : (a, b) => dateVal(b.fe) - dateVal(a.fe));
    return arr;
}

function cardHTML(d, i) {
    const u = UNIS[d.uni], tp = TIPOS[d.tipo], s = seen.has(d.id);
    const showPos = state.orden === 'cron';
    const extra = d.tem ? ` · ${d.tem} temp. ${d.ep ? `(${d.ep} ep.)` : ''}` : '';
    return `
  <article class="card ${s ? 'is-seen' : ''}" data-id="${d.id}" style="--c:${u.color};--g:${u.g};transition-delay:${firstPaint ? (i % 12) * 35 : 0}ms" tabindex="0" role="button" aria-label="${d.t}">
    <div class="poster">
      <span class="wm">${d.t[0]}</span>
      ${showPos ? `<span class="pos">#${d.cr}</span>` : ''}
      <span class="tipo-ico">${tp.ico}</span>
      ${s ? '<span class="stamp">VISTA</span>' : ''}
    </div>
    <div class="card-body">
      <div class="card-top"><span class="yr">${String(d.fe).slice(0, 4)}</span><span class="uni-lbl">${u.label}</span></div>
      <h3>${d.t}</h3>
      <div class="card-sub"><span>${tp.label}${extra}</span>${notes[d.id]?.trim() ? '<span class="noteflag" title="Tiene notas">📝</span>' : ''}</div>
      ${d.prox ? '<span class="prox-badge">Próximamente</span>' : ''}
      <div class="card-foot"><span class="mini">${d.eh}</span>
        <button class="ck ${s ? 'on' : ''}" data-act="seen" title="${s ? 'Quitar de vistas' : 'Marcar como vista'}">✓</button>
      </div>
    </div>
  </article>`;
}

const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}), { threshold: .08 });

function renderGrid() {
    const arr = getFiltered();
    const grid = $('#grid');
    grid.innerHTML = arr.map(cardHTML).join('');
    $('#empty').classList.toggle('hidden', arr.length > 0);
    $('#count').textContent = `Mostrando ${arr.length} de ${DB.length} títulos`;
    grid.querySelectorAll('.card').forEach(c => {
        if (!firstPaint) c.classList.add('in'); else io.observe(c);
    });
    firstPaint = false;
}

function renderChips() {
    const uni = $('#uniChips');
    const totalIn = u => released.filter(d => !u || d.uni === u).length;
    const seenIn = u => released.filter(d => seen.has(d.id) && (!u || d.uni === u)).length;
    let h = `<button class="chip ${state.uni === 'all' ? 'on' : ''}" data-uni="all" style="--c:#e62429">🌌 Todos <span class="n">${seenIn('')}/${totalIn('')}</span></button>`;
    for (const k in UNIS) {
        h += `<button class="chip ${state.uni === k ? 'on' : ''}" data-uni="${k}" style="--c:${UNIS[k].color}">${UNIS[k].label} <span class="n">${seenIn(k)}/${totalIn(k)}</span></button>`;
    }
    uni.innerHTML = h;
    const tipo = $('#tipoChips');
    let h2 = `<button class="chip ${state.tipo === 'all' ? 'on' : ''}" data-tipo="all">Todo</button>`;
    for (const k in TIPOS) {
        const n = released.filter(d => d.tipo === k).length;
        h2 += `<button class="chip ${state.tipo === k ? 'on' : ''}" data-tipo="${k}">${TIPOS[k].ico} ${TIPOS[k].label}s <span class="n">${n}</span></button>`;
    }
    tipo.innerHTML = h2;
}

function renderStats() {
    const total = released.length, s = released.filter(d => seen.has(d.id)).length;
    const pct = total ? Math.round(s / total * 100) : 0;
    $('#nSeen').textContent = s; $('#nPend').textContent = total - s;
    $('#nTotal').textContent = total; $('#nProx').textContent = DB.filter(d => d.prox).length;
    $('#metaTotal').textContent = DB.length;
    $('#ringPct').textContent = pct + '%';
    $('#ringFg').style.strokeDashoffset = 364.4 - (364.4 * pct / 100);
}

/* ═══════════════════ MODAL ═══════════════════ */
function openModal(id) {
    const d = byId(id); if (!d) return; currentId = id;
    const u = UNIS[d.uni], tp = TIPOS[d.tipo];
    const poster = $('#mPoster'); poster.style.setProperty('--g', u.g);
    poster.style.setProperty('--c', u.color);
    $('#mWm').textContent = d.t[0];
    $('#mTipo').textContent = tp.ico + ' ' + tp.label;
    $('#mUni').textContent = u.label;
    $('#mTitle').textContent = d.t;
    $('#mMeta').innerHTML = `<span>📅 ${fmtFecha(d.fe)}</span><span>🕰️ ${d.eh}</span>${d.tem ? `<span>📺 ${d.tem} temporada${d.tem > 1 ? 's' : ''}${d.ep ? ` · ${d.ep} episodios` : ''}</span>` : ''}${d.prox ? '<span>⚡ Próximamente</span>' : ''}`;
    $('#mSin').textContent = d.sin; $('#mCtx').textContent = d.ctx; $('#mCon').textContent = d.con;
    $('#mPer').innerHTML = d.per.map(p => `<b>${p}</b>`).join('');
    $('#mOrden').textContent = d.eh; $('#mFecha').textContent = fmtFecha(d.fe); $('#mPos').textContent = '#' + d.cr;
    $('#mNotes').value = notes[id] || '';
    updSeenBtn();
    $('#modal').classList.remove('hidden'); document.body.style.overflow = 'hidden';
}
function updSeenBtn() {
    const s = seen.has(currentId), b = $('#mSeen');
    b.textContent = s ? '✓ Vista — quitar de vistos' : 'Marcar como vista';
    b.classList.toggle('done', s);
}
function closeModal() { $('#modal').classList.add('hidden'); document.body.style.overflow = ''; currentId = null; }

/* ═══════════════════ ACCIONES ═══════════════════ */
function toggleSeen(id) {
    const s = !seen.has(id);
    s ? seen.add(id) : seen.delete(id);
    save(LS.seen, [...seen]);
    toast(s ? `«${byId(id).t}» marcada como vista 🍿` : `«${byId(id).t}» vuelve a pendientes`);
    renderChips(); renderStats(); renderGrid();
    if (currentId === id) updSeenBtn();
}
function toast(msg) {
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350) }, 2600);
}
function resetAll() {
    if (!confirm('¿Reiniciar todo el progreso de visionado? (las notas se conservan)')) return;
    seen.clear(); save(LS.seen, []);
    renderChips(); renderStats(); renderGrid(); toast('Progreso reiniciado ↺');
}
function clearFilters() {
    Object.assign(state, { uni: 'all', tipo: 'all', estado: 'all', q: '' });
    $('#q').value = ''; $('#estado').value = 'all'; save(LS.prefs, state);
    renderChips(); renderGrid();
}

/* Exportar / Importar */
$('#btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify({ seen: [...seen], notes, fecha: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'marvel-cronologia-progreso.json'; a.click();
    toast('Progreso exportado ⬇');
};
$('#btnImport').onclick = () => $('#fileImport').click();
$('#fileImport').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
        try {
            const d = JSON.parse(r.result);
            if (Array.isArray(d.seen)) seen = new Set(d.seen.filter(id => byId(id)));
            if (d.notes && typeof d.notes === 'object') notes = d.notes;
            save(LS.seen, [...seen]); save(LS.notes, notes);
            renderChips(); renderStats(); renderGrid(); toast('Progreso importado ⬆');
        } catch (err) { toast('Archivo no válido ⚠️') }
    };
    r.readAsText(f); e.target.value = '';
};

/* ═══════════════════ PRÓXIMOS ESTRENOS ═══════════════════ */
function renderProx() {
    const now = Date.now();
    const ups = DB.filter(d => d.prox && dateVal(d.fe) > now).sort((a, b) => dateVal(a.fe) - dateVal(b.fe));
    const wrap = $('#proxWrap');
    if (!ups.length) { wrap.classList.add('hidden'); return }
    wrap.classList.remove('hidden');
    const nx = ups[0];
    $('#proxTitle').textContent = `${TIPOS[nx.tipo].ico} ${nx.t}`;
    $('#proxDate').textContent = `Estreno: ${fmtFecha(nx.fe)} · ${nx.eh}`;
    $('#proxList').innerHTML = ups.slice(0, 4).map(p => `<span class="prox-pill"><b>${fmtFecha(p.fe)}</b> · ${p.t}</span>`).join('');
    window.__proxTarget = dateVal(nx.fe);
}
setInterval(() => {
    if (!window.__proxTarget) return;
    let ms = window.__proxTarget - Date.now(); if (ms < 0) ms = 0;
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    $('#proxCount').innerHTML = [['DÍAS', d], ['HRS', h], ['MIN', m], ['SEG', s]].map(([l, v]) => `<div class="pc"><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
}, 1000);

/* ═══════════════════ TICKER AMBIENTAL ═══════════════════ */
(function () {
    const items = ['TIERRA-616', 'TIERRA-199999', 'TIERRA-1610', 'TIERRA-65', 'TIERRA-838', 'TIERRA-928', 'TIERRA-10005', 'TIERRA-120703', 'TIERRA-828', 'TIERRA-688', 'UNIVERSO RAIMI', 'UNIVERSO WEBB', 'LA TVA', 'KUN-LUN', 'WAKANDA', 'ASGARD'];
    const one = items.map(i => `${i} <span>✦</span>`).join(' ');
    $('#ticker').innerHTML = one + ' ' + one;
})();

/* ═══════════════════ EVENTOS ═══════════════════ */
$('#grid').addEventListener('click', e => {
    const act = e.target.closest('[data-act]');
    const card = e.target.closest('.card'); if (!card) return;
    if (act) { e.stopPropagation(); toggleSeen(card.dataset.id); return }
    openModal(card.dataset.id);
});
$('#grid').addEventListener('keydown', e => {
    if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) openModal(c.dataset.id) }
});
$('#uniChips').addEventListener('click', e => {
    const c = e.target.closest('[data-uni]'); if (!c) return;
    state.uni = c.dataset.uni; save(LS.prefs, state); renderChips(); firstPaint = false; renderGrid();
});
$('#tipoChips').addEventListener('click', e => {
    const c = e.target.closest('[data-tipo]'); if (!c) return;
    state.tipo = c.dataset.tipo; save(LS.prefs, state); renderChips(); firstPaint = false; renderGrid();
});
$('#q').addEventListener('input', e => { state.q = e.target.value; save(LS.prefs, state); renderGrid() });
$('#orden').addEventListener('change', e => { state.orden = e.target.value; save(LS.prefs, state); firstPaint = true; renderGrid() });
$('#estado').addEventListener('change', e => { state.estado = e.target.value; save(LS.prefs, state); renderGrid() });
$('#btnReset').onclick = resetAll;
$('#btnClear').onclick = clearFilters;
$('#btnRandom').onclick = () => {
    const pool = getFiltered().filter(d => !seen.has(d.id)); const list = pool.length ? pool : getFiltered();
    if (!list.length) { toast('No hay títulos que mostrar 🤷'); return }
    openModal(list[Math.floor(Math.random() * list.length)].t ? list[Math.floor(Math.random() * list.length)].id : list[0].id);
};
$('#modalX').onclick = closeModal;
$('#goFilters').onclick = () => $('#toolbar').scrollIntoView({behavior:'smooth', block:'start'});
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal() });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal() });
$('#mSeen').onclick = () => toggleSeen(currentId);
$('#mNotes').addEventListener('input', e => {
    if (!currentId) return;
    notes[currentId] = e.target.value; save(LS.notes, notes);
});

/* ═══════════════════ INIT ═══════════════════ */
$('#orden').value = state.orden; $('#estado').value = state.estado; $('#q').value = state.q;
renderChips(); renderStats(); renderProx(); renderGrid();
