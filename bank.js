// bank.js — VikiQuiz question bank
// 30 questions per mode × 5 modes = 150 total
// Types: 'mc' (multiple choice), 'word_order' (build sentence)

const BANK = {

// ─────────────────────────────────────────────────
// VOCABULARY (30)
// ─────────────────────────────────────────────────
vocabulary: [
  { type:'mc', cat:'Vocabulario — Saludos', q:'¿Cómo se dice "Hola" en alemán?',
    opts:['Tschüss','Hallo','Danke','Bitte'], ans:1,
    expl:'"Hallo" = Hola. Los alemanes NO se saludan con besos — solo apretón de manos o nada. Un alemán que te da un beso de saludo probablemente ya lleva 3 cervezas del Oktoberfest. 😐',
    tip:'Hallo (informal) · Guten Morgen (buenos días) · Guten Tag (buenas tardes)' },

  { type:'mc', cat:'Vocabulario — Saludos', q:'¿Qué significa "Auf Wiedersehen"?',
    opts:['Buenos días','Gracias','Hasta luego / Adiós','Por favor'], ans:2,
    expl:'"Auf Wiedersehen" = Hasta la vista (formal). Literal: "hasta vernos de nuevo". Los alemanes se despiden con la misma puntualidad con que llegan. Si la reunión acaba a las 5pm, a las 5:00:01 ya están en el coche.',
    tip:'Tschüss = adiós informal · Auf Wiedersehen = formal · Tschau = muy informal' },

  { type:'mc', cat:'Vocabulario — Cortesía', q:'¿Cómo se dice "Gracias" en alemán?',
    opts:['Bitte','Danke','Entschuldigung','Ja'], ans:1,
    expl:'"Danke" = Gracias. "Danke schön" = Muchas gracias. CUIDADO: "Bitte" significa TANTO "por favor" COMO "de nada". Dos palabras en una. El alemán cobra en eficiencia lo que pierde en romanticismo.',
    tip:'Danke = gracias · Danke schön = muchas gracias · Bitte = por favor / de nada' },

  { type:'mc', cat:'Vocabulario — Cortesía', q:'¿Qué significa "Entschuldigung"?',
    opts:['De nada','Con permiso / Disculpa','Buen provecho','Salud'], ans:1,
    expl:'"Entschuldigung" = Disculpe. Es larga pero MUY útil. Los alemanes la usan más que los mexicanos el "perdón" fantasma del metro de la CDMX, donde nadie se disculpa pero todos se apiñan.',
    tip:'Entschuldigung (disculpe formal) · Es tut mir leid (lo siento, más profundo)' },

  { type:'mc', cat:'Vocabulario — Comida', q:'¿Cómo se dice "el agua" en alemán?',
    opts:['das Bier','das Wasser','die Milch','der Saft'], ans:1,
    expl:'"Das Wasser" = el agua. TRAMPA TURÍSTICA: en Alemania si pides "Wasser" en restaurante, traen agua CON GAS. Para sin gas di "stilles Wasser". Esto ha arruinado el primer sorbo de miles de mexicanos. 💧',
    tip:'Stilles Wasser = sin gas · Mineralwasser = con gas · Ein Wasser bitte = un agua, por favor' },

  { type:'mc', cat:'Vocabulario — Comida', q:'¿Qué significa "das Brot"?',
    opts:['La cerveza','La carne','El pan','La mantequilla'], ans:2,
    expl:'"Das Brot" = el pan. Alemania tiene más de 3,200 tipos de pan reconocidos por la UNESCO como Patrimonio Cultural. México tiene tortillas, tamales y pan dulce. El mundo del pan es vasto y sagrado. 🥖',
    tip:'Brot = pan · Brötchen = bolillo pequeño · Bäckerei = panadería · Toast = pan de caja' },

  { type:'mc', cat:'Vocabulario — Comida', q:'¿Qué es "die Bratwurst"?',
    opts:['Un tipo de pan','Una salchicha asada','Un queso','Una bebida'], ans:1,
    expl:'"Die Bratwurst" = salchicha asada. Hay más de 1,500 tipos de salchicha en Alemania. Es el equivalente germano del taco: rápido, callejero, delicioso, e infinitamente variable. Sin cilantro, eso sí. 🌭',
    tip:'Bratwurst = salchicha asada · Wurst = salchicha/embutido · Fleisch = carne' },

  { type:'mc', cat:'Vocabulario — Bebidas', q:'¿Cómo se dice "la cerveza" en alemán?',
    opts:['der Wein','der Saft','das Bier','das Wasser'], ans:2,
    expl:'"Das Bier" = la cerveza. La ley de pureza alemana (Reinheitsgebot) de 1516 regula sus ingredientes. El Oktoberfest en Múnich es el festival más grande del mundo. México responde con micheladas. 🍺',
    tip:'Bier = cerveza · Wein = vino · Saft = jugo · Ein Bier bitte = una cerveza, por favor' },

  { type:'mc', cat:'Vocabulario — Colores', q:'¿Qué color es "rot"?',
    opts:['Azul','Verde','Amarillo','Rojo'], ans:3,
    expl:'"Rot" = rojo. El semáforo alemán: Rot = STOP y los alemanes lo respetan aunque no venga ningún coche, sea medianoche y llueva. Cruzar con el rojo en Alemania es un escándalo moral. 🚦',
    tip:'Rot (rojo) · Blau (azul) · Grün (verde) · Gelb (amarillo) · Schwarz (negro) · Weiß (blanco)' },

  { type:'mc', cat:'Vocabulario — Animales', q:'¿Qué animal es "der Hund"?',
    opts:['El gato','El perro','El pájaro','El caballo'], ans:1,
    expl:'"Der Hund" = el perro. ¡Como Viki! 🐕 Alemania es uno de los países más dog-friendly del mundo. Los perros pueden entrar a tiendas, restaurantes, trenes. Viki estaría en el paraíso... pero necesitaría un impuesto de perro (Hundesteuer). Sí, existe.',
    tip:'Hund = perro · Katze = gato · Vogel = pájaro · Pferd = caballo' },

  { type:'mc', cat:'Vocabulario — Familia', q:'¿Cómo se dice "la mamá" en alemán?',
    opts:['der Vater','die Oma','die Mutter / Mama','die Schwester'], ans:2,
    expl:'"Die Mutter" = madre (formal) / "Mama" (informal). Las mamás alemanas son diferentes a las mexicanas: no te fuerzan a comer más, no preguntan si ya comiste, y sí te dejan salir sin suéter. Incomprensible.',
    tip:'Mutter/Mama = mamá · Vater/Papa = papá · Oma = abuela · Opa = abuelo' },

  { type:'mc', cat:'Vocabulario — Casa', q:'¿Qué significa "die Küche"?',
    opts:['El baño','La sala','La cocina','El dormitorio'], ans:2,
    expl:'"Die Küche" = la cocina. Los alemanes comen su comida principal al MEDIODÍA. La cena es pan con queso frío. Sin calentar. Sin tortillas. El choque cultural culinario más grande que puede experimentar un mexicano.',
    tip:'Küche = cocina · Bad = baño · Schlafzimmer = dormitorio · Wohnzimmer = sala' },

  { type:'mc', cat:'Vocabulario — Lugares', q:'¿Qué es "die Apotheke"?',
    opts:['El supermercado','La panadería','La farmacia','El hospital'], ans:2,
    expl:'"Die Apotheke" = la farmacia. En Alemania sin receta no hay antibióticos, y el farmacéutico NO improvisa diagnósticos como el señor de la Farmacia Guadalajara. Sistema sanitario serio. 🏥',
    tip:'Apotheke = farmacia · Krankenhaus = hospital · Arzt = médico/doctor' },

  { type:'mc', cat:'Vocabulario — Transporte', q:'¿Cómo se dice "el tren" en alemán?',
    opts:['das Auto','das Flugzeug','der Zug / die Bahn','das Fahrrad'], ans:2,
    expl:'"Der Zug" / "die Bahn" = el tren. La Deutsche Bahn es famosa por sus retrasos. Ironía máxima: el país de la puntualidad tiene trenes que llegan tarde. Los alemanes lo viven como una tragedia nacional. 🚂',
    tip:'Zug/Bahn = tren · Auto = coche · Fahrrad = bicicleta · U-Bahn = metro' },

  { type:'mc', cat:'Vocabulario — Lugares', q:'¿Cómo se dice "el supermercado"?',
    opts:['das Rathaus','der Supermarkt','der Bahnhof','das Kino'], ans:1,
    expl:'"Der Supermarkt" = el supermercado. Los supermercados alemanes cierran a las 8pm y ESTÁN CERRADOS los domingos. Si se te olvidó comprar el domingo, a ver qué encuentras en la gasolinera. Esto es ley desde 1956.',
    tip:'Supermarkt = super · Laden = tienda · Markt = mercado · Kasse = caja registradora' },

  { type:'mc', cat:'Vocabulario — Clima', q:'¿Qué significa "Es regnet"?',
    opts:['Hace calor','Está nevando','Está lloviendo','Hace viento'], ans:2,
    expl:'"Es regnet" = está lloviendo. Alemania tiene fama de gris y lluviosa. Berlín en noviembre: cielo permanentemente nublado. Si vienes de Guadalajara y extrañas el sol, es terapia de choque. ☔',
    tip:'Regen = lluvia · Schnee = nieve · Sonne = sol · Wind = viento · Es ist bewölkt = está nublado' },

  { type:'mc', cat:'Vocabulario — Saludos', q:'¿Cómo preguntas "¿Cómo estás?" en alemán?',
    opts:['Wie heißt du?','Wie alt bist du?','Wie geht\'s?','Wo wohnst du?'], ans:2,
    expl:'"Wie geht\'s?" = ¿Cómo estás? (informal). CUIDADO: si le preguntas esto a un alemán, espera una respuesta HONESTA. No el "bien gracias" automático. Te van a contar su situación real. Detalladamente.',
    tip:'Wie geht\'s? = ¿cómo estás? (informal) · Gut, danke = bien, gracias · Und dir? = ¿y tú?' },

  { type:'mc', cat:'Vocabulario — Palabras únicas', q:'¿Qué significa "Feierabend"?',
    opts:['El fin de semana','El fin de la jornada laboral (¡hora de descansar!)','Las vacaciones','El cumpleaños'], ans:1,
    expl:'"Feierabend" = el sagrado momento en que termina el trabajo. Los alemanes lo toman MUY en serio. Nada de WhatsApp del jefe después de las 5pm. Nada de "ahorita termino". Feier = celebración, Abend = tarde.',
    tip:'Feierabend (fin de jornada) · Urlaub (vacaciones) · Wochenende (fin de semana)' },

  { type:'mc', cat:'Vocabulario — Trabajo', q:'¿Qué significa "die Arbeit"?',
    opts:['El descanso','Las vacaciones','El trabajo','El dinero'], ans:2,
    expl:'"Die Arbeit" = el trabajo. Los alemanes trabajan para vivir. Tienen 30 días de vacaciones pagadas por ley y salen A TIEMPO. Si tu jefe en Alemania te escribe a las 6pm, legalmente puedes ignorarlo. En México... buena suerte.',
    tip:'Arbeit = trabajo · Urlaub = vacaciones · Kollege = colega · Chef = jefe' },

  { type:'mc', cat:'Vocabulario — Números básicos', q:'¿Qué número es "drei"?',
    opts:['1','2','3','4'], ans:2,
    expl:'"Drei" = tres. Los números básicos: eins (1), zwei (2), drei (3), vier (4), fünf (5). Dato: en el Oktoberfest se brindan con "Ein, zwei, drei — Prost!" Después de tres rondas nadie habla alemán perfecto, pero todos creen que sí.',
    tip:'Eins, zwei, drei, vier, fünf (1,2,3,4,5) · Prost! = ¡Salud! al brindar' },

  { type:'mc', cat:'Vocabulario — Cortesía', q:'¿Cómo se dice "sí" en alemán?',
    opts:['Nein','Vielleicht','Ja','Natürlich'], ans:2,
    expl:'"Ja" = sí. "Nein" = no. Los alemanes son directos: si dicen "nein" es nein definitivo, no hay negociación. Muy diferente al "ahorita" mexicano que puede significar desde "en 5 minutos" hasta "en otra vida".',
    tip:'Ja = sí · Nein = no · Vielleicht = quizás · Natürlich = por supuesto · Genau = exacto' },

  { type:'mc', cat:'Vocabulario — Fútbol', q:'¿Cómo se dice "el fútbol" en alemán?',
    opts:['das Baseball','der Basketball','der Fußball','das Tennis'], ans:2,
    expl:'"Der Fußball" = el fútbol. En el Mundial 2018, México le ganó 1-0 a Alemania. Todo México tembló de alegría. En Alemania lloró una nación. Es posiblemente el momento más importante en la historia diplomática de ambos países. 🇲🇽1-0🇩🇪',
    tip:'Fußball = fútbol · spielen = jugar · Tor = gol/portería · Mannschaft = equipo' },

  { type:'mc', cat:'Vocabulario — Palabras únicas', q:'¿Qué significa "Fernweh"?',
    opts:['Miedo a volar','Nostalgia del pasado','El anhelo de viajar lejos','El dolor de llegada'], ans:2,
    expl:'"Fernweh" = el deseo intenso de viajar a lugares lejanos. Es lo opuesto de "Heimweh" (añoranza del hogar). El alemán tiene palabras para emociones que otros idiomas no han nombrado. Filosofía en sustantivos. 🌍',
    tip:'Fernweh (ansia de viajar) · Heimweh (añoranza del hogar) · Wanderlust (deseo de viajar)' },

  { type:'mc', cat:'Vocabulario — Palabras únicas', q:'¿Qué significa "Weltschmerz"?',
    opts:['Orgullo mundial','El dolor/tristeza por el estado del mundo','Fatiga de viajes','Dolor de espalda'], ans:1,
    expl:'"Weltschmerz" = tristeza por el estado del mundo. Welt = mundo, Schmerz = dolor. Una palabra tan alemana que no tiene equivalente directo en español. Muy útil para describir cómo te sientes leyendo las noticias.',
    tip:'Welt = mundo · Schmerz = dolor · También: Zeitgeist (espíritu de la época)' },

  { type:'mc', cat:'Vocabulario — Ropa', q:'¿Qué significa "das Kleid"?',
    opts:['Los zapatos','La camisa','El vestido','El pantalón'], ans:2,
    expl:'"Das Kleid" = el vestido. El traje bávaro femenino se llama "Dirndl". El masculino: "Lederhosen" (pantalón de cuero). Usarlos en el DF en julio con 32°C: técnicamente posible, médicamente no recomendado.',
    tip:'Kleid = vestido · Hose = pantalón · Hemd = camisa · Schuhe = zapatos · Jacke = chaqueta' },

  { type:'mc', cat:'Vocabulario — Cuerpo', q:'¿Qué parte del cuerpo es "der Kopf"?',
    opts:['La mano','El pie','La cabeza','El brazo'], ans:2,
    expl:'"Der Kopf" = la cabeza. "Kopf hoch!" = ¡Ánimo! (lit: ¡Cabeza arriba!). El equivalente germano del "ánimo" mexicano. Viki usa su Kopf para aprender alemán. 🐕',
    tip:'Kopf = cabeza · Hand = mano · Fuß = pie · Arm = brazo · Bein = pierna' },

  { type:'mc', cat:'Vocabulario — Clima', q:'¿Qué significa "die Sonne"?',
    opts:['La luna','Las nubes','La lluvia','El sol'], ans:3,
    expl:'"Die Sonne" = el sol. Los alemanes VENERAN el sol. Cuando sale en Berlín, todo el mundo sale a los parques, se quitan la ropa y ponen la cara al sol como si no lo hubieran visto en meses. Porque probablemente no lo han visto. ☀️',
    tip:'Sonne = sol · Mond = luna · Regen = lluvia · Wolke = nube · Schnee = nieve' },

  { type:'mc', cat:'Vocabulario — Cortesía', q:'¿Qué palabra alemana inventamos exportamos al mundo entero?',
    opts:['Schnitzel','Kindergarten','Bratwurst','Autobahn'], ans:1,
    expl:'"Kindergarten" = jardín de infantes. ¡Esta palabra alemana es usada globalmente! Los alemanes inventaron el concepto en 1837. Kinder = niños, Garten = jardín. Su contribución al vocabulario mundial también incluye Rucksack, Wanderlust y Zeitgeist.',
    tip:'Kindergarten · Rucksack · Wanderlust · Zeitgeist · Angst — todas usan en inglés igual' },

  { type:'mc', cat:'Vocabulario — Bebidas', q:'¿Cómo se dice "¡Salud!" al brindar?',
    opts:['Danke!','Auf Wiedersehen!','Prost!','Entschuldigung!'], ans:2,
    expl:'"Prost!" = ¡Salud! al brindar. REGLA IMPORTANTE: al brindar en Alemania HAY QUE mirar a los ojos. Si no lo haces, dicen que tendrás 7 años de mala suerte. Los alemanes sí creen esto. 🍺',
    tip:'Prost! = ¡salud! informal · Zum Wohl! = ¡salud! formal · siempre mirarse a los ojos' },


  { type:'word_order', cat:'Vocabulario — Construye', q:'Construye la frase:', hint:'(Me llamo Liz y soy de México.)',
    words:['Ich','heiße','Liz','und','ich','bin','aus','Mexiko'],
    ans:'Ich heiße Liz und ich bin aus Mexiko',
    expl:'"Und" (y) une dos oraciones sin cambiar el orden. Aus + país = ser de un lugar. Ich bin aus Mexiko — y eso es lo mejor que se puede ser. 🇲🇽',
    tip:'und (y) no cambia el orden · aus + país = ser de · heiße = me llamo (de heißen)' },
],

// ─────────────────────────────────────────────────
// GRAMMAR (30)
// ─────────────────────────────────────────────────
grammar: [
  { type:'mc', cat:'Gramática — Verbos básicos', q:'¿Cómo se dice "Yo soy / Yo estoy" en alemán?',
    opts:['Ich habe','Ich bin','Ich will','Ich kann'], ans:1,
    expl:'"Ich bin" = yo soy / estoy (del verbo "sein"). En alemán no hay diferencia entre ser y estar — todo es "sein". ¡Qué alivio después del trauma español! Ich bin Liz. Ich bin müde. Ich bin aus Mexiko.',
    tip:'sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind' },

  { type:'mc', cat:'Gramática — Verbos básicos', q:'¿Cómo se dice "yo tengo" en alemán?',
    opts:['Ich bin','Ich will','Ich habe','Ich mache'], ans:2,
    expl:'"Ich habe" = yo tengo (de "haben"). Ich habe Hunger = Tengo hambre. Ich habe einen Hund = Tengo un perro. Ich habe keine Ahnung = No tengo idea. Esta última es la frase más usada aprendiendo alemán. 😅',
    tip:'haben: ich habe, du hast, er/sie hat, wir haben, ihr habt, sie/Sie haben' },

  { type:'mc', cat:'Gramática — Verbos básicos', q:'¿Cómo se dice "me llamo" en alemán?',
    opts:['Ich bin','Ich heiße','Ich habe','Ich mache'], ans:1,
    expl:'"Ich heiße" = me llamo (de "heißen"). "Wie heißt du?" = ¿Cómo te llamas? La primera pregunta en cualquier clase de alemán del mundo. Todo va cuesta arriba después.',
    tip:'heißen = llamarse · Wie heißt du? = ¿Cómo te llamas? · Ich heiße... = Me llamo...' },

  { type:'mc', cat:'Gramática — Artículos', q:'¿Cuántos géneros tiene el alemán?',
    opts:['1 (como el chino)','2 (como el español)','3 (masc., fem., neutro)','4 (imposible)'], ans:2,
    expl:'¡Tres géneros! Der (masc.), die (fem.), das (neutro). Y sin lógica aparente: "das Mädchen" (la niña) es NEUTRO. "Der Tisch" (la mesa) es masculino. Los alemanes no saben explicarlo. Solo hay que memorizar. 🤪',
    tip:'der = masculino · die = femenino · das = neutro · die = plural (para todos)' },

  { type:'mc', cat:'Gramática — Artículos', q:'¿Cuál es el artículo correcto de "Hund" (perro)?',
    opts:['die Hund','das Hund','der Hund','ein Hund (sin artículo definido)'], ans:2,
    expl:'"Der Hund" = el perro (masculino). Consejo de ORO: aprende SIEMPRE el artículo con la palabra nueva. Nunca solo "Hund", siempre "der Hund". Es el consejo #1 de todo profesor de alemán del mundo. 🐕',
    tip:'Truco: aprende "der Hund", "die Katze", "das Auto" — siempre con artículo' },

  { type:'mc', cat:'Gramática — Orden V2', q:'¿Cuál frase tiene el orden correcto en alemán?',
    opts:['Heute ich gehe ins Gym.','Heute gehe ich ins Gym.','Ich heute ins Gym gehe.','Gehe heute ich ins Gym.'], ans:1,
    expl:'Regla V2: el verbo SIEMPRE en posición 2. Si empiezas con "Heute" (hoy), el verbo va ANTES del sujeto. Como Yoda del alemán: "Hoy al gym voy." Exactamente. Esta regla no tiene excepciones en oración principal.',
    tip:'Verbo siempre en posición 2 — ¡sin excepción en oración principal!' },

  { type:'mc', cat:'Gramática — Pronombres', q:'¿Qué pronombre es "ella" en alemán?',
    opts:['er','es','sie','wir'], ans:2,
    expl:'"Sie" (minúscula) = ella/ellos/ellas. "Sie" (MAYÚSCULA) = Usted/Ustedes (formal). Esta distinción solo existe en escritura. Al hablar suena igual. El alemán ama las trampas. 😈',
    tip:'er = él · sie = ella/ellas · Sie = usted (formal) · wir = nosotros · ihr = vosotros' },

  { type:'mc', cat:'Gramática — Presente', q:'¿Cómo se conjuga "tanzen" (bailar) para "ella"?',
    opts:['sie tanze','sie tanzt','sie tanzst','sie tanzen'], ans:1,
    expl:'"Sie tanzt" = ella baila. Verbos regulares en presente para er/sie/es: radical + t. tanz-EN → sie tanz-T. Simple y lógico. El alemán SÍ tiene momentos lógicos. Pocos, pero existen. 💃',
    tip:'Verbos regulares -en: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie -en' },

  { type:'mc', cat:'Gramática — Negación', q:'¿Cómo se dice "No quiero" en alemán?',
    opts:['Ich will nicht.','Ich nicht will.','Nicht ich will.','Ich will kein.'], ans:0,
    expl:'"Ich will nicht" = No quiero. "Nicht" va generalmente al final o antes del elemento negado. Muy útil cuando te ofrecen el pan de centeno alemán, las aguas con gas, o explicar los casos gramaticales.',
    tip:'nicht (no) niega verbos/adjetivos · kein/keine niega sustantivos sin artículo definido' },

  { type:'mc', cat:'Gramática — Negación', q:'¿Cómo se dice "No tengo hambre"?',
    opts:['Ich habe nicht Hunger.','Ich habe keinen Hunger.','Ich bin kein Hunger.','Ich nicht habe Hunger.'], ans:1,
    expl:'"Ich habe keinen Hunger." Con sustantivos usamos kein/keine/keinen. Hunger es masculino acusativo → keinen. Útil al final de cualquier comida mexicana cuando literalmente no puedes más. 😅',
    tip:'kein/keine/keinen niega sustantivos · keinen Hunger (masc.ac.) · keine Zeit (fem.) · kein Brot (neut.)' },

  { type:'mc', cat:'Gramática — Verbos modales', q:'¿Qué significa "Ich kann Deutsch sprechen"?',
    opts:['Quiero hablar alemán','Debo hablar alemán','Puedo hablar alemán','Voy a hablar alemán'], ans:2,
    expl:'"Können" = poder. El verbo modal va en posición 2 y el infinitivo al FINAL. Ich kann Deutsch SPRECHEN. Si puedes decir esta frase, técnicamente ya puedes hablar alemán. Paradoja deliciosa. 🎉',
    tip:'können (poder): ich kann, du kannst, er/sie kann, wir können, ihr könnt, sie/Sie können' },

  { type:'mc', cat:'Gramática — Verbos modales', q:'¿Cómo se dice "Tengo que trabajar"?',
    opts:['Ich will arbeiten.','Ich kann arbeiten.','Ich muss arbeiten.','Ich darf arbeiten.'], ans:2,
    expl:'"Ich muss arbeiten" = Tengo que trabajar. MÜSSEN = deber/tener que. Verbo modal en posición 2, infinitivo al FINAL. El lunes por la mañana alemán: lo dicen con resignación pero llegan puntual de todos modos. ⏰',
    tip:'müssen (deber): ich muss, du musst, er/sie muss, wir müssen, ihr müsst, sie müssen' },

  { type:'mc', cat:'Gramática — Preguntas', q:'¿Cómo se pregunta "¿Dónde está...?"',
    opts:['Wann ist...?','Wer ist...?','Wo ist...?','Was ist...?'], ans:2,
    expl:'"Wo ist...?" = ¿Dónde está...? Wo ist die Toilette? = ¿Dónde está el baño? — la frase más importante en cualquier viaje. También: Wo ist ein gutes Tacorestaurant? (Spoiler: no tan bueno como en México.)',
    tip:'Wo = dónde · Was = qué · Wer = quién · Wann = cuándo · Wie = cómo · Warum = por qué' },

  { type:'mc', cat:'Gramática — Preguntas', q:'¿Cómo se pregunta "¿De dónde eres?"',
    opts:['Wo wohnst du?','Woher kommst du?','Wie alt bist du?','Was machst du?'], ans:1,
    expl:'"Woher kommst du?" = ¿De dónde eres? Woher = de dónde. Respuesta: Ich komme aus Mexiko. Los alemanes adoran México — respuesta perfecta en cualquier conversación en Alemania. 🇲🇽',
    tip:'Woher kommst du? = ¿De dónde eres? · Ich komme aus... = Soy de... / Vengo de...' },

  { type:'mc', cat:'Gramática — Presente', q:'¿Cómo se dice "ella come" en alemán?',
    opts:['sie essen','sie esst','sie isst','sie esse'], ans:2,
    expl:'"Sie isst" = ella come. "Essen" es irregular: ich esse, du ISST, er/sie/es ISST. Dos formas con doble S. Sie isst einen Taco = Ella come un taco. Liz isst Tacos täglich = Liz come tacos diariamente. 🌮',
    tip:'essen (comer) irregular: ich esse, du isst, er/sie isst, wir essen, ihr esst, sie essen' },

  { type:'mc', cat:'Gramática — Futuro', q:'¿Cómo se dice "Voy a comer tacos mañana"?',
    opts:['Ich esse morgen Tacos.','Ich werde morgen Tacos essen.','Ich habe morgen Tacos gegessen.','Ich kann morgen Tacos essen.'], ans:1,
    expl:'"Ich werde morgen Tacos essen." Futuro = werden + infinitivo AL FINAL. También válido usar presente + adverbio: "Ich esse morgen Tacos" (el "morgen" indica futuro). El alemán permite los dos. 🌮',
    tip:'Futuro: werden (pos.2) + infinitivo (al final) · o presente + adverbio de tiempo' },

  { type:'mc', cat:'Gramática — Perfecto', q:'¿Cómo se dice "Fui a México" en alemán?',
    opts:['Ich gehe nach Mexiko.','Ich bin nach Mexiko gegangen.','Ich war nach Mexiko gehen.','Ich habe nach Mexiko gegangen.'], ans:1,
    expl:'"Ich bin nach Mexiko gegangen." Perfekt (pasado conversacional): haben/sein + Partizip al final. Verbos de movimiento usan SEIN. Gegangen = participio de gehen. Nach + ciudad/país sin artículo. 🇲🇽',
    tip:'Perfekt: auxiliar (pos.2) + Partizip II (al final) · movimiento → sein · resto → haben' },

  { type:'mc', cat:'Gramática — Subordinada', q:'¿Cuál oración es correcta: "porque estoy cansada"?',
    opts:['...weil ich müde bin.','...weil bin ich müde.','...weil ich bin müde.','...weil müde ich bin.'], ans:0,
    expl:'Con "weil" (porque), el verbo va AL FINAL: weil ich müde BIN. Regla de oro para oraciones subordinadas: dame el verbo al final. Como Yoda. O como una abuela alemana organizando su cocina.',
    tip:'weil, dass, wenn, obwohl, als, ob → siempre mandan el verbo al final' },

  { type:'mc', cat:'Gramática — Verbos separables', q:'¿Cuál frase es correcta? (aufstehen = levantarse)',
    opts:['Ich aufstehe um 7 Uhr.','Ich stehe um 7 Uhr auf.','Ich stehe auf um 7 Uhr.','Aufstehe ich um 7 Uhr.'], ans:1,
    expl:'"Ich stehe um 7 Uhr auf." Verbos separables: el prefijo (auf-) va AL FINAL. STEHE…AUF. Los alemanes se levantan a las 6am sonriendo. Fenómeno inexplicable para cualquier mexicano que conoce el snooze. ⏰',
    tip:'Prefijos separables: auf-, an-, ab-, aus-, ein-, mit-, vor-, zu- → siempre al final' },

  { type:'mc', cat:'Gramática — Adjetivos', q:'¿Cómo se dice "La salsa está picante"?',
    opts:['Die Salsa ist scharf.','Die Salsa ist süß.','Die Salsa ist kalt.','Die Salsa ist laut.'], ans:0,
    expl:'"Die Salsa ist scharf" = La salsa está picante. "Scharf" = picante/afilado/atractivo. Los alemanes tienen tolerancia al picante de prácticamente cero. Una salsa mexicana "suave" en Alemania es considerada un arma. 🌶️🔥',
    tip:'scharf = picante/afilado · süß = dulce · sauer = ácido · salzig = salado · lecker = rico' },

  { type:'mc', cat:'Gramática — Comparativo', q:'¿Cómo se dice "El taco es más rico que el Schnitzel"?',
    opts:['Der Taco ist lecker wie das Schnitzel.','Der Taco ist leckerer als das Schnitzel.','Der Taco ist am leckersten.','Der Taco ist sehr lecker.'], ans:1,
    expl:'"Der Taco ist leckerer als das Schnitzel." Comparativo: adjetivo + -er + als. Una verdad científicamente comprobable. 🌮 > 🥩 (objetivamente, aunque los alemanes no lo admitan todavía)',
    tip:'Comparativo: adj + -er + als · Superlativo: am + adj + -sten o der/die/das + adj + -ste' },

  { type:'mc', cat:'Gramática — Conectores', q:'¿Qué significa "aber" en alemán?',
    opts:['porque','también','pero','y'], ans:2,
    expl:'"Aber" = pero. Ich liebe Alemania, aber ich vermisse Mexiko. = Amo Alemania, pero extraño México. "Aber" no cambia el orden de la oración. Muy útil para expresar la dualidad de vivir entre dos culturas. 🇲🇽🇩🇪',
    tip:'und (y) · aber (pero) · oder (o) · denn (porque, coordinante) · sondern (sino)' },

  { type:'mc', cat:'Gramática — Preposiciones', q:'"Ich fahre ___ Berlin." ¿Qué preposición va?',
    opts:['in','an','nach','zu'], ans:2,
    expl:'"Ich fahre nach Berlin." NACH se usa para ciudades y países (sin artículo). IN se usa cuando el país tiene artículo: in die Schweiz (a Suiza). El alemán tiene una excepción para cada regla. Siempre.',
    tip:'nach + ciudad/país sin artículo · in + die/den/das para países con artículo' },

  { type:'mc', cat:'Gramática — Frases útiles', q:'¿Cómo se dice "No entiendo"?',
    opts:['Ich weiß nicht.','Ich spreche kein Deutsch.','Ich verstehe nicht.','Ich lerne Deutsch.'], ans:2,
    expl:'"Ich verstehe nicht." = No entiendo. La frase más usada en las primeras semanas. Otras útiles: "Können Sie das wiederholen?" (¿Puede repetir?) y "Langsamer bitte" (más despacio, por favor). 🐢',
    tip:'verstehen (entender) · wiederholen (repetir) · langsam (despacio) · Ich lerne noch = todavía aprendo' },

  { type:'mc', cat:'Gramática — Pronombres', q:'¿Qué significa "Wir"?',
    opts:['Ustedes','Ellos','Nosotros','Yo'], ans:2,
    expl:'"Wir" = nosotros/as. Wir lernen Deutsch = Aprendemos alemán. Wir sind aus Mexiko = Somos de México. Wir lieben Tacos = Amamos los tacos. Tres frases fundamentales para la vida. 🌮',
    tip:'ich (yo) · du (tú) · er/sie/es (él/ella/eso) · wir (nosotros) · ihr (vosotros) · sie (ellos)' },

  { type:'mc', cat:'Gramática — Verbos', q:'¿Cómo se dice "Ella trabaja en Berlín"?',
    opts:['Sie arbeite in Berlin.','Sie arbeitest in Berlin.','Sie arbeitet in Berlin.','Sie arbeiten in Berlin.'], ans:2,
    expl:'"Sie arbeitet in Berlin." Para er/sie/es los verbos regulares terminan en -t. arb-EITEN → sie arbeit-ET. Simple y consistente. Los alemanes viven en Berlín, trabajan en Berlín, se quejan del frío de Berlín, y no se van. 🏙️',
    tip:'Verbos regulares → er/sie/es siempre: radical + -t · arbeiten → arbeitet' },

  { type:'mc', cat:'Gramática — Verbos', q:'¿Cómo se dice "Me gusta bailar" en alemán?',
    opts:['Ich tanze nicht gern.','Ich kann tanzen.','Ich tanze gern.','Ich muss tanzen.'], ans:2,
    expl:'"Ich tanze gern" = Me gusta bailar. GERN después del verbo = me gusta hacer eso. Ich esse GERN Tacos (me gusta comer tacos), ich tanze GERN (me gusta bailar). Aprende GERN y úsalo todo el tiempo. 💃',
    tip:'GERN + verbo = me gusta · Ich esse gern = me gusta comer · Ich tanze gern = me gusta bailar' },

  { type:'mc', cat:'Gramática — Verbos', q:'¿Qué significa "trinken"?',
    opts:['Comer','Caminar','Beber/Tomar','Dormir'], ans:2,
    expl:'"Trinken" = beber/tomar. Ich trinke Wasser = Bebo agua. GERN trinken = beber con gusto. Los alemanes toman mucho café y cerveza, raramente al mismo tiempo. Ich trinke gern Kaffee = Me gusta tomar café.',
    tip:'trinken (beber) · essen (comer) · schlafen (dormir) · gehen (ir) · kommen (venir)' },

  { type:'mc', cat:'Gramática — Verbos', q:'¿Qué significa "trinken"?',
    opts:['Comer','Caminar','Beber/Tomar','Dormir'], ans:2,
    expl:'"Trinken" = beber/tomar. Ich trinke Wasser = Bebo agua. GERN trinken = beber con gusto. Los alemanes toman mucho café y cerveza, raramente al mismo tiempo. Ich trinke gern Kaffee = Me gusta tomar café.',
    tip:'trinken(beber) · essen(comer) · schlafen(dormir) · gehen(ir) · kommen(venir)' },

  { type:'word_order', cat:'Gramática — Construye la frase', q:'Construye la frase:', hint:'(Hoy voy al supermercado — que cierra a las 8pm en Alemania.)',
    words:['Heute','gehe','ich','in','den','Supermarkt'],
    ans:'Heute gehe ich in den Supermarkt',
    expl:'Adverbio (Heute) al inicio → inversión (verbo antes del sujeto). In den Supermarkt = acusativo masculino (movimiento hacia). ¡Recuerda: cierra a las 8pm! 🛒',
    tip:'Inversión: tiempo/lugar al inicio → verbo + sujeto (regla V2)' },
],

// ─────────────────────────────────────────────────
// NUMBERS & TIME (30)
// ─────────────────────────────────────────────────
numbers: [
  { type:'mc', cat:'Números — Del 1 al 5', q:'¿Cómo se dice "tres" en alemán?',
    opts:['zwei','vier','drei','fünf'], ans:2,
    expl:'"Drei" = tres. 1-5: eins, zwei, drei, vier, fünf. Dato: al pedir tres cervezas en Alemania, puedes levantar el pulgar, índice y dedo medio (al revés que en México). Sistema de dedos diferente. Posible malentendido. 🍺',
    tip:'eins(1) · zwei(2) · drei(3) · vier(4) · fünf(5)' },

  { type:'mc', cat:'Números — Del 6 al 10', q:'¿Qué número es "acht"?',
    opts:['6','7','8','9'], ans:2,
    expl:'"Acht" = ocho. También: Achtung! = ¡Atención/Cuidado! Achterbahn = montaña rusa (el camino del ocho por su forma). Si ves "Achtung!" en Alemania, no es una película de guerra — es una señal real.',
    tip:'sechs(6) · sieben(7) · acht(8) · neun(9) · zehn(10)' },

  { type:'mc', cat:'Números — Del 11 al 20', q:'¿Cómo se dice "once" en alemán?',
    opts:['zehn','elf','zwölf','dreizehn'], ans:1,
    expl:'"Elf" = once. ¡Como el personaje de Stranger Things! 11 y 12 son especiales (elf, zwölf). Del 13 en adelante sigue un patrón: dreizehn (13), vierzehn (14), fünfzehn (15)... como -teen en inglés. 🎮',
    tip:'elf(11) · zwölf(12) · dreizehn(13) · vierzehn(14) · fünfzehn(15)' },

  { type:'mc', cat:'Números — Del 16 al 20', q:'¿Qué número es "zwanzig"?',
    opts:['12','15','18','20'], ans:3,
    expl:'"Zwanzig" = veinte. 20-90: zwanzig(20), dreißig(30), vierzig(40), fünfzig(50), sechzig(60), siebzig(70), achtzig(80), neunzig(90). Los precios en Alemania: 4,99€ = vier Euro neunundneunzig. Todo exacto.',
    tip:'zwanzig(20) · dreißig(30) · vierzig(40) · fünfzig(50) · sechzig(60)' },

  { type:'mc', cat:'Números — Compuestos', q:'¿Cómo se dice "treinta y dos" en alemán?',
    opts:['dreißig zwei','zweidreißig','zweiunddreißig','dreißigzwei'], ans:2,
    expl:'"Zweiunddreißig" = 32. Los números van AL REVÉS: dos-Y-treinta. Como si en español dijéramos "dos y treinta". Es UNA palabra. Los alemanes no dudan en crear palabras kilométricas. 📏',
    tip:'Patrón: unidades + und + decenas · 32 = zweiunddreißig · 45 = fünfundvierzig' },

  { type:'mc', cat:'Números — Grandes', q:'¿Cómo se dice "cien" en alemán?',
    opts:['tausend','hundert','million','zig'], ans:1,
    expl:'"Hundert" = cien. Einhundert = 100. Tausend = 1.000. En Alemania los puntos y comas en números van al revés del inglés: 1.000 = mil, 1,5 = uno punto cinco. Otro sistema diferente al mexicano.',
    tip:'hundert = 100 · tausend = 1.000 · eine Million = 1.000.000' },

  { type:'mc', cat:'La hora — Pregunta', q:'¿Cómo se pregunta la hora?',
    opts:['Wie viel kostet es?','Wie viel Uhr ist es?','Wie alt bist du?','Was ist das?'], ans:1,
    expl:'"Wie viel Uhr ist es?" = ¿Qué hora es? Respuesta: "Es ist drei Uhr" = Son las tres. Fundamental en Alemania donde TODO tiene horario exacto: trenes, citas, reuniones, cenas de abuela que empiezan a las 18:00 en punto. ⏰',
    tip:'Wie viel Uhr ist es? = ¿Qué hora es? · Es ist... Uhr = Son las...' },

  { type:'mc', cat:'La hora — Halb', q:'"Es ist halb drei" — ¿Qué hora es?',
    opts:['3:00','3:30','2:30','2:00'], ans:2,
    expl:'"Halb drei" = 2:30. ¡TRAMPA! "Halb" + hora = MEDIA hora ANTES de esa hora. Halb drei = mitad del camino hacia las 3 = 2:30. Viki llegó a las 3:00 cuando le dijeron halb drei. El malentendido favorito de los turistas en Alemania. 🐕',
    tip:'halb drei = 2:30 · halb sieben = 6:30 · halb = "mitad de camino HACIA esa hora"' },

  { type:'mc', cat:'La hora — Cuartos', q:'¿Cómo se dice "3:15" en alemán?',
    opts:['halb vier','Viertel nach drei','Viertel vor drei','drei Uhr vierzig'], ans:1,
    expl:'"Viertel nach drei" = 3:15 (un cuarto DESPUÉS de las tres). Para 3:45: "Viertel vor vier" = un cuarto ANTES de las cuatro. También válido: "drei Uhr fünfzehn" (formato digital). Los alemanes usan ambas formas.',
    tip:'Viertel nach = y cuarto · Viertel vor = menos cuarto · halb = y media (¡cuidado!)' },

  { type:'mc', cat:'Días de la semana', q:'¿Cómo se llama el lunes en alemán?',
    opts:['Dienstag','Montag','Mittwoch','Donnerstag'], ans:1,
    expl:'"Montag" = lunes. Los días: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. Sonntag = día del sol. Día sagrado donde TODO cierra. ¡Todo! Es ley alemana desde 1956. ☀️',
    tip:'Mo-Di-Mi-Do-Fr-Sa-So · ¡Sonntag todo cerrado! — incluyendo supermercados' },

  { type:'mc', cat:'Días de la semana', q:'¿Qué día es "Freitag"?',
    opts:['Jueves','Viernes','Sábado','Miércoles'], ans:1,
    expl:'"Freitag" = viernes. Viene de Freya, diosa nórdica del amor (igual que Friday en inglés). Los alemanes también esperan el viernes. Su versión del TGIF: más callada, pero igualmente presente. 🎉',
    tip:'Freitag (viernes) · Samstag (sábado) · Sonntag (domingo) · Wochenende = fin de semana' },

  { type:'mc', cat:'Meses', q:'¿Cómo se dice "octubre" en alemán?',
    opts:['September','November','Oktober','Dezember'], ans:2,
    expl:'"Oktober" = octubre. El mes más importante de Baviera. Dato: el Oktoberfest empieza en SEPTIEMBRE. Los alemanes son tan detallistas que hasta su festival más famoso tiene trampa de nombre. 🍺',
    tip:'Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez' },

  { type:'mc', cat:'Meses', q:'¿Qué mes es "Mai"?',
    opts:['Marzo','Abril','Mayo','Junio'], ans:2,
    expl:'"Mai" = mayo. ¡El mes del 5 de Mayo! Dato cultural: el 5 de Mayo casi no se celebra en México (es regional de Puebla), pero en EEUU lo celebran más que en México. Los alemanes no entienden nada de esto. 🇲🇽',
    tip:'März(marzo) · April(abril) · Mai(mayo) · Juni(junio) · Juli(julio) · August(agosto)' },

  { type:'mc', cat:'Estaciones', q:'¿Cómo se dice "invierno" en alemán?',
    opts:['Frühling','Sommer','Herbst','Winter'], ans:3,
    expl:'"Winter" = invierno. En Alemania dura de noviembre a marzo: muy oscuro, muy frío, amanece a las 8am y oscurece a las 4pm. Los alemanes desarrollaron el Gemütlichkeit (calidez hogareña) para sobrevivir. ❄️',
    tip:'Frühling(primavera) · Sommer(verano) · Herbst(otoño) · Winter(invierno)' },

  { type:'mc', cat:'Estaciones', q:'¿Cómo se dice "primavera" en alemán?',
    opts:['Herbst','Winter','Frühling','Sommer'], ans:2,
    expl:'"Frühling" = primavera. Früh = temprano. En Alemania la primavera es ÉPICA: tras 5 meses de gris, de repente hay flores y alemanes con camisetas a 12°C. La tolerancia al frío es otra especie. 🌸',
    tip:'Frühling = primavera (de früh = temprano) · im Frühling = en primavera' },

  { type:'mc', cat:'Números — Cero', q:'¿Cómo se dice "cero" en alemán?',
    opts:['nichts','nein','null','leer'], ans:2,
    expl:'"Null" = cero. En teléfonos y códigos se dice "null": 0052 = null, null, fünf, zwei. En fútbol, "0:0" se dice "null zu null" = empate a cero. México 1 — Alemania 0 en 2018 = eins zu null. 🇲🇽⚽',
    tip:'null = 0 · en teléfono cada dígito se dice solo · null zu null = 0-0 en fútbol' },

  { type:'mc', cat:'Precios', q:'"Das kostet zwei Euro fünfzig" — ¿Cuánto cuesta?',
    opts:['2,05 €','25 €','2,50 €','0,25 €'], ans:2,
    expl:'"Zwei Euro fünfzig" = 2,50 €. Una Bratwurst en Berlín cuesta unos 3-4 €. Un taco en la CDMX, unos 20 pesos (aprox. 1 €). La economía del antojo tiene ganador claro: México. 🌮',
    tip:'X Euro Y (céntimos) · 3,99 = drei Euro neunundneunzig · Das kostet... = Cuesta...' },

  { type:'mc', cat:'Números — Ordinales', q:'¿Cómo se dice "primero/primera"?',
    opts:['einste','erste','einte','erster'], ans:1,
    expl:'"Erste" = primero/a (forma básica). Los ordinales: erste(1°), zweite(2°), dritte(3°), vierte(4°), fünfte(5°)... "Zum ersten Mal lerne ich Deutsch" = Por primera vez aprendo alemán. ¡Momento histórico para Liz! 🎊',
    tip:'erste(1°) · zweite(2°) · dritte(3°) · vierte(4°) · fünfte(5°) · zehnte(10°)' },

  { type:'mc', cat:'Tiempo — Adverbios', q:'¿Qué significa "jetzt"?',
    opts:['Después','Antes','Ahora','Nunca'], ans:2,
    expl:'"Jetzt" = ahora. Jetzt lerne ich Deutsch = Ahora aprendo alemán. "Nicht jetzt" = no ahora. La respuesta alemana cuando les propones hablar de sentimientos o hacer algo espontáneo. 😐',
    tip:'jetzt(ahora) · später(después) · früher(antes) · nie(nunca) · immer(siempre)' },

  { type:'mc', cat:'Tiempo — Hoy/Ayer/Mañana', q:'¿Cómo se dice "hoy" en alemán?',
    opts:['gestern','morgen','heute','übermorgen'], ans:2,
    expl:'"Heute" = hoy. Heute lerne ich Deutsch = Hoy aprendo alemán. CUIDADO: "morgen" = mañana Y también "la mañana". Morgen früh = mañana por la mañana. El alemán ama la ambigüedad en palabras específicas. 🌅',
    tip:'heute(hoy) · gestern(ayer) · morgen(mañana) · übermorgen(pasado mañana)' },

  { type:'mc', cat:'Tiempo — Frecuencia', q:'¿Qué significa "immer"?',
    opts:['A veces','Nunca','Siempre','A menudo'], ans:2,
    expl:'"Immer" = siempre. Escala: immer(siempre), oft(seguido), manchmal(a veces), selten(rara vez), nie(nunca). Los alemanes son immer pünktlich. Los tacos son immer gut. Dos verdades universales. 🌮',
    tip:'immer(siempre) · oft(seguido) · manchmal(a veces) · selten(rara vez) · nie(nunca)' },

  { type:'mc', cat:'Días — Adverbios', q:'¿Cómo se dice "cada sábado" en alemán?',
    opts:['jeden Samstag','Samstag jeden','im Samstag','am jedem Samstag'], ans:0,
    expl:'"Jeden Samstag" = cada sábado. Jeden = cada (acusativo masculino de jeder). Jeden Tag = cada día. Jeden Montag = cada lunes. Jeden Samstag tanze ich Salsa = Cada sábado bailo salsa. 💃',
    tip:'jeden + día (acusativo) = cada... · jeden Tag(día) · jede Woche(semana) · jeden Monat(mes)' },

  { type:'mc', cat:'Moneda', q:'¿Cuál es la moneda de Alemania?',
    opts:['der Franc','das Pfund','der Euro','die Mark'], ans:2,
    expl:'"Der Euro" = el euro. Antes era el Deutsche Mark (DM). Los alemanes mayores aún convierten mentalmente precios a marcos. Como los mexicanos mayores que aún piensan en "viejos pesos". La memoria monetaria dura décadas. 💶',
    tip:'Euro = € · Cent = céntimo · zahlen = pagar · Wechselgeld = cambio/vuelto · Rechnung = cuenta' },

  { type:'mc', cat:'Números — Teléfono', q:'¿Cómo dices el número "21" en alemán?',
    opts:['zwanzigein','einundzwanzig','zweiundzwanzig','zwanzigeins'], ans:1,
    expl:'"Einundzwanzig" = 21. Literalmente: "uno Y veinte". Las unidades ANTES que las decenas. Como en inglés "twenty-one" pero al revés: one-and-twenty. 21 tacos por favor: einundzwanzig Tacos, bitte. 🌮',
    tip:'21 = einundzwanzig · 32 = zweiunddreißig · 45 = fünfundvierzig · 99 = neunundneunzig' },

  { type:'mc', cat:'Fechas', q:'¿Cómo se escribe la fecha en Alemania?',
    opts:['Mes/Día/Año (EEUU)','Día.Mes.Año (Europa)','Año/Mes/Día (Japón)','Solo con palabras'], ans:1,
    expl:'En Alemania: DÍA.MES.AÑO. El 16 de septiembre (¡Independencia de México! 🇲🇽) = 16.09. Los americanos escriben 09/16. El mundo no se pone de acuerdo en nada.',
    tip:'16. September = 16 de septiembre · der 16. September = el 16 de septiembre' },

  { type:'mc', cat:'La hora — Formato', q:'¿Qué formato de hora usan los alemanes oficialmente?',
    opts:['Solo 12h con AM/PM','Solo 24h','Los dos por igual','Solo palabras'], ans:2,
    expl:'Los alemanes usan AMBOS formatos. El de 24h es oficial (trenes, horarios): 15:00 Uhr = 3pm. En conversación informal también dicen "drei Uhr nachmittags". El tren dice 14:37 — y llega a las 14:37. A veces. 🚂',
    tip:'15:00 = fünfzehn Uhr · nachmittags = por la tarde · abends = por la noche · morgens = por la mañana' },

  { type:'mc', cat:'Cantidades', q:'¿Cómo se dice "muchos" en alemán?',
    opts:['wenig','ein bisschen','viel/viele','genug'], ans:2,
    expl:'"Viel" = mucho (incontables) · "Viele" = muchos (contables). Ich habe viel Zeit = Tengo mucho tiempo. Ich habe viele Tacos = Tengo muchos tacos. Viele Tacos ist immer eine gute Idee. 🌮',
    tip:'viel(mucho) · viele(muchos) · wenig(poco) · wenige(pocos) · ein bisschen(un poco)' },

  { type:'mc', cat:'Números — Cantidades', q:'¿Cómo se dice "dos veces por semana"?',
    opts:['zwei Woche','zweimal Woche','zweimal pro Woche','zwei pro Woche'], ans:2,
    expl:'"Zweimal pro Woche" = dos veces por semana. Einmal(1x), zweimal(2x), dreimal(3x). Pro Woche = por semana. Ich gehe zweimal pro Woche ins Gym = Voy al gym dos veces por semana. Los alemanes van cuatro o cinco. 💪',
    tip:'einmal(1x) · zweimal(2x) · dreimal(3x) · pro Woche(por semana) · täglich(diariamente)' },

  { type:'mc', cat:'Números — Expresiones', q:'¿Cómo se dice "a tiempo / puntualmente"?',
    opts:['zu spät','zu früh','pünktlich','sofort'], ans:2,
    expl:'"Pünktlich" = puntual. Sagrado en Alemania. Llegar 5 minutos tarde es una falta moral grave. En México, "a tiempo" puede significar 30 minutos después. Dos culturas, dos filosofías del tiempo. ⏰',
    tip:'pünktlich(puntual) · zu spät(tarde) · zu früh(temprano) · sofort(ahora mismo)' },

  { type:'word_order', cat:'Números — Construye', q:'Construye la frase:', hint:'(Hoy es el dieciséis de septiembre — ¡Viva México!)',
    words:['Heute','ist','der','sechzehnte','September'],
    ans:'Heute ist der sechzehnte September',
    expl:'El 16 de septiembre = der sechzehnte September. Ordinales en alemán: sechzehn → sechzehnte (+ -te). ¡Viva México! 🇲🇽🎉',
    tip:'Fechas: der + ordinal + mes · der erste Januar = el 1° de enero · der dritte Oktober = 3 de oct.' },
],

// ─────────────────────────────────────────────────
// GYM & FITNESS (30)
// ─────────────────────────────────────────────────
gym: [
  { type:'mc', cat:'Gym — Instalaciones', q:'¿Cómo se dice "el gimnasio" en alemán?',
    opts:['das Schwimmbad','das Fitnessstudio','der Sportplatz','das Stadion'], ans:1,
    expl:'"Das Fitnessstudio" = el gimnasio. Los alemanes van al gym a entrenar, no a tomarse selfies. El gym alemán típico: sin reggaeton, sin influencers, solo gente seria levantando cosas pesadas a las 6am. 💪',
    tip:'Fitnessstudio = gym · Turnhalle = gimnasio escolar/deportivo · Schwimmbad = alberca' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "el músculo" en alemán?',
    opts:['der Knochen','der Muskel','das Gelenk','die Sehne'], ans:1,
    expl:'"Der Muskel" = el músculo. Coloquialmente: "Muckis" para los bíceps. Ich habe starke Muskeln = Tengo músculos fuertes. Universal en todos los idiomas, en todos los gimnasios del mundo. 💪',
    tip:'Muskel = músculo · Knochen = hueso · Gelenk = articulación · Sehne = tendón' },

  { type:'mc', cat:'Gym — Ejercicios', q:'¿Qué significa "laufen" en el gym?',
    opts:['Nadar','Levantar pesas','Correr / caminar','Hacer yoga'], ans:2,
    expl:'"Laufen" = correr/caminar. Los alemanes AMAN correr en el parque, bajo la lluvia, en invierno, con cara seria. "Ich laufe jeden Tag" = Corro todos los días. Los parques alemanes los domingos parecen una maratón masiva. 🏃',
    tip:'laufen(correr) · schwimmen(nadar) · Rad fahren(andar en bici) · trainieren(entrenar)' },

  { type:'mc', cat:'Gym — Ejercicios', q:'¿Qué son "Kniebeugen"?',
    opts:['Flexiones','Dominadas','Sentadillas','Abdominales'], ans:2,
    expl:'"Kniebeugen" = sentadillas. Knie = rodilla, beugen = doblar. ¡Doblar las rodillas! El alemán describe todo literalmente. Leg day en alemán: Beintraining. Nadie escapa al Beintraining. Universal. 🦵',
    tip:'Kniebeugen(sentadillas) · Liegestütze(flexiones) · Klimmzüge(dominadas) · Sit-ups = Sit-ups' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "la espalda" en alemán?',
    opts:['der Bauch','der Rücken','die Schulter','die Brust'], ans:1,
    expl:'"Der Rücken" = la espalda. Rückenschmerzen = dolor de espalda. La queja #1 de Alemania. Casi un deporte nacional. Los alemanes van al médico, hacen fisioterapia, y siguen quejándose hasta los 90 años. 💆',
    tip:'Rücken(espalda) · Bauch(abdomen) · Brust(pecho) · Schulter(hombro) · Bein(pierna)' },

  { type:'mc', cat:'Gym — Vocabulario', q:'¿Qué significa "trainieren"?',
    opts:['Descansar','Comer proteína','Entrenar','Lesionarse'], ans:2,
    expl:'"Trainieren" = entrenar. Ich trainiere dreimal pro Woche = Entreno tres veces por semana. Los instructores alemanes en el gym son MUY serios. Sin "¡Tú puedes, campeón!", solo correcciones técnicas en voz baja. 💪',
    tip:'trainieren(entrenar) · das Training = entrenamiento · der Trainer = entrenador/a' },

  { type:'mc', cat:'Gym — Rutina', q:'¿Cómo se dice "el calentamiento"?',
    opts:['die Abkühlung','das Aufwärmen','die Verletzung','die Pause'], ans:1,
    expl:'"Das Aufwärmen" = el calentamiento. Auf (activo/arriba) + Wärmen (calentar). Los alemanes son metódicos: Aufwärmen → Training → Dehnen (estirar) → Abkühlen (enfriar). Todo con protocolo. Sin saltarse pasos. 🔥',
    tip:'Aufwärmen(calentamiento) · Dehnen(estirar) · Abkühlen(enfriamiento)' },

  { type:'mc', cat:'Gym — Nutrición', q:'¿Cómo se dice "la proteína" en alemán?',
    opts:['die Kohlenhydrate','das Eiweiß','das Fett','die Vitamine'], ans:1,
    expl:'"Das Eiweiß" = proteína. Literalmente: "blanco de huevo" 🥚. Für Muskeln braucht man Eiweiß = Para músculos se necesita proteína. Los alemanes la obtienen de salchichas. No es exactamente lo mismo que pollo a la plancha, pero funciona.',
    tip:'Eiweiß/Protein = proteína · Kohlenhydrate = carbohidratos · Fett = grasa · Kalorien = calorías' },

  { type:'mc', cat:'Gym — Motivación', q:'¿Cómo se dice "¡No te rindas!"?',
    opts:['Aufhören!','Gib nicht auf!','Langsamer!','Genug!'], ans:1,
    expl:'"Gib nicht auf!" = ¡No te rindas! Aufgeben = rendirse. Nicht = no. Gib NICHT auf. Lo que Viki te ladra desde la cinta de correr. En alemán, dicho con cara seria pero genuino apoyo emocional. 🐕',
    tip:'aufgeben(rendirse) → imperativo: gib auf · NICHT = no · Gib nicht auf! = ¡No te rindas!' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Qué son "die Bauchmuskeln"?',
    opts:['Los bíceps','Los glúteos','Los abdominales','Los cuádriceps'], ans:2,
    expl:'"Die Bauchmuskeln" = los abdominales. Bauch = barriga, Muskeln = músculos. El "Waschbrettbauch" = tableta de chocolate (literalmente: barriga de tabla de lavar). Meta universal en todos los idiomas. 🧱',
    tip:'Bauch(barriga) · Bauchmuskeln(abdominales) · Waschbrettbauch(tableta) · Sixpack = Sixpack' },

  { type:'mc', cat:'Gym — Vocabulario', q:'¿Qué son "Liegestütze"?',
    opts:['Sentadillas','Flexiones de brazos (push-ups)','Abdominales','Zancadas'], ans:1,
    expl:'"Liegestütze" = flexiones/push-ups. Liege (acostado) + Stütze (soporte) = "apoyo en posición acostada". El alemán lo describe literalmente. Ich mache 20 Liegestütze = Hago 20 flexiones. 💪',
    tip:'Liegestütze(flexiones) · Kniebeugen(sentadillas) · Ausfallschritte(zancadas)' },

  { type:'mc', cat:'Gym — Equipo', q:'¿Qué es "die Hantel"?',
    opts:['La caminadora','La mancuerna / pesa','La barra olímpica','La colchoneta'], ans:1,
    expl:'"Die Hantel" = la mancuerna/pesa. Kurzhantel = mancuerna corta, Langhantel = barra larga. Hanteln heben = levantar pesas. Los alemanes tienen una palabra específica para cada tipo. Como las familias mexicanas tienen apodos específicos para cada primo. 🏋️',
    tip:'Hantel(mancuerna) · Langhantel(barra) · Laufband(caminadora) · Matte(colchoneta)' },

  { type:'mc', cat:'Gym — Motivación', q:'¿Cómo se dice "¡Tú puedes!"?',
    opts:['Du kannst es!','Du musst es!','Du sollst es!','Du willst es!'], ans:0,
    expl:'"Du kannst es!" = ¡Tú puedes! Können = poder. Du kannst = tú puedes. Es = eso/lo. ¡Du kannst Deutsch lernen! = ¡Puedes aprender alemán! Viki siempre dice "Du kannst es, Liz!" — pero en chihuahua. 🐕',
    tip:'Du kannst es! (¡Tú puedes!) · Ich glaube an dich! (¡Creo en ti!) · Weiter! (¡Sigue!)' },

  { type:'mc', cat:'Gym — Tiempo', q:'¿Qué significa "täglich"?',
    opts:['A veces','Los fines de semana','Diariamente','Semanalmente'], ans:2,
    expl:'"Täglich" = diariamente. Tag = día. Los alemanes que van al gym täglich son los que llegan a las 6am. Con audífonos de techno berlinés. Sin hablar con nadie. Con cara de total concentración. 🎧',
    tip:'täglich(diario) · wöchentlich(semanal) · monatlich(mensual) · jährlich(anual)' },

  { type:'mc', cat:'Gym — Fitness', q:'¿Cómo se dice "la resistencia / el aguante"?',
    opts:['die Kraft','die Schnelligkeit','die Ausdauer','die Flexibilität'], ans:2,
    expl:'"Die Ausdauer" = la resistencia/aguante. Los alemanes tienen mucha Ausdauer — para el deporte Y para hacer fila ordenadamente durante horas sin quejarse. Dos habilidades igualmente impresionantes. 🏃',
    tip:'Ausdauer(resistencia) · Kraft(fuerza) · Schnelligkeit(velocidad) · Flexibilität(flexibilidad)' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "el hombro"?',
    opts:['der Nacken','die Schulter','der Ellbogen','das Handgelenk'], ans:1,
    expl:'"Die Schulter" = el hombro. Schultertraining = entrenamiento de hombros. "Ich habe Schulterschmerzen" = Me duelen los hombros. Muy común después del día de pecho. Universal en todos los idiomas del mundo del fitness. 🏋️',
    tip:'Schulter(hombro) · Nacken(nuca) · Ellbogen(codo) · Handgelenk(muñeca) · Faust(puño)' },

  { type:'mc', cat:'Gym — Lesiones', q:'¿Cómo se dice "tengo dolor" en alemán?',
    opts:['Ich bin müde.','Ich habe Schmerzen.','Ich habe Hunger.','Ich bin krank.'], ans:1,
    expl:'"Ich habe Schmerzen" = Tengo dolor. También: Muskelkater = agujetas. Literalmente: "gato muscular". ¿Por qué gato? Nadie sabe. Los alemanes pusieron un gato metafórico en los músculos adoloridos. 😸',
    tip:'Schmerzen(dolor) · Muskelkater(agujetas) · Verletzung(lesión) · Ich bin verletzt = estoy lesionado' },

  { type:'mc', cat:'Gym — Dieta', q:'¿Qué significa "abnehmen"?',
    opts:['Subir de peso','Mantener el peso','Adelgazar / bajar de peso','Ganar músculo'], ans:2,
    expl:'"Abnehmen" = adelgazar. AB (quitar) + NEHMEN (tomar). "Zunehmen" = subir de peso. "Ich möchte abnehmen" = Quiero adelgazar. Frase muy común en enero después de las fiestas, en México Y en Alemania. 🎄',
    tip:'abnehmen(adelgazar) · zunehmen(engordar) · Gewicht(peso) · Diät(dieta) · halten(mantener)' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "los glúteos"?',
    opts:['die Beine','der Hintern','der Bauch','die Schultern'], ans:1,
    expl:'"Der Hintern" (coloquial) o "das Gesäß" (formal/médico) = los glúteos. Gesäßtraining = entrenamiento de glúteos. Una prioridad universal en todos los gimnasios de todos los países del planeta. 🍑',
    tip:'Hintern/Gesäß(glúteos) · Oberschenkel(muslos) · Wade(pantorrilla) · Knie(rodilla)' },

  { type:'mc', cat:'Gym — Equipo', q:'¿Qué es "das Laufband"?',
    opts:['La bicicleta estática','La caminadora','La elíptica','El remo'], ans:1,
    expl:'"Das Laufband" = la caminadora. Laufen (correr) + Band (cinta/banda) = cinta de correr. Muy lógico. Los alemanes que solo caminan en el Laufband mirando el teléfono existen en todos los países. 🚶',
    tip:'Laufband(caminadora) · Fahrrad(bicicleta) · Rudergerät(remo) · Crosstrainer(elíptica)' },

  { type:'mc', cat:'Gym — Descanso', q:'¿Qué es el "Ruhetag"?',
    opts:['Día de entrenamiento fuerte','Día de descanso','Día de cardio','Día de piernas'], ans:1,
    expl:'"Ruhetag" = día de descanso. Ruhe = descanso/quietud, Tag = día. Los músculos crecen durante el Ruhetag. Los alemanes lo saben científicamente y lo aplican con disciplina. Ich brauche einen Ruhetag = Necesito descansar. 😴',
    tip:'Ruhetag(día de descanso) · Ruhe(quietud) · schlafen(dormir) · sich erholen(recuperarse)' },

  { type:'mc', cat:'Gym — Meta', q:'¿Cómo se dice "mi objetivo / meta"?',
    opts:['mein Problem','meine Antwort','mein Ziel','mein Fehler'], ans:2,
    expl:'"Mein Ziel" = mi meta/objetivo. Ziel = meta/destino. "Mein Ziel ist, Deutsch zu lernen" = Mi objetivo es aprender alemán. ¡Y también tener buenos Muskeln! Todo al mismo tiempo, todo con disciplina alemana. 💪🌮',
    tip:'Ziel(meta) · erreichen(alcanzar) · Ich möchte...(quiero/me gustaría...) · schaffen(lograr)' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "la pierna" en alemán?',
    opts:['der Arm','der Rücken','das Bein','die Hand'], ans:2,
    expl:'"Das Bein" = la pierna. Beintraining = entrenamiento de piernas. "Treppensteigen ist die Hölle nach dem Beintraining" = Subir escaleras es el infierno después del día de piernas. Traducción universal. 🦵',
    tip:'Bein(pierna) · Oberschenkel(muslo) · Knie(rodilla) · Wade(pantorrilla) · Fuß(pie)' },

  { type:'mc', cat:'Gym — Vocabulario', q:'¿Qué significa "erschöpft"?',
    opts:['Listo para más','Agotado / exhausto','Aburrido','Hidratado'], ans:1,
    expl:'"Erschöpft" = agotado. También coloquial: "kaputt" (reventado). "Ich bin total kaputt" = Estoy totalmente reventado/a. Muy expresivo para una lengua tan precisa. Lo que sientes después del leg day. 😤',
    tip:'erschöpft(agotado) · kaputt(reventado, coloquial) · müde(cansado) · fit(en forma) · stark(fuerte)' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "el brazo" en alemán?',
    opts:['das Bein','der Arm','der Fuß','die Hand'], ans:1,
    expl:'"Der Arm" = el brazo. ¡Casi igual que en inglés! Plural: die Arme. Armtraining = entrenamiento de brazos. "Ich habe starke Arme" = Tengo brazos fuertes. Como Viki — bueno, Viki tiene brazos adorables pero no exactamente fuertes. 🐕',
    tip:'Arm(brazo) · Bein(pierna) · Hand(mano) · Fuß(pie) · Finger(dedo) · Schulter(hombro)' },

  { type:'mc', cat:'Gym — Nutrición', q:'¿Cuántas calorías es "null Kalorien"?',
    opts:['Cero calorías','Pocas calorías','Muchas calorías','No sé cuántas'], ans:0,
    expl:'"Null Kalorien" = cero calorías. Los alemanes leen las etiquetas nutricionales SIEMPRE. Hasta en los tacos. Especialmente en los tacos. Kalorienarm = bajo en calorías, kalorienfrei = sin calorías. 📊',
    tip:'Kalorien(calorías) · kalorienarm(bajo) · kalorienfrei(sin calorías) · kcal = kcal (igual)' },

  { type:'mc', cat:'Gym — Rutina', q:'¿Qué significa "Aufwärmen vor dem Training"?',
    opts:['Enfriarse después','Comer antes','Calentar antes de entrenar','Ducharse después'], ans:2,
    expl:'"Aufwärmen vor dem Training" = calentar antes del entrenamiento. Vor = antes de. Los alemanes tienen MUY claro el protocolo. Saltarse el calentamiento en un gym alemán es como llegar tarde: un escándalo silencioso. 😤',
    tip:'vor(antes de) · nach(después de) · während(durante) + dativo · immer aufwärmen!' },

  { type:'mc', cat:'Gym — Cuerpo', q:'¿Cómo se dice "el abdomen / la barriga" en alemán?',
    opts:['der Rücken','der Bauch','die Brust','die Hüfte'], ans:1,
    expl:'"Der Bauch" = el abdomen/barriga. Bauchtraining = entrenamiento abdominal. "Ich habe Bauchschmerzen" = Me duele el estómago. También: Bauchnabel = ombligo. El alemán tiene palabras para todo el cuerpo. 💪',
    tip:'Bauch(barriga/abdomen) · Brust(pecho) · Rücken(espalda) · Hüfte(cadera)' },

  { type:'mc', cat:'Gym — Vocabulario', q:'¿Cómo se dice "la pausa / el descanso entre series"?',
    opts:['die Verletzung','die Aufwärmung','die Pause','das Ziel'], ans:2,
    expl:'"Die Pause" = la pausa/descanso. Los alemanes toman sus pausas muy en serio — en el trabajo Y en el gym. Eine Pause machen = tomar un descanso. Keine Pause! = ¡Sin descanso! (lo que dice el entrenador serio). ☕',
    tip:'Pause(pausa) · Pausenzeit(tiempo de descanso) · Erholung(recuperación) · Satz(serie)' },

  { type:'word_order', cat:'Gym — Construye', q:'Construye la frase:', hint:'(Voy al gimnasio tres veces por semana.)',
    words:['Ich','gehe','dreimal','pro','Woche','ins','Fitnessstudio'],
    ans:'Ich gehe dreimal pro Woche ins Fitnessstudio',
    expl:'Dreimal pro Woche = 3 veces/semana. Ins = in das (acusativo neutro, movimiento). TEKAMOLO: tiempo (dreimal) antes que lugar (Fitnessstudio). 💪',
    tip:'dreimal pro Woche = 3x/semana · ins = in das (movimiento hacia neutro)' },
],

// ─────────────────────────────────────────────────
// DANCE & MUSIC (30)
// ─────────────────────────────────────────────────
dance: [
  { type:'mc', cat:'Baile — Vocabulario', q:'¿Cómo se dice "bailar" en alemán?',
    opts:['singen','tanzen','spielen','springen'], ans:1,
    expl:'"Tanzen" = bailar. Los alemanes bailan el Schuhplattler en el Oktoberfest: se golpean los muslos y zapatos al ritmo. Muy diferente a la salsa, pero con igual entusiasmo y más cerveza. 💃',
    tip:'tanzen(bailar) · singen(cantar) · spielen(tocar/jugar) · hören(escuchar) · zuhören(escuchar atentamente)' },

  { type:'mc', cat:'Baile — Me gusta', q:'¿Cómo se dice "Me gusta bailar"?',
    opts:['Ich tanze nicht gern.','Ich kann tanzen.','Ich tanze gern.','Ich muss tanzen.'], ans:2,
    expl:'"Ich tanze gern" = Me gusta bailar. GERN después del verbo = me gusta hacer eso. Ich esse GERN Tacos. Ich tanze GERN Salsa. Aprende GERN y tu vida en alemán mejorará inmediatamente. 💃',
    tip:'GERN + verbo = me gusta · Ich tanze gern Salsa = Me gusta bailar salsa' },

  { type:'mc', cat:'Baile — Géneros', q:'¿Cómo se dice "la salsa" en alemán?',
    opts:['der Walzer','die Polka','die Salsa','der Tango'], ans:2,
    expl:'"Die Salsa" = la salsa. ¡Igual! Las clases de baile latino son SUPER populares en Alemania. En Berlín hay varios clubes de salsa. Llegas de México y tienes más credibilidad que todos los demás bailando. Ventaja injusta. 💃🇲🇽',
    tip:'die Salsa · die Cumbia · der Mambo · der Merengue — todos igual en alemán' },

  { type:'mc', cat:'Baile — Pista', q:'¿Cómo se dice "la pista de baile"?',
    opts:['die Bühne','die Tanzfläche','der Konzertsaal','das Publikum'], ans:1,
    expl:'"Die Tanzfläche" = la pista de baile. Tanzen (bailar) + Fläche (superficie). La Tanzfläche del Berghain en Berlín es mundialmente famosa. Aunque primero tienes que pasar al portero, que rechaza a más del 80% de la gente. 🕺',
    tip:'Tanzfläche(pista de baile) · Bühne(escenario) · Disco/Club(discoteca)' },

  { type:'mc', cat:'Baile — Preguntar', q:'¿Cómo se dice "¿Quieres bailar conmigo?"?',
    opts:['Kannst du tanzen?','Magst du Tanzen?','Willst du mit mir tanzen?','Tanzst du gern?'], ans:2,
    expl:'"Willst du mit mir tanzen?" = ¿Quieres bailar conmigo? WOLLEN = querer. MIT MIR = conmigo (mit + dativo: ich → mir). La pregunta más importante en cualquier idioma, formulada con directa eficiencia alemana. 💃🕺',
    tip:'Willst du...? = ¿Quieres...? · mit mir = conmigo · mit dir = contigo · mit uns = con nosotros' },

  { type:'mc', cat:'Música — Vocabulario', q:'¿Cómo se dice "la música" en alemán?',
    opts:['der Film','die Musik','das Buch','das Spiel'], ans:1,
    expl:'"Die Musik" = la música. ¡Igual que en español! Música ha sido siempre universal. Alemania produjo: Mozart, Beethoven, Bach, Brahms... y también Rammstein. El rango es impresionante. 🎵',
    tip:'Musik(música) · Lied/Song(canción) · Rhythmus(ritmo) · Melodie(melodía) · Tempo(tempo)' },

  { type:'mc', cat:'Música — Me gusta', q:'¿Cómo se dice "me gusta esa canción"?',
    opts:['Das Lied ist schlecht.','Das Lied gefällt mir.','Ich mag nicht das Lied.','Das Lied ist laut.'], ans:1,
    expl:'"Das Lied gefällt mir" = Me gusta esa canción. "Gefallen" funciona al revés: la canción hace el trabajo — "la canción ME agrada". Como decir "ese taco me late". El taco/canción es el sujeto activo. 🎵',
    tip:'"gefallen" al revés: Das gefällt mir = eso me gusta · Das Lied gefällt mir sehr = me gusta mucho' },

  { type:'mc', cat:'Música — Instrumentos', q:'¿Cómo se dice "la guitarra" en alemán?',
    opts:['die Trompete','die Geige','die Gitarre','die Flöte'], ans:2,
    expl:'"Die Gitarre" = la guitarra. ¡Muy parecido! Universal y global. En México para mariachis y guitarreros callejeros. En Alemania para... también muchas cosas, incluyendo las bandas de los bares del Oktoberfest. 🎸',
    tip:'Gitarre(guitarra) · Klavier(piano) · Geige(violín) · Trompete(trompeta) · Flöte(flauta)' },

  { type:'mc', cat:'Música — Expresión', q:'¿Qué significa "Die Musik macht mich glücklich"?',
    opts:['La música me cansa.','La música me pone feliz.','La música es cara.','La música es ruidosa.'], ans:1,
    expl:'"Die Musik macht mich glücklich" = La música me pone feliz. Glücklich = feliz. Macht mich = me hace/pone. Esta estructura: X macht mich Y = X me pone Y. Los tacos auch machen mich glücklich. 🌮🎵',
    tip:'glücklich(feliz) · traurig(triste) · aufgeregt(emocionado) · entspannt(relajado)' },

  { type:'mc', cat:'Baile — Oktoberfest', q:'¿Qué baile es típico de Baviera?',
    opts:['der Walzer','der Schuhplattler','die Polka','das Lindy Hop'], ans:1,
    expl:'"Der Schuhplattler" = baile bávaro donde se golpean zapatos y muslos al ritmo. Schuh = zapato, platteln = golpear. Imagínate esto en una fiesta de XV años. Los bávaros lo hacen con orgullo y traje típico. 👞🎶',
    tip:'Schuhplattler(bávaro) · Dirndl(vestido típico) · Lederhosen(pantalón de cuero) · Tracht = traje típico' },

  { type:'mc', cat:'Música — Clubbing', q:'¿Cómo se dice "la discoteca / el club"?',
    opts:['der Konzertsaal','die Disco / der Club','das Theater','die Oper'], ans:1,
    expl:'"Die Disco" o "der Club" = la discoteca. Berlín tiene la escena clubbing más famosa del mundo. El techno nació ahí tras la caída del Muro en 1989. La UNESCO la declaró Patrimonio Cultural en 2024. 🎧',
    tip:'Disco/Club(discoteca) · DJ = DJ · Techno = techno · feiern(celebrar/fiesta)' },

  { type:'mc', cat:'Música — Techno', q:'¿En qué ciudad nació el techno de club?',
    opts:['Múnich','Frankfurt','Hamburgo','Berlín'], ans:3,
    expl:'¡Berlín! Tras la caída del Muro en 1989, los clubes en fábricas abandonadas de Berlín Este crearon el techno moderno. Berghain, Tresor, Watergate... De las cenizas del comunismo nació la música de baile global. 🕺🔊',
    tip:'Berlín = cuna del techno · 1989 = caída del Muro · Berghain = club más famoso' },

  { type:'mc', cat:'Baile — Expresión', q:'¿Qué significa "Ich kann nicht tanzen"?',
    opts:['No quiero bailar','Me encanta bailar','No sé / No puedo bailar','Bailo muy bien'], ans:2,
    expl:'"Ich kann nicht tanzen" = No sé/puedo bailar. Esta frase... ningún mexicano debería tener que decirla. Pero si la dices, los alemanes la aceptarán con una sonrisa seria y respeto por la honestidad directa. 💃',
    tip:'Ich kann... = yo puedo/sé · Ich kann nicht... = no puedo/no sé · ich kann sehr gut tanzen = bailo muy bien' },

  { type:'mc', cat:'Baile — Invitar', q:'¿Cómo se dice "¿Puedo pedirte este baile?"?',
    opts:['Darf ich mit dir tanzen?','Muss ich mit dir tanzen?','Kann ich tanzen?','Möchtest du Tanzen lernen?'], ans:0,
    expl:'"Darf ich mit dir tanzen?" = ¿Puedo bailar contigo? Dürfen = tener permiso. Mit dir = contigo (mit + dativo de du = dir). Muy elegante. En la pista de baile alemana esto impresiona muchísimo. 🎩💃',
    tip:'dürfen(tener permiso) · mit dir = contigo · Darf ich...? = ¿Puedo/Me permite...?' },

  { type:'mc', cat:'Música — Famosos', q:'¿Cuál compositor famoso era alemán?',
    opts:['Frédéric Chopin','Ludwig van Beethoven','Antonio Vivaldi','Pyotr Tchaikovsky'], ans:1,
    expl:'¡Ludwig van Beethoven! Nació en Bonn, Alemania. Compuso su 9ª Sinfonía cuando ya era SORDO. La "Oda a la Alegría" es el himno de la UE. México responde con José Alfredo Jiménez. Ambos son inmortales. 🎼',
    tip:'Beethoven(Bonn) · Bach(Leipzig) · Brahms(Hamburg) · Wagner(Leipzig) — todos alemanes' },

  { type:'mc', cat:'Música — Banda', q:'¿Cuál banda alemana famosa canta todo en alemán?',
    opts:['ABBA','Coldplay','Rammstein','The Beatles'], ans:2,
    expl:'¡Rammstein! Metal industrial alemán mundialmente famoso. Cantan TODO en alemán — letras filosóficas e intensas. "Du hast" es probablemente la canción en alemán más reconocida globalmente después del himno. 🎸🔥',
    tip:'Rammstein(metal) · Kraftwerk(electrónica pionera) · Nena(pop 80s: "99 Luftballons")' },

  { type:'mc', cat:'Baile — Géneros', q:'¿Cómo se dice "la cumbia" en alemán?',
    opts:['der Tanz','die Cumbia','der Schlager','die Volksmusik'], ans:1,
    expl:'"Die Cumbia" = la cumbia. ¡Igual! Los géneros latinos se usan directamente en alemán. Hay fiestas de cumbia en Berlín. Viki bailaría cumbia felizmente si tuviera piernas más largas para el movimiento de cadera. 🎶🐕',
    tip:'Cumbia · Salsa · Bachata · Merengue — todos se usan igual en alemán' },

  { type:'mc', cat:'Música — Ritmo', q:'¿Cómo se dice "el ritmo" en alemán?',
    opts:['die Melodie','der Rhythmus','die Harmonie','das Tempo'], ans:1,
    expl:'"Der Rhythmus" = el ritmo. ¡Del griego, igual que en español! Los alemanes tienen ritmo excelente para la electrónica y la música clásica. Para la salsa... están mejorando activamente. 🥁',
    tip:'Rhythmus(ritmo) · Melodie(melodía) · Harmonie(armonía) · Tempo(tempo)' },

  { type:'mc', cat:'Música — Concierto', q:'¿Cómo se dice "el concierto"?',
    opts:['die Aufführung','das Konzert','die Vorstellung','das Festival'], ans:1,
    expl:'"Das Konzert" = el concierto. ¡Casi igual! Los conciertos en Alemania empiezan A LA HORA ANUNCIADA. Si llegas 10 minutos tarde, te pierdes el principio. En México llegas 1h tarde y todavía hay telonero. ⏰🎤',
    tip:'Konzert(concierto) · Festival(festival) · Ticket(boleto) · Bühne(escenario) · Probe(ensayo)' },

  { type:'mc', cat:'Baile — Tipos', q:'¿Cómo se dice "el vals" en alemán?',
    opts:['die Polka','der Walzer','der Foxtrot','der Quickstep'], ans:1,
    expl:'"Der Walzer" = el vals. El vals vienés es el padre de todos los valses modernos. En Alemania y Austria se baila en bodas y en el Opernball. Mucho más elegante que el Schuhplattler. Ambos son "baile alemán". Diversidad cultural. 👫',
    tip:'Walzer(vals) · Polka(polca) · Schuhplattler(bávaro) · Tango = Tango · Salsa = Salsa' },

  { type:'mc', cat:'Baile — Vocabulario', q:'¿Qué significa "die Bühne"?',
    opts:['El público','La pista de baile','El escenario','Los parlantes'], ans:2,
    expl:'"Die Bühne" = el escenario. "Auf die Bühne gehen" = subir al escenario. "Die Bühne gehört dir" = el escenario es tuyo. Viki sueña con subir a una Bühne y ladrar en alemán. Sería el show más viral de TikTok. 🐕🎤',
    tip:'Bühne(escenario) · Tanzfläche(pista) · Publikum(público) · Mikrofon(micrófono)' },

  { type:'mc', cat:'Música — Escuchar', q:'¿Cómo se dice "escuchar música"?',
    opts:['Musik machen','Musik hören','Musik lernen','Musik kaufen'], ans:1,
    expl:'"Musik hören" = escuchar música. Hören = escuchar/oír. Ich höre gern Musik = Me gusta escuchar música. Los alemanes escuchan desde Wagner hasta Bad Bunny en el U-Bahn. Sin exteriorizar nada. 🎧',
    tip:'hören(escuchar) · Musik machen(hacer música) · ein Instrument spielen(tocar instrumento)' },

  { type:'mc', cat:'Baile — Sentimientos', q:'¿Cómo se dice "divertido"?',
    opts:['langweilig','traurig','lustig / spaßig','gefährlich'], ans:2,
    expl:'"Lustig" o "spaßig" = divertido/gracioso. "Das ist lustig!" = ¡Qué gracioso! "Das macht Spaß" = eso es divertido. Bailar salsa macht Spaß. Aprender alemán auch. A veces. Dependiendo del día. 😄',
    tip:'lustig/spaßig(divertido) · langweilig(aburrido) · interessant(interesante) · toll(genial)' },

  { type:'mc', cat:'Música — Festivales', q:'¿Cuál es el festival de metal más grande del mundo?',
    opts:['Rock am Ring','Wacken Open Air','Lollapalooza Berlin','Fusion Festival'], ans:1,
    expl:'"Wacken Open Air" = el festival de metal más grande del mundo. En Wacken, Alemania. 85,000 personas, barro, metal a todo volumen, y señores alemanes de 60 años haciendo headbanging con camisas de Iron Maiden. Magnífico. 🤘',
    tip:'Wacken(metal) · Rock am Ring(rock) · Lollapalooza Berlin · Melt! Festival' },

  { type:'mc', cat:'Baile — Cómo poner música', q:'¿Cómo se dice "Pon esa canción" informalmente?',
    opts:['Kannst du das Lied spielen?','Mach das Lied an!','Das Lied ist gut.','Ich mag das Lied.'], ans:1,
    expl:'"Mach das Lied an!" = ¡Pon esa canción! Anmachen = encender/poner (separable). Mach...AN = imperativo. Los alemanes son directos en sus peticiones. Sin "¿podrías por favor si no es mucha molestia...?". Solo: "¡Ponla!" 🎵',
    tip:'anmachen(encender/poner) → mach...an · Imperativo informal = mach! · Stell lauter! = ¡súbele!' },

  { type:'mc', cat:'Música — Expresión', q:'¿Qué significa "Die Musik bewegt mich"?',
    opts:['La música me cansa.','La música me aburre.','La música me mueve / conmueve.','La música es cara.'], ans:2,
    expl:'"Die Musik bewegt mich" = La música me mueve. Bewegen = mover. Doble sentido como en español: mueve físicamente (a bailar) y emocionalmente. La respuesta alemana al "el sabor lo lleva" de la salsa mexicana. 💃',
    tip:'bewegen(mover) · sich bewegen(moverse) · berühren(tocar emocionalmente)' },

  { type:'mc', cat:'Baile — Cuerpo', q:'¿Cómo se dice "la cadera" en alemán?',
    opts:['die Schulter','die Hüfte','das Knie','der Rücken'], ans:1,
    expl:'"Die Hüfte" = la cadera. Hüftschwung = movimiento de caderas. Fundamental para la salsa, la cumbia, y cualquier baile latino. Los alemanes tienen menos Hüftschwung que los mexicanos. Pero aprenden rápido con suficiente entrenamiento. 💃',
    tip:'Hüfte(cadera) · Schulter(hombro) · Knie(rodilla) · Rücken(espalda) · Arm(brazo)' },

  { type:'mc', cat:'Baile — Vocabulario', q:'¿Cómo se dice "el bailarín / la bailarina"?',
    opts:['der Sänger','der Tänzer / die Tänzerin','der Musiker','der Zuschauer'], ans:1,
    expl:'"Der Tänzer" (masc.) / "die Tänzerin" (fem.) = el/la bailarín/a. Tanzen → Tänzer(in). Liz ist eine großartige Tänzerin = Liz es una gran bailarina. Viki ist eine kleine Tänzerin = Viki es una pequeña bailarina. 🐕💃',
    tip:'Tänzer/Tänzerin(bailarín/a) · Sänger/Sängerin(cantante) · Musiker/Musikerin(músico/a)' },

  { type:'mc', cat:'Baile — Expresión', q:'¿Cómo se dice "la canción" (pop/moderna) en alemán?',
    opts:['der Rhythmus','das Instrument','der Song / das Lied','die Bühne'], ans:2,
    expl:'"Der Song" (pop/moderna) o "das Lied" (clásica/folk) = la canción. Ein Lied singen = cantar una canción. Beethoven escribió Lieder. Bad Bunny hace Songs. El espectro musical germano-latino es amplio. 🎵',
    tip:'Song(canción pop) · Lied(canción clásica/folk) · singen(cantar) · Liebllingslied = canción favorita' },

  { type:'word_order', cat:'Baile — Construye', q:'Construye la frase:', hint:'(Me gusta bailar salsa los sábados.)',
    words:['Ich','tanze','gern','samstags','Salsa'],
    ans:'Ich tanze gern samstags Salsa',
    expl:'GERN después del verbo = me gusta. Samstags = los sábados (adverbio habitual). El orden: verbo → gern → tiempo → objeto. ¡Ich tanze gern samstags Salsa! La frase perfecta para Liz. 💃🌮',
    tip:'GERN después del verbo principal · samstags = los sábados · jeden Samstag también válido' },
]

}; // end BANK
