window.datosSemana1 = {
    numeroSemana: 1,
    tituloSemana: "Semana 1",
    examenes:[
        {
    idExamen: "e1",
    preguntas: [
        {
            "id": "p1",
            "pregunta": "Al comparar las propiedades biofísicas y funcionales de las sinapsis eléctricas frente a las sinapsis químicas en el sistema nervioso humano, ¿qué ventaja aporta cada modalidad?",
            "opciones": [
                "Las sinapsis eléctricas presentan un retardo sináptico de dos milisegundos por liberación vesicular, permitiendo amplificar señales débiles de forma estrictamente unidireccional.",
                "Las sinapsis eléctricas acopladas por conexones conducen corriente bidireccional sin retardo, mientras las químicas permiten amplificación, inhibición y plasticidad.",
                "Las sinapsis químicas carecen de especializaciones proteicas de membrana y transmiten potenciales de acción por continuidad citoplasmática directa entre neuronas vecinas.",
                "Ambos tipos de sinapsis invierten la polaridad del impulso nervioso en todas las neuronas centrales, transformando señales excitatorias en potenciales inhibitorios lentos."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "Las sinapsis eléctricas conectan citoplasmas mediante canales de unión en hendidura (conexones) de baja resistencia, permitiendo flujo iónico rápido y sincronización neuronal sin retardo; las sinapsis químicas median transmisión unidireccional mediante neurotransmisores capaces de generar excitación, inhibición, amplificación y plasticidad."
        },
        {
            "id": "p2",
            "pregunta": "¿Qué secuencia molecular acopla la llegada de un potencial de acción al botón terminal presináptico con la exocitosis de neurotransmisores hacia la hendidura sináptica?",
            "opciones": [
                "El sodio que ingresa durante la fase ascendente del potencial de acción desplaza directamente las vesículas sinápticas hacia la membrana mediante repulsión electrostática.",
                "La fosforilación nuclear de canales de potasio dependientes de voltaje detiene la exocitosis vesicular al hiperpolarizar la zona activa en menos de un milisegundo.",
                "La sinaptotagmina hidroliza moléculas de ATP en la hendidura sináptica para abrir canales catiónicos postsinápticos sin requerir fusión de membranas vesiculares.",
                "La apertura de canales de $Ca^{2+}$ dependientes de voltaje activa la sinaptotagmina y el complejo $SNARE$, fusionando las vesículas ancladas con la membrana presináptica."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "La despolarización terminal abre canales de $Ca^{2+}$ dependientes de voltaje (tipos $P/Q$ y $N$); el aumento localizado de $Ca^{2+}$ en la zona activa se une al sensor vesicular sinaptotagmina y promueve el ensamblaje del complejo $SNARE$ (sinaptobrevina, sintaxina y $SNAP\\text{-}25$), fusionando la membrana vesicular con la plasmática."
        },
        {
            "id": "p3",
            "pregunta": "En una sinapsis excitatoria rápida mediada por receptores ionotrópicos de glutamato ($AMPA$), ¿qué movimiento iónico origina el potencial postsináptico excitatorio ($PEPS$)?",
            "opciones": [
                "La apertura de canales catiónicos no selectivos permite entrada neta de $Na^+$ hacia un potencial de inversión cercano a cero milivoltios, despolarizando la membrana.",
                "La apertura selectiva de canales de potasio dependientes de ligando genera una corriente saliente que desplaza el potencial de membrana hacia menos noventa milivoltios.",
                "El potencial postsináptico excitatorio se propaga sin atenuación como una onda todo o nada a lo largo de todo el árbol dendrítico hasta alcanzar el soma neuronal.",
                "La entrada masiva de iones cloruro a través de receptores ionotrópicos glutamatérgicos produce una hiperpolarización rápida que acerca la neurona al umbral de disparo."
            ],
            "respuesta": 0,
            "puntaje": 4,
            "explicacion": "Los receptores ionotrópicos excitatorios abren poros permeables tanto a $Na^+$ como a $K^+$, cuyo potencial de inversión se sitúa cerca de $0\\text{ mV}$. Dado que en reposo ($\\approx -70\\text{ mV}$) la fuerza impulsora electroquímica para el $Na^+$ es mucho mayor que para el $K^+$, predomina el influjo de $Na^+$ y se genera una despolarización local decremental ($PEPS$)."
        },
        {
            "id": "p4",
            "pregunta": "¿De qué manera un potencial postsináptico inhibitorio ($PIPS$) mediado por receptores $GABA_A$ o glicina reduce la probabilidad de que una neurona postsináptica alcance el umbral de disparo?",
            "opciones": [
                "El ácido gamma-aminobutírico activa canales selectivos de sodio en la membrana somática, provocando una despolarización lenta que facilita el disparo axónico.",
                "Un potencial inhibitorio bloquea exclusivamente los canales de calcio del botón terminal, sin modificar la conductancia iónica ni la resistencia de la neurona receptora.",
                "La apertura de canales de $Cl^-$ o $K^+$ hiperpolariza la membrana y reduce su resistencia de entrada, atenuando por derivación los potenciales excitatorios concurrentes.",
                "La inhibición postsináptica requiere concentraciones intracelulares elevadas de cloruro para que su salida pasiva despolarice la membrana por encima del umbral."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "La activación de canales de $Cl^-$ ($GABA_A$, glicina) o de $K^+$ ($GABA_B$) desplaza el potencial hacia valores más negativos (hiperpolarización) y, además, incrementa la conductancia de membrana (disminuyendo la resistencia $R_m$), lo que provoca un cortocircuito o inhibición por derivación (*shunting*) que amortigua los $PEPS$ simultáneos."
        },
        {
            "id": "p5",
            "pregunta": "Al comparar la señalización sináptica mediada por receptores ionotrópicos frente a receptores metabotrópicos, ¿qué diferencia funcional determina su curso temporal y alcance?",
            "opciones": [
                "Los ionotrópicos median exclusivamente respuestas excitatorias rápidas por entrada de sodio, mientras los metabotrópicos generan inhibición lenta al abrir canales de potasio.",
                "Los ionotrópicos contienen un poro intrínseco que conduce corriente en milisegundos, mientras los metabotrópicos activan proteínas G con señales lentas y amplificadas.",
                "Los ionotrópicos requieren proteínas G acopladas para abrir su canal sin amplificación, mientras los metabotrópicos actúan solo modificando la transcripción nuclear.",
                "Los ionotrópicos hidrolizan ATP para transportar iones contra gradiente en microsegundos, mientras los metabotrópicos carecen de capacidad para modular canales iónicos."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "Los receptores ionotrópicos integran el sitio de unión y el poro conductor en una misma proteína, generando corrientes sinápticas localizadas en milisegundos (tanto excitatorias como inhibitorias, por ejemplo $AMPA$ o $GABA_A$). En cambio, los metabotrópicos acoplan a proteínas $G$ y segundos mensajeros (o subunidades $G_{\\beta\\gamma}$), amplificando la señal para modular canales a distancia y regular enzimas o transcripción con mayor latencia y duración."
        },
        {
            "id": "p6",
            "pregunta": "Respecto a la integración sináptica y las propiedades pasivas de membrana de una neurona multipolar, ¿cómo influyen las constantes $\\tau$ y $\\lambda$ en la generación del potencial de acción?",
            "opciones": [
                "Una constante de tiempo prolongada favorece la sumación temporal de estímulos sucesivos y una mayor constante de longitud favorece la sumación espacial hacia el cono axónico.",
                "Los potenciales de acción se inician habitualmente en las espinas dendríticas distales debido a su menor densidad de canales de sodio dependientes de voltaje.",
                "La reducción de la resistencia axial del citoplasma acorta la constante de longitud espacial, impidiendo que las corrientes sinápticas dendríticas alcancen el soma.",
                "La sumación temporal ocurre únicamente cuando dos sinapsis ubicadas en dendritas opuestas descargan un único impulso separado por más de quinientos milisegundos."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "La constante de tiempo ($\\tau = R_m C_m$) determina la lentitud con que decae un $PEPS$, facilitando la sumación temporal cuando llegan impulsos repetidos; la constante de longitud ($\\lambda = \\sqrt{r_m/r_a}$) refleja la distancia a la que se propaga el potencial electrotónico antes de atenuarse, determinando la sumación espacial en el segmento inicial del axón."
        },
        {
            "id": "p7",
            "pregunta": "¿Qué ventaja funcional ofrece la inhibición presináptica frente a la inhibición postsináptica clásica en el procesamiento de señales aferentes del sistema nervioso?",
            "opciones": [
                "La inhibición presináptica hiperpolariza globalmente el soma de la neurona postsináptica, anulando su capacidad de responder a cualquier otra vía aferente excitatoria.",
                "Las sinapsis axoaxónicas abren canales de sodio en el terminal aferente para aumentar la amplitud del potencial de acción y duplicar la entrada de calcio vesicular.",
                "Este mecanismo ocurre exclusivamente mediante sinapsis eléctricas rectificadoras que devuelven corriente hiperpolarizante desde las dendritas hacia el axón motor.",
                "Una sinapsis axoaxónica reduce la entrada de $Ca^{2+}$ en un terminal específico, disminuyendo su liberación de transmisor sin inhibir toda la neurona postsináptica."
            ],
            "respuesta": 3,
            "puntaje": 5,
            "explicacion": "En la inhibición presináptica, una interneurona forma una sinapsis axoaxónica (habitualmente gabaérgica) sobre un botón excitatorio específico, reduciendo el influjo de $Ca^{2+}$ y la exocitosis solo en esa vía sin hiperpolarizar la neurona postsináptica, que conserva intacta su capacidad de responder a otras entradas."
        },
        {
            "id": "p8",
            "pregunta": "Durante la estimulación repetitiva de alta frecuencia de una neurona presináptica, ¿qué mecanismo explica el fenómeno de facilitación sináptica a corto plazo?",
            "opciones": [
                "La facilitación sináptica se debe al agotamiento inmediato de todas las vesículas disponibles, reduciendo la amplitud del potencial postsináptico tras el primer impulso.",
                "La depresión sináptica a corto plazo ocurre por un aumento sostenido en la síntesis nuclear de receptores postsinápticos durante los primeros cien milisegundos.",
                "El calcio residual acumulado en el terminal tras impulsos repetidos eleva la probabilidad de exocitosis, aumentando transitoriamente la amplitud de la respuesta.",
                "Durante trenes de estimulación rápida la sensibilidad de la sinaptotagmina al calcio desaparece por completo, bloqueando toda transmisión química en el sistema nervioso."
            ],
            "respuesta": 2,
            "puntaje": 4,
            "explicacion": "Cuando los potenciales de acción llegan separados por intervalos breves antes de que las bombas eliminen todo el $Ca^{2+}$ entrante, el calcio residual se suma al nuevo influjo iónico y potencia la unión a la sinaptotagmina, incrementando transitoriamente la liberación cuántica de neurotransmisor (facilitación sináptica)."
        },
        {
            "id": "p9",
            "pregunta": "¿Qué diferencia distingue el mecanismo principal de terminación de la señal sináptica del glutamato frente al de la acetilcolina en las sinapsis del sistema nervioso?",
            "opciones": [
                "El glutamato sináptico se inactiva principalmente por hidrólisis enzimática extracelular rápida, liberando acetato y colina hacia la circulación venosa cerebral.",
                "El glutamato se aclara mediante recaptación activa por transportadores $EAAT$ en astrocitos y neuronas, mientras la acetilcolina es hidrolizada por acetilcolinesterasa.",
                "Los astrocitos convierten el glutamato captado en dopamina activa mediante descarboxilación directa y lo exocitan hacia la hendidura sináptica sin gasto energético.",
                "La difusión pasiva hacia el líquido cefalorraquídeo constituye el único mecanismo de terminación para todos los neurotransmisores clásicos de molécula pequeña."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "La acetilcolina finaliza su acción mediante escisión enzimática ultrarrápida en la hendidura por la acetilcolinesterasa ($AChE$); en cambio, el glutamato carece de degradación extracelular y se elimina por recaptación activa acoplada a sodio ($EAAT$) hacia astrocitos (donde se convierte en glutamina) y terminales presinápticos, evitando la excitotoxicidad."
        },
        {
            "id": "p10",
            "pregunta": "En la potenciación a largo plazo ($LTP$) dependiente de receptores $NMDA$ en las sinapsis glutamatérgicas del hipocampo, ¿qué propiedad biofísica convierte al receptor $NMDA$ en detector de coincidencia?",
            "opciones": [
                "Los receptores $NMDA$ conducen corriente máxima en reposo sin requerir glutamato, mientras los receptores $AMPA$ permanecen bloqueados por magnesio extracelular.",
                "La entrada de cloruro a través de receptores $NMDA$ inhibe la proteína cinasa $CaMKII$, reduciendo el número de receptores postsinápticos en la densidad sináptica.",
                "La potenciación a largo plazo depende exclusivamente de receptores muscarínicos presinápticos que detienen la exocitosis de glutamato en las fibras de Schaffer.",
                "La despolarización mediada por $AMPA$ expulsa el $Mg^{2+}$ del canal $NMDA$, permitiendo entrada de $Ca^{2+}$ que activa $CaMKII$ e inserta más receptores $AMPA$."
            ],
            "respuesta": 3,
            "puntaje": 5,
            "explicacion": "El receptor $NMDA$ exige simultáneamente unión de glutamato (actividad presináptica) y despolarización postsináptica suficiente (vía $AMPA$) para expulsar el ion $Mg^{2+}$ que obstruye su poro en reposo; al abrirse, ingresa $Ca^{2+}$ que activa cinasas como $CaMKII$, promoviendo la inserción de nuevos receptores $AMPA$ en la membrana."
        }
    ]
},
{
    idExamen: "e2",
    preguntas: [
        {
            "id": "p1",
            "pregunta": "Al comparar la ultraestructura de la unión neuroefectora autonómica con la placa motora somática, ¿qué característica morfológica determina la acción difusa de los neurotransmisores autonómicos?",
            "opciones": [
                "Los axones posganglionares terminan en botones únicos con pliegues subneurales profundos, restringiendo los receptores muscarínicos y adrenérgicos a la zona activa.",
                "Las terminaciones autonómicas forman varicosidades en serie sin especialización postsináptica focal ni hendidura estrecha, liberando transmisores hacia receptores difusos.",
                "La hendidura sináptica de las varicosidades simpáticas mide menos de veinte nanómetros y contiene una lámina basal rica en acetilcolinesterasa que frena la difusión.",
                "Las células musculares lisas viscerales carecen de uniones comunicantes (nexos), exigiendo que cada célula reciba una sinapsis individual desde una fibra posganglionar."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "A diferencia de la placa motora somática, las fibras posganglionares autonómicas presentan dilataciones repetidas a lo largo del axón (varicosidades 'en paso') separadas por hendiduras amplias ($50\\text{ a }2000\\text{ nm}$) sin especializaciones postsinápticas focales; el transmisor difunde ampliamente hacia receptores metabotrópicos distribuidos en tejidos acoplados por uniones comunicantes."
        },
        {
            "id": "p2",
            "pregunta": "Durante la transmisión sináptica en un ganglio autonómico tras la descarga de fibras preganglionares, ¿qué receptores median el potencial postsináptico excitatorio rápido frente a los potenciales lentos?",
            "opciones": [
                "El potencial excitatorio rápido depende de receptores muscarínicos $M_1$ acoplados a $G_q$, mientras el potencial inhibitorio lento resulta de canales nicotínicos de cloruro.",
                "Todos los potenciales postsinápticos ganglionares son generados exclusivamente por acetilcolina sobre receptores nicotínicos $N_N$, sin participación de receptores muscarínicos.",
                "El $PEPS$ rápido se debe a canales nicotínicos $N_N$ permeables a $Na^+/K^+$, mientras los receptores $M_1$ generan $PEPS$ lentos al cerrar canales de potasio tipo M.",
                "Los receptores $M_2$ ganglionares abren canales de calcio dependientes de voltaje que prolongan la despolarización postsináptica durante varios minutos tras un pulso."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "En el ganglio autonómico, la acetilcolina activa principalmente canales ionotrópicos nicotínicos $N_N$ generando un $PEPS$ rápido ($10\\text{–}50\\text{ ms}$) que dispara potenciales de acción posganglionares; además, activa receptores muscarínicos $M_1$ ($G_q$) que cierran canales $K^+$ tipo M produciendo un $PEPS$ lento modulador, y receptores $M_2$/catecolaminérgicos que median un $PIPS$ lento."
        },
        {
            "id": "p3",
            "pregunta": "En una terminal nerviosa colinérgica autonómica, ¿qué etapa constituye el paso limitante de la velocidad en la síntesis de acetilcolina y cómo se concentra en las vesículas sinápticas?",
            "opciones": [
                "La recaptación de colina de alta afinidad mediada por $CHT1$ acoplada a sodio limita la síntesis por $ChAT$, y el transportador $VAChT$ la concentra intercambiando $H^+$.",
                "La enzima acetilcolinesterasa citosólica condensa acetil-CoA y colina en el botón terminal, ingresando luego a las vesículas mediante difusión pasiva sin gasto energético.",
                "El paso limitante reside en la síntesis mitocondrial de acetil-CoA, mientras la entrada vesicular ocurre mediante cotransporte directo con iones calcio extracelulares.",
                "La colina acetiltransferasa se sintetiza en la membrana postsináptica y cruza la hendidura para acetilar la colina almacenada dentro de las vesículas presinápticas."
            ],
            "respuesta": 0,
            "puntaje": 4,
            "explicacion": "La acetilcolina se sintetiza en el citosol terminal por la colina acetiltransferasa ($ChAT$) a partir de acetil-CoA y colina; el paso limitante es la recaptación presináptica de colina acoplada a $Na^+$ ($CHT1$). Luego, el transportador vesicular $VAChT$ introduce acetilcolina en las vesículas mediante intercambio antiporte con protones ($H^+$)."
        },
        {
            "id": "p4",
            "pregunta": "A diferencia de la acetilcolina que se inactiva por hidrólisis enzimática rápida en la hendidura, ¿qué mecanismo principal finaliza la acción de la noradrenalina en las uniones simpáticas?",
            "opciones": [
                "La monoaminooxidasa extracelular presente en la lámina basal vascular hidroliza el noventa por ciento de la noradrenalina antes de que alcance los receptores $\\alpha_1$.",
                "La noradrenalina se elimina principalmente por difusión pasiva hacia los capilares linfáticos, sin existir transportadores de membrana en las varicosidades simpáticas.",
                "La catecol-O-metiltransferasa ($COMT$) unida a la membrana presináptica degrada toda la noradrenalina liberada hacia ácido vanililmandélico dentro de la hendidura.",
                "La recaptación neuronal presináptica acoplada a $Na^+$ ($NET$ o captación 1) recupera la mayor parte de la noradrenalina para reciclarla en vesículas o degradarla vía $MAO$."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Cerca del $70\\text{ a }80\\%$ de la noradrenalina liberada en la hendidura neuroefectora termina su acción al ser transportada de regreso al axoplasma presináptico mediante el transportador de noradrenalina dependiente de $Na^+$ ($NET$, captación 1), donde se reincorpora a vesículas vía $VMAT2$ o es desaminada por la $MAO$ mitocondrial."
        },
        {
            "id": "p5",
            "pregunta": "¿De qué manera regulan los autorreceptores presinápticos la cantidad de neurotransmisor liberado por impulso nervioso en las varicosidades simpáticas y parasimpáticas?",
            "opciones": [
                "La noradrenalina activa autorreceptores $\\alpha_2$ ($G_i$) y la acetilcolina activa $M_2$ ($G_i$), inhibiendo la entrada de $Ca^{2+}$ y frenando su propia exocitosis adicional.",
                "La noradrenalina activa autorreceptores $\\beta_1$ en la varicosidad simpática, abriendo canales de calcio tipo N para amplificar indefinidamente su propia liberación.",
                "El bloqueo farmacológico de los autorreceptores $\\alpha_2$ presinápticos suprime por completo la exocitosis de noradrenalina al hiperpolarizar las varicosidades simpáticas.",
                "Las varicosidades autonómicas carecen de receptores presinápticos funcionales, dependiendo exclusivamente de la frecuencia de descarga central para modular la exocitosis."
            ],
            "respuesta": 0,
            "puntaje": 4,
            "explicacion": "Tanto las varicosidades simpáticas (autorreceptores $\\alpha_2$) como las parasimpáticas (autorreceptores $M_2$) poseen receptores presinápticos acoplados a proteínas $G_i$ que reducen el AMPc, inhiben canales de $Ca^{2+}$ dependientes de voltaje y abren canales de $K^+$, estableciendo una retroalimentación negativa local sobre la exocitosis."
        },
        {
            "id": "p6",
            "pregunta": "En órganos con doble inervación autonómica como el corazón o el tubo digestivo, ¿cómo ocurre la inhibición heterosináptica recíproca entre terminales simpáticas y parasimpáticas cercanas?",
            "opciones": [
                "La acetilcolina vagal activa receptores nicotínicos $N_N$ en las varicosidades simpáticas, acelerando la liberación de noradrenalina durante la estimulación parasimpática.",
                "La acetilcolina inhibe la exocitosis simpática vía heterorreceptores $M_2$ presinápticos, mientras la noradrenalina frena la liberación vagal vía receptores $\\alpha_2$.",
                "Ambas divisiones liberan glutamato hacia astrocitos periféricos especializados que bloquean eléctricamente la conducción axónica de la rama autonómica antagonista.",
                "La interacción antagónica entre simpático y parasimpático ocurre únicamente a nivel intracelular postsináptico, sin existir comunicación cruzada entre terminales axónicas."
            ],
            "respuesta": 1,
            "puntaje": 5,
            "explicacion": "Además de la oposición intracelular en el órgano efector, las varicosidades simpáticas y parasimpáticas yuxtapuestas ejercen inhibición presináptica cruzada: la acetilcolina difundida actúa sobre heterorreceptores $M_2$ en terminales simpáticas frenando la salida de noradrenalina, y la noradrenalina actúa sobre heterorreceptores $\\alpha_2$ en terminales colinérgicas frenando la liberación de acetilcolina."
        },
        {
            "id": "p7",
            "pregunta": "Durante la estimulación simpática de alta frecuencia sobre una arteriola muscular, ¿qué papel desempeñan los cotransmisores $ATP$, noradrenalina y neuropéptido Y ($NPY$) liberados desde la misma varicosidad?",
            "opciones": [
                "El neuropéptido Y se almacena en vesículas pequeñas claras y media la vasoconstricción ultrarrápida mediante apertura de canales ionotrópicos purinérgicos $P2X_1$.",
                "El $ATP$ coliberado actúa como vasodilatador puro sobre receptores muscarínicos endoteliales, antagonizando completamente el efecto vasoconstrictor de la noradrenalina.",
                "El $ATP$ inicia una contracción rápida vía receptores $P2X_1$, la noradrenalina sostiene el tono vía $\\alpha_1$, y el $NPY$ potencia la vasoconstricción en frecuencias altas.",
                "Cada varicosidad simpática sintetiza exclusivamente un único neurotransmisor clásico, siendo imposible la coliberación de nucleótidos o neuropéptidos desde el mismo axón."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "Las vesículas pequeñas densas contienen noradrenalina y $ATP$: a frecuencias bajas se exocitan ambos, produciendo el $ATP$ un potencial excitatorio rápido vía receptores purinérgicos ionotrópicos $P2X_1$ y la noradrenalina una contracción sostenida vía $\\alpha_1$; a frecuencias altas se exocitan además vesículas grandes densas con $NPY$, que potencia la vasoconstricción e inhibe la liberación vagal."
        },
        {
            "id": "p8",
            "pregunta": "En las fibras parasimpáticas que inervan glándulas exocrinas (como las salivales) o el músculo liso cavernoso y digestivo, ¿cómo cooperan la acetilcolina, el péptido intestinal vasoactivo ($VIP$) y el óxido nítrico ($NO$)?",
            "opciones": [
                "La acetilcolina estimula la secreción acuosa vía $M_3$, mientras el $VIP$ (vía AMPc) y el $NO$ (vía GMPc) inducen vasodilatación y relajación muscular sostenida.",
                "El péptido intestinal vasoactivo hidroliza la acetilcolina en las glándulas salivales para detener la secreción exocrina y provocar vasoconstricción arteriolar intensa.",
                "El óxido nítrico se almacena en vesículas sinápticas densas junto con acetilcolina y se exocita por fusión dependiente de calcio tras activar canales $P2X$.",
                "La atropina bloquea por completo tanto la secreción salival como la vasodilatación glandular al antagonizar simultáneamente los receptores $M_3$ y los receptores de $VIP$."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "En las neuronas parasimpáticas posganglionares, la acetilcolina activa receptores $M_3$ ($IP_3/Ca^{2+}$) estimulando la secreción acinar rápida, mientras el cotransmisor peptídico $VIP$ (vía AMPc) y el óxido nítrico sintetizado a demanda por $nNOS$ (vía guanilato ciclasa soluble y GMPc) dilatan las arteriolas glandulares y relajan el músculo liso de forma resistente a la atropina."
        },
        {
            "id": "p9",
            "pregunta": "Cuando se seccionan las fibras simpáticas posganglionares que inervan un lecho vascular o el iris, ¿por qué el órgano efector desarrolla una marcada hipersensibilidad frente a la noradrenalina exógena días después?",
            "opciones": [
                "Porque las neuronas preganglionares supervivientes brotan directamente sobre el músculo liso y liberan acetilcolina que activa los receptores $\\alpha_1$-adrenérgicos.",
                "Porque la denervación destruye la enzima monoaminooxidasa hepática, impidiendo el metabolismo plasmático de cualquier catecolamina administrada por vía intravenosa.",
                "Porque el tejido efector denervado reduce a la mitad el número de receptores adrenérgicos de membrana, concentrando toda la señalización en el nodo sinoauricular.",
                "Porque desaparece la recaptación neuronal presináptica ($NET$) que retiraba el transmisor y aumenta por regulación al alza la densidad de receptores postsinápticos."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "La hipersensibilidad por denervación posganglionar resulta de dos mecanismos sinérgicos: 1) un componente presináptico inmediato al degenerar las varicosidades y perderse el sistema de recaptación neuronal ($NET$) que depuraba la noradrenalina, y 2) un componente postsináptico tardío por aumento en la síntesis y densidad superficial de receptores adrenérgicos."
        },
        {
            "id": "p10",
            "pregunta": "Al analizar los sitios de acción farmacológica en la varicosidad simpática, ¿qué diferencia el mecanismo de la reserpina frente al de la cocaína o los antidepresivos tricíclicos?",
            "opciones": [
                "La cocaína depleciona los depósitos vesiculares al inhibir el transportador $VMAT$, mientras la reserpina potencia la transmisión simpática al bloquear la recaptación $NET$.",
                "La reserpina bloquea el transporte vesicular $VMAT$ deplecionando noradrenalina, mientras la cocaína inhibe la recaptación neuronal $NET$ potenciando su efecto postsináptico.",
                "Ambos fármacos actúan inhibiendo la enzima tirosina hidroxilasa citosólica, reduciendo la síntesis de dopamina y noradrenalina sin modificar su almacenamiento ni recaptación.",
                "La reserpina bloquea selectivamente los receptores nicotínicos $N_N$ ganglionares, mientras la cocaína estimula la exocitosis vesicular independiente de calcio extracelular."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "La reserpina inhibe irreversiblemente el transportador vesicular de monoaminas ($VMAT2$), dejando la noradrenalina expuesta a la degradación por la $MAO$ citosólica y vaciando las vesículas; por el contrario, la cocaína y los antidepresivos tricíclicos bloquean el transportador de recaptación neuronal $NET$ en la membrana plasmática, prolongando la acción de la noradrenalina en los receptores efectores."
        }
    ]
},
{
    idExamen: "e3",
    preguntas: [
        {
            "id": "p1",
            "pregunta": "Tras una sección medular completa a nivel cervical ($C_6$), ¿qué explica que los reflejos autonómicos segmentarios persistan y puedan desencadenar crisis hipertensivas graves ante estímulos viscerales pélvicos?",
            "opciones": [
                "La sección cervical destruye los cuerpos celulares de las neuronas preganglionares toracolumbares, eliminando toda descarga simpática por debajo del nivel de la lesión.",
                "Al perderse el control inhibidor descendente bulboprotuberancial sobre las neuronas simpáticas aisladas, un estímulo visceral induce vasoconstricción refleja sin freno.",
                "Las fibras parasimpáticas vagales asumen la inervación directa de las arteriolas esplácnicas inferiores, provocando vasoconstricción masiva al distenderse la vejiga.",
                "Los barorreceptores sinoaórticos aumentan la descarga simpática descendente a través de los cordones posteriores intactos, elevando la resistencia periférica total."
            ],
            "respuesta": 1,
            "puntaje": 5,
            "explicacion": "Cuando una lesión medular alta ($T_6$ o superior) interrumpe las vías inhibidoras descendentes del tronco encefálico, los circuitos simpáticos toracolumbares inferiores quedan autónomos; un estímulo nociceptivo o visceral pélvico (como distensión vesical) provoca una descarga simpática masiva sin que los barorreceptores puedan frenar los lechos vasculares bajo la lesión (disreflexia autonómica)."
        },
        {
            "id": "p2",
            "pregunta": "En los circuitos integradores autonómicos del tronco encefálico, ¿cómo procesa el bulbo raquídeo las aferencias barorreceptoras arteriales para ajustar el tono simpático y parasimpático?",
            "opciones": [
                "El núcleo del tracto solitario excita el núcleo ambiguo aumentando el tono vagal e inhibe vía bulbo ventrolateral caudal al bulbo rostral, frenando el tono simpático.",
                "Las aferencias del seno carotídeo proyectan directamente a las neuronas preganglionares torácicas, inhibiendo su descarga sin realizar relevos en el tronco encefálico.",
                "El bulbo ventrolateral rostral libera acetilcolina inhibitoria sobre las neuronas simpáticas medulares, reduciendo la presión arterial cuando cae la descarga aferente.",
                "El núcleo ambiguo recibe exclusivamente aferencias nociceptivas cutáneas y envía fibras simpáticas cardioaceleradoras hacia el nodo sinoauricular del corazón."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "Las aferencias barorreceptoras (nervios IX y X) sinaptan en el núcleo del tracto solitario ($NTS$). Ante un alza de presión, el $NTS$ excita neuronas vagales cardiomotoras del núcleo ambiguo y activa interneuronas gabaérgicas del bulbo ventrolateral caudal ($CVLM$), las cuales inhiben las neuronas premotoras simpáticas del bulbo ventrolateral rostral ($RVLM$)."
        },
        {
            "id": "p3",
            "pregunta": "¿Cómo interactúan los circuitos espinales sacros y el centro protuberancial de la micción (núcleo de Barrington) para coordinar el llenado y el vaciamiento vesical?",
            "opciones": [
                "El sistema parasimpático sacro mantiene relajado el músculo detrusor y contraído el esfínter uretral interno durante todo el llenado vesical mediante receptores $M_2$.",
                "La sección medular por encima de los segmentos sacros suprime permanentemente cualquier contracción refleja del detrusor, impidiendo el automatismo vesical espinal.",
                "En el llenado predomina el simpático que relaja el detrusor vía $\\beta_3$ y contrae el esfínter interno vía $\\alpha_1$, mientras el centro pontino sincroniza el vaciado.",
                "El esfínter uretral externo está formado por músculo liso inervado por fibras posganglionares simpáticas, relajándose de forma involuntaria sin control cortical."
            ],
            "respuesta": 2,
            "puntaje": 4,
            "explicacion": "Durante la fase de almacenamiento predomina el reflejo espinal simpático ($T_{11}\\text{–}L_2$) que relaja el detrusor ($\\beta_3$) y contrae el esfínter interno ($\\alpha_1$), junto con el tono somático pudendo sobre el esfínter externo. Al iniciarse la micción, el centro pontino activa el parasimpático sacro ($S_2\\text{–}S_4$, contracción del detrusor vía $M_3$) e inhibe simultáneamente simpático y pudendo."
        },
        {
            "id": "p4",
            "pregunta": "Al comparar la función de las regiones hipotalámicas en la termorregulación, ¿qué efectos provocan las neuronas termosensibles del área preóptica frente al hipotálamo posterior?",
            "opciones": [
                "El hipotálamo anterior desencadena escalofríos musculares y vasoconstricción cutánea al elevarse la temperatura sanguínea, mientras el área preóptica genera fiebre.",
                "Las prostaglandinas $PGE_2$ reducen el punto de ajuste termorregulador en el área preóptica, provocando vasodilatación cutánea y sudoración profusa al iniciar la fiebre.",
                "La destrucción selectiva del hipotálamo anterior impide conservar calor en ambientes fríos, provocando hipotermia grave por incapacidad para inducir vasoconstricción.",
                "El área preóptica e hipotálamo anterior activan vasodilatación cutánea y sudoración para disipar calor, mientras el hipotálamo posterior integra conservación y termogénesis."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Las neuronas sensibles al calor en el área preóptica e hipotálamo anterior integran las señales térmicas centrales y periféricas, activando mecanismos de pérdida de calor (inhibición simpática vasoconstrictora cutánea y activación sudomotora colinérgica); el hipotálamo posterior coordina la defensa frente al frío (vasoconstricción cutánea, piloerección, escalofríos y termogénesis parda)."
        },
        {
            "id": "p5",
            "pregunta": "¿Qué estructuras neuroendocrinas censan el aumento de la osmolaridad plasmática efectiva y cómo integran la conservación renal de agua con la conducta de sed?",
            "opciones": [
                "Los osmorreceptores hipotalámicos responden con igual intensidad al aumento de urea plasmática que al de sodio, estimulando vasopresina aunque la tonicidad no cambie.",
                "Neuronas osmorreceptoras en $OVLT$ y $SFO$ se despolarizan al deshidratarse por hipertonicidad, activando sed y neuronas magnocelulares de vasopresina en supraóptico.",
                "La angiotensina II circulante atraviesa libremente la barrera hematoencefálica en toda la corteza cerebral para inhibir la secreción de vasopresina y suprimir la sed.",
                "La disminución del volumen extracelular en un uno por ciento activa más potentemente la secreción de vasopresina que un incremento del uno por ciento en osmolaridad."
            ],
            "respuesta": 1,
            "puntaje": 5,
            "explicacion": "El órgano vasculoso de la lámina terminal ($OVLT$) y el órgano subfornical ($SFO$) carecen de barrera hematoencefálica y contienen neuronas osmorreceptoras que se encogen y abren canales catiónicos mecanosensibles ($TRPV$) ante aumentos del $1\\text{ a }2\\%$ en la osmolaridad efectiva, excitando los núcleos supraóptico/paraventricular (vasopresina) y las vías corticales de la sed."
        },
        {
            "id": "p6",
            "pregunta": "En la red hipotalámica que regula la ingesta alimentaria y el gasto energético, ¿cómo interactúan las neuronas del núcleo arcuato con los núcleos paraventricular y lateral?",
            "opciones": [
                "La grelina gástrica activa las neuronas $POMC/CART$ y suprime las $NPY/AgRP$, reduciendo el apetito e incrementando el gasto energético basal durante el ayuno.",
                "Las lesiones bilaterales del núcleo ventromedial del hipotálamo provocan afagia severa y pérdida de peso, mientras las del hipotálamo lateral causan hiperfagia.",
                "Las neuronas $NPY/AgRP$ activan vías orexigénicas en el hipotálamo lateral y bloquean receptores $MC4R$, mientras las $POMC/CART$ liberan $\\alpha\\text{-}MSH$ que frena la ingesta.",
                "La insulina y la leptina estimulan directamente la liberación de neuropéptido Y en el núcleo arcuato para promover el almacenamiento lipídico tras cada comida."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "El núcleo arcuato integra señales metabólicas circulantes: las neuronas $POMC/CART$ (estimuladas por leptina e insulina) liberan $\\alpha\\text{-}MSH$ sobre receptores $MC4R$ del núcleo paraventricular inhibiendo el apetito y elevando el gasto energético; las neuronas $NPY/AgRP$ (activadas por grelina y ayuno) antagonizan $MC4R$ y estimulan neuronas de orexina/MCH en el hipotálamo lateral."
        },
        {
            "id": "p7",
            "pregunta": "¿Qué vía neural conecta la detección luminosa retiniana con el marcapasos circadiano hipotalámico y la secreción nocturna de melatonina por la glándula pineal?",
            "opciones": [
                "Las células ganglionares con melanopsina proyectan al núcleo supraquiasmático, que regula la vía paraventricular-torácica-ganglio cervical superior inhibiendo pineal con luz.",
                "La exposición a luz azul intensa estimula directamente las neuronas simpáticas del ganglio cervical superior, disparando la síntesis pineal de melatonina al mediodía.",
                "El núcleo supraquiasmático recibe sus aferencias fóticas exclusivamente desde los bastones periféricos a través del cuerpo geniculado lateral y la corteza visual.",
                "La melatonina es secretada por los pinealocitos bajo control parasimpático vagal directo, alcanzando su concentración plasmática máxima alrededor de las doce del día."
            ],
            "respuesta": 0,
            "puntaje": 4,
            "explicacion": "Células ganglionares retinianas intrínsecamente fotosensibles (con melanopsina) proyectan por el haz retinohipotalámico al núcleo supraquiasmático ($NSQ$). Durante el día la luz activa el $NSQ$, inhibiendo la vía multisináptica hacia el núcleo paraventricular, columna intermediolateral torácica y ganglio cervical superior; en la oscuridad cesa esa inhibición y la noradrenalina ($\\beta_1/\\alpha_1$) estimula la melatonina pineal."
        },
        {
            "id": "p8",
            "pregunta": "¿Qué característica estructural comparten los órganos circunventriculares (como eminencia media, área postrema y órgano subfornical) y qué función cumplen en la integración neurohumoral?",
            "opciones": [
                "Poseen un endotelio capilar con uniones estrechas reforzadas que impiden el paso de cualquier péptido circulante hacia las neuronas sensoriales del encéfalo.",
                "Se localizan exclusivamente en la médula espinal sacra y regulan los reflejos autonómicos pélvicos sin comunicarse con los núcleos del hipotálamo ni del tronco.",
                "Son núcleos motores somáticos encargados de proyectar axones mielínicos directos hacia la musculatura esquelética axial durante las respuestas emocionales.",
                "Poseen capilares fenestrados sin barrera hematoencefálica que permiten censar hormonas u osmolaridad plasmática y verter neurohormonas a la sangre."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Los órganos circunventriculares rodean los ventrículos tercero y cuarto y carecen de barrera hematoencefálica gracias a su endotelio capilar fenestrado: unos actúan como sensores humorales ($OVLT$ y $SFO$ para osmolaridad y angiotensina II; área postrema bulbar como zona gatillo quimiorreceptora emética) y otros como sitios de secreción neuroendocrina (eminencia media y neurohipófisis)."
        },
        {
            "id": "p9",
            "pregunta": "Ante una amenaza emocional percibida por el sistema límbico, ¿qué secuencia de integración coordina las respuestas autonómicas cardiovasculares y endocrinas de defensa?",
            "opciones": [
                "La corteza prefrontal suprime por completo la actividad de la amígdala y del hipotálamo dorsomedial, induciendo bradicardia vagal y vasodilatación esplácnica.",
                "La amígdala proyecta al hipotálamo y sustancia gris periacueductal, activando descarga simpática, vasoconstricción esplácnica y eje $CRH\\text{–}ACTH\\text{–}cortisol$.",
                "Durante la reacción de alarma se inhibe el reflejo barorreceptor mediante supresión permanente de las neuronas del tracto solitario, provocando hipotensión arterial.",
                "Las eferencias límbicas descienden directamente por el haz corticoespinal lateral hacia la médula suprarrenal sin realizar sinapsis en el hipotálamo ni el bulbo."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "El núcleo central de la amígdala proyecta hacia el hipotálamo lateral y dorsomedial, el núcleo paraventricular y la sustancia gris periacueductal; estas estaciones activan las neuronas premotoras simpáticas del bulbo ventrolateral rostral ($RVLM$), modulan el reflejo barorreceptor para permitir elevación conjunta de presión arterial y frecuencia cardíaca, y disparan el eje $CRH\\text{–}ACTH\\text{–}cortisol$."
        },
        {
            "id": "p10",
            "pregunta": "Desde el punto de vista de la organización de las vías aferentes autonómicas en la médula espinal, ¿qué mecanismo neuroanatómico explica el dolor referido visceral?",
            "opciones": [
                "Las vísceras poseen una densidad de nociceptores diez veces superior a la piel, proyectando hacia áreas somatosensoriales primarias exclusivas sin converger.",
                "Las fibras aferentes viscerales viajan junto con las fibras motoras somáticas del asta anterior, despolarizando directamente los nervios cutáneos periféricos.",
                "La corteza somatosensorial interpreta cualquier descarga vagal parasimpática como un estímulo mecánico intenso procedente del dermatoma cutáneo contralateral.",
                "Las fibras nociceptivas viscerales convergen con aferencias nociceptivas cutáneas sobre las mismas neuronas espinotalámicas en el asta dorsal medular."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Los nociceptores viscerales viajan principalmente con los nervios simpáticos hacia los mismos segmentos medulares que inervan estructuras somáticas del mismo origen embrionario, convergiendo sobre neuronas de proyección espinotalámica de segundo orden en el asta dorsal; debido a la mayor densidad y representación cortical somática, el encéfalo localiza el dolor en el dermatoma correspondiente."
        }
    ]
},
{
    idExamen: "e4",
    preguntas: [
        {
            "id": "p1",
            "pregunta": "Al comparar los mecanismos de biosíntesis, almacenamiento y liberación celular de las hormonas peptídicas frente a las hormonas esteroideas, ¿qué diferencia fundamental las distingue?",
            "opciones": [
                "Las hormonas esteroideas se acumulan en gránulos densos del aparato de Golgi durante semanas y se exocitan mediante fusión vesicular dependiente de calcio extracelular.",
                "Las peptídicas se almacenan como prohormonas en vesículas y se exocitan por calcio, mientras las esteroideas se sintetizan a demanda desde colesterol y difunden al exterior.",
                "Ambos grupos hormonales requieren proteínas transportadoras activas dependientes de ATP para atravesar la bicapa lipídica de la célula endocrina hacia los capilares.",
                "Las hormonas peptídicas se sintetizan exclusivamente en el retículo endoplásmico liso a partir de ácidos grasos libres y abandonan la célula por difusión simple continua."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "Las hormonas peptídicas se traducen como preprohormonas en el retículo rugoso, se procesan en el Golgi y se almacenan en gránulos listos para exocitosis inmediata ante un alza de $Ca^{2+}$; las esteroideas son liposolubles, no pueden almacenarse en vesículas y se sintetizan a demanda a partir de colesterol difundiendo libremente por la membrana."
        },
        {
            "id": "p2",
            "pregunta": "Aunque tanto las catecolaminas medulares como las hormonas tiroideas derivan del aminoácido tirosina, ¿qué propiedades bioquímicas y farmacocinéticas oponen a ambos grupos?",
            "opciones": [
                "Las catecolaminas circulan unidas en más del noventa y nueve por ciento a globulinas plasmáticas y poseen una vida media cercana a siete días en la circulación sistémica.",
                "Las hormonas tiroideas actúan exclusivamente sobre receptores de membrana acoplados a proteínas $G_s$, generando respuestas metabólicas máximas en menos de treinta segundos.",
                "Ambos grupos se almacenan dentro de vesículas secretoras citoplasmáticas en sus células de origen y comparten idéntico mecanismo de degradación por monoaminooxidasa.",
                "Las catecolaminas son hidrosolubles, actúan en membrana con vida media de minutos, mientras las tiroideas se almacenan en coloide, viajan unidas a proteínas y actúan en núcleo."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Las catecolaminas (adrenalina, noradrenalina) son aminas hidrosolubles almacenadas en gránulos cromafines que actúan vía receptores adrenérgicos de membrana con vida media de $1\\text{ a }2\\text{ minutos}$; en cambio, $T_4$ y $T_3$ son yodotironinas liposolubles almacenadas extracelularmente en la tiroglobulina folicular, transportadas por $TBG$ y activas sobre receptores nucleares."
        },
        {
            "id": "p3",
            "pregunta": "¿Qué función fisiológica cumple el equilibrio dinámico entre la fracción libre y la fracción unida a proteínas transportadoras plasmáticas en las hormonas liposolubles?",
            "opciones": [
                "Solo la fracción libre cruza capilares, activa receptores y ejerce retroalimentación negativa, mientras la fracción unida actúa como reservorio que prolonga la vida media.",
                "La fracción unida a globulinas específicas constituye la forma biológicamente activa que ingresa al núcleo celular, mientras la fracción libre carece de afinidad receptora.",
                "El aumento aislado de la proteína transportadora hepática duplica permanentemente la acción biológica hormonal en los tejidos periféricos y suprime el eje hipofisario.",
                "Las proteínas transportadoras plasmáticas aceleran la filtración glomerular de las hormonas esteroideas y tiroideas, reduciendo su vida media a menos de cinco minutos."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "De acuerdo con la hipótesis de la hormona libre, únicamente la fracción no unida a proteínas puede atravesar el endotelio capilar hacia las células diana, metabolizarse en el hígado o filtrarse en el glomérulo; la fracción unida ($TBG$, $CBG$, $SHBG$, albúmina) funciona como depósito amortiguador que evita oscilaciones bruscas y retarda la depuración."
        },
        {
            "id": "p4",
            "pregunta": "Al analizar la transducción de señales mediada por receptores hormonales acoplados a proteínas G heterotriméricas ($GPCR$), ¿qué vía intracelular caracteriza a cada subfamilia?",
            "opciones": [
                "La subfamilia $G_q$ inhibe la adenilato ciclasa reduciendo el AMPc citosólico, mientras la subfamilia $G_i$ activa la fosfolipasa C para liberar calcio desde el retículo.",
                "La activación de proteínas $G_s$ hidroliza fosfatidilinositol bisfosfato en diacilglicerol e $IP_3$, abriendo canales nucleares de potasio sin modificar el AMPc celular.",
                "Las proteínas $G_s$ elevan AMPc activando PKA, las $G_i$ reducen AMPc y modulan canales $K^+/Ca^{2+}$, y las $G_q$ activan fosfolipasa C generando $IP_3/Ca^{2+}$ y $DAG/PKC$.",
                "Todas las subunidades $\\alpha$ de las proteínas G poseen actividad tirosina-cinasa intrínseca que fosforila directamente factores de transcripción en el núcleo celular."
            ],
            "respuesta": 2,
            "puntaje": 4,
            "explicacion": "Al unirse la hormona, el intercambio de $GDP$ por $GTP$ disocia la subunidad $G_\\alpha$ del dímero $G_{\\beta\\gamma}$: $G_{\\alpha s}$ estimula la adenilato ciclasa ($\\uparrow \\text{AMPc} \\rightarrow \\text{PKA}$), $G_{\\alpha i}$ la inhibe ($\\downarrow \\text{AMPc}$) mientras $G_{\\beta\\gamma}$ abre canales $K^+$ o cierra $Ca^{2+}$, y $G_{\\alpha q}$ activa la fosfolipasa $C\\beta$ ($IP_3 \\rightarrow \\uparrow Ca^{2+}$ y $DAG \\rightarrow \\text{PKC}$)."
        },
        {
            "id": "p5",
            "pregunta": "En los receptores hormonales con actividad tirosina-cinasa intrínseca (como el receptor de insulina o de $IGF\\text{-}1$), ¿cómo se inicia la cascada de señalización tras la unión del ligando?",
            "opciones": [
                "El ligando disocia una proteína $G_s$ acoplada al dominio intracelular del receptor, generando AMPc que fosforila residuos de serina en las proteínas adaptadoras.",
                "La unión hormonal induce dimerización o cambio conformacional con autofosforilación en tirosinas, reclutando adaptadores con dominios $SH2$ que activan $PI3K\\text{-}Akt$ y $MAPK$.",
                "El complejo hormona-receptor se internaliza intacto hacia el núcleo celular para unirse directamente a elementos de respuesta en el ADN sin activar cinasas citosólicas.",
                "La activación del receptor abre un poro catiónico transmembrana que despolariza la célula diana y activa canales de calcio dependientes de voltaje en milisegundos."
            ],
            "respuesta": 1,
            "puntaje": 5,
            "explicacion": "Los receptores tirosina-cinasa ($RTK$) experimentan dimerización (o reordenamiento alostérico en el receptor de insulina ya dimérico) y transfosforilación cruzada de residuos específicos de tirosina; estas fosfotirosinas sirven de anclaje para proteínas con dominios $SH2$ ($IRS$, $Grb2$), activando las vías $PI3K\\text{-}Akt$ (metabólica) y $Ras\\text{-}MAPK$ (mitogénica)."
        },
        {
            "id": "p6",
            "pregunta": "¿Qué mecanismo de señalización distingue a los receptores de hormona del crecimiento, prolactina y leptina frente a los receptores con actividad enzimática intrínseca?",
            "opciones": [
                "Carecen de actividad catalítica propia y dependen de tirosina-cinasas citosólicas asociadas ($JAK$) que fosforilan factores $STAT$ para dimerizar y migrar al núcleo.",
                "Son receptores nucleares residentes que permanecen unidos al ADN en ausencia de ligando y liberan correpresores cuando la hormona difunde a través de la membrana.",
                "Actúan mediante guanilato ciclasa de membrana que eleva el GMPc intracelular y activa la proteína cinasa G para fosforilar enzimas metabólicas citoplasmáticas.",
                "Se acoplan a proteínas $G_q$ triméricas que incrementan el calcio citosólico y activan la calmodulina sin modificar la transcripción génica en los tejidos diana."
            ],
            "respuesta": 3,
            "puntaje": 5,
            "explicacion": "Los receptores de citocinas clase I ($GH$, prolactina, leptina, eritropoyetina) carecen de dominio cinasa propio; su dimerización aproxima tirosina-cinasas citosólicas de la familia Janus ($JAK2$), las cuales se transfosforilan y fosforilan residuos del receptor para reclutar proteínas $STAT$ que dimerizan y regulan la transcripción nuclear."
        },
        {
            "id": "p7",
            "pregunta": "Al comparar los receptores nucleares de tipo I (glucocorticoides, andrógenos, progesterona) frente a los de tipo II (hormonas tiroideas, calcitriol), ¿qué diferencia caracteriza su localización y dinámica?",
            "opciones": [
                "Los de tipo I residen en el citosol unidos a chaperonas $HSP90$ y translocan como homodímeros tras unir ligando, mientras los de tipo II residen en el núcleo unidos a $RXR$.",
                "Los receptores de hormonas tiroideas permanecen inactivos en el citosol unidos a proteínas $G_i$, migrando al núcleo solo cuando desciende el calcio intracelular.",
                "Los receptores de glucocorticoides se encuentran permanentemente unidos al ADN nuclear formando heterodímeros con el receptor de insulina incluso en ausencia de cortisol.",
                "Ambos subtipos de receptores nucleares ejercen todos sus efectos fisiológicos en menos de diez segundos mediante apertura directa de canales iónicos plasmáticos."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "Los receptores esteroideos clásicos (tipo I: $GR$, $MR$, $AR$, $PR$) están en el citosol estabilizados por chaperonas ($HSP90$); al unirse el esteroide liberan $HSP90$, homodimerizan y migran al núcleo. Los receptores tipo II ($TR$, $VDR$, $RAR$) ya residen en el núcleo unidos al ADN junto al receptor retinoide X ($RXR$), intercambiando correpresores por coactivadores al llegar el ligando."
        },
        {
            "id": "p8",
            "pregunta": "Cuando una célula diana se expone de forma continua a concentraciones elevadas de un agonista hormonal, ¿qué diferencia distingue la desensibilización rápida de la regulación a la baja (*down-regulation*)?",
            "opciones": [
                "La regulación a la baja ocurre en menos de cinco segundos por cierre reversibles de canales iónicos, mientras la desensibilización rápida requiere días de represión génica.",
                "Ambos procesos incrementan progresivamente el número total de receptores funcionales en la membrana plasmática para amplificar la respuesta frente a estímulos crónicos.",
                "La desensibilización rápida desacopla el receptor de la proteína G vía fosforilación y $\\beta$-arrestina en minutos, mientras la *down-regulation* degrada receptores en horas.",
                "La desensibilización homóloga bloquea indistintamente todos los receptores de membrana de la célula aunque no hayan sido activados por su ligando específico."
            ],
            "respuesta": 2,
            "puntaje": 4,
            "explicacion": "En la desensibilización homóloga rápida (segundos a minutos), las cinasas de receptores acoplados a proteínas G ($GRK$) fosforilan el receptor ocupado y reclutan $\\beta$-arrestina, impidiendo su acoplamiento a proteínas G sin destruir aún el receptor; si el estímulo persiste horas o días, los receptores se endocitan y degradan en lisosomas (*down-regulation*), reduciendo su densidad total."
        },
        {
            "id": "p9",
            "pregunta": "¿Qué fenómeno de interacción hormonal explica que las hormonas tiroideas incrementen la respuesta taquicárdica y lipolítica frente a las catecolaminas sin elevar la secreción de adrenalina?",
            "opciones": [
                "Antagonismo competitivo directo, por el cual la triyodotironina desplaza a la noradrenalina de los receptores $\\alpha_1$ vasculares y bloquea la adenilato ciclasa.",
                "Permisividad hormonal, mediante la cual la $T_3$ induce la transcripción de receptores $\\beta$-adrenérgicos y proteínas $G_s$, potenciando la sensibilidad tisular a catecolaminas.",
                "Retroalimentación positiva de asa ultracorta, donde las hormonas tiroideas estimulan directamente las terminales simpáticas cardíacas para exocitar más noradrenalina.",
                "Inhibición alostérica de la fosfodiesterasa nuclear, que impide la degradación de los receptores nucleares de adrenalina en el miocardio y el tejido adiposo."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "La permisividad ocurre cuando una hormona (generalmente a través de regulación génica) resulta necesaria para que otra hormona exprese plenamente su efecto: la $T_3$ aumenta la síntesis de receptores $\\beta_1/\\beta_2$-adrenérgicos y proteínas acopladoras, sensibilizando al corazón y al tejido adiposo frente a concentraciones normales de catecolaminas."
        },
        {
            "id": "p10",
            "pregunta": "De acuerdo con la relación en estado estacionario entre concentración plasmática, tasa de secreción y tasa de aclaramiento metabólico ($MCR$), ¿qué ocurre en un paciente con insuficiencia hepática o renal grave?",
            "opciones": [
                "La concentración plasmática de hormonas depuradas por ese órgano disminuye drásticamente aunque la glándula endocrina mantenga constante su tasa de secreción.",
                "La tasa de aclaramiento metabólico aumenta al doble por compensación enzimática periférica, obligando a la hipófisis a suprimir por completo las hormonas tróficas.",
                "El aclaramiento metabólico depende exclusivamente del flujo sanguíneo cerebral, por lo que las enfermedades hepáticas o renales nunca modifican la vida media hormonal.",
                "Al disminuir el aclaramiento metabólico de una hormona, su vida media se prolonga y su nivel plasmático puede elevarse incluso con una tasa de secreción glandular normal."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "En equilibrio dinámico, la concentración plasmática hormonal equivale a $\\text{Tasa de secreción} / MCR$. Si el hígado (principal sitio de inactivación y conjugación esteroidea/peptídica) o el riñón (filtración y degradación tubular de péptidos como insulina y $PTH$) reducen su aclaramiento, la vida media hormonal se alarga y pueden acumularse hormonas o metabolitos sin hiperproducción glandular."
        }
    ]
},
{
    idExamen: "e5",
    preguntas: [
        {
            "id": "p1",
            "pregunta": "En la fisiología del sistema hipotálamo-hipofisario, ¿qué proceso define funcionalmente a las neuronas neurosecretoras como transductores neuroendocrinos?",
            "opciones": [
                "Las neuronas neurosecretoras transmiten potenciales de acción directos hasta las glándulas periféricas mediante sinapsis colinérgicas rápidas sin liberar péptidos a la sangre.",
                "Las neuronas neurosecretoras integran aferencias sinápticas eléctricas y las traducen en secreción de neurohormonas hacia capilares fenestrados para actuar a distancia.",
                "La transducción neuroendocrina ocurre exclusivamente en las células epiteliales de la adenohipófisis cuando reciben potenciales de acción desde el nervio vago craneal.",
                "Las hormonas liberadas por las terminales hipotalámicas viajan por el líquido cefalorraquídeo ventricular hasta las gónadas y tiroides sin ingresar al torrente vascular."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "Las neuronas neurosecretoras hipotalámicas reciben información neural mediante sinapsis clásicas desde múltiples áreas encefálicas y convierten esa señal eléctrica en una señal humoral al exocitar neurohormonas hacia capilares fenestrados (en la eminencia media o la neurohipófisis)."
        },
        {
            "id": "p2",
            "pregunta": "¿Qué importancia funcional tiene la arquitectura del sistema porta hipotálamo-hipofisario en la comunicación entre el hipotálamo parvocelular y la adenohipófisis?",
            "opciones": [
                "La eminencia media posee capilares con barrera hematoencefálica hermética que impide el paso de péptidos parvocelulares hacia la circulación portal adenohipofisaria.",
                "Los factores hipofisiotrópicos hipotalámicos drenan primero hacia la vena cava superior y recirculan por todo el organismo antes de alcanzar los receptores hipofisarios.",
                "La adenohipófisis recibe su irrigación principal directamente desde las arterias hipofisarias superiores, mientras la neurohipófisis depende del sistema venoso portal.",
                "El plexo capilar fenestrado de la eminencia media recoge neurohormonas parvocelulares y las lleva por vasos portales a la adenohipófisis en alta concentración sin dilución."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "Las neurohormonas hipotalámicas se producen en cantidades mínimas; gracias al sistema porta hipotálamo-hipofisario, pasan del plexo capilar primario de la eminencia media directamente al plexo secundario sinusoidal adenohipofisario sin diluirse en la circulación sistémica."
        },
        {
            "id": "p3",
            "pregunta": "Al relacionar las cinco poblaciones celulares endocrinas de la adenohipófisis con sus factores hipotalámicos reguladores, ¿qué correspondencia fisiológica es correcta?",
            "opciones": [
                "Los corticotropos liberan $ACTH$ por estímulo de $CRH$, los tirotropos liberan $TSH$ por $TRH$, y los lactotropos secretan prolactina bajo freno tónico de dopamina.",
                "Los somatotropos sintetizan gonadotropinas bajo control de somatostatina, mientras los gonadotropos secretan hormona del crecimiento estimulados por dopamina arcuata.",
                "Cada población celular de la adenohipófisis sintetiza simultáneamente las seis hormonas tróficas y las libera de forma inespecífica ante cualquier pulso de $TRH$.",
                "Los tirotropos y corticotropos comparten el mismo receptor de membrana para $GnRH$, diferenciándose únicamente por la velocidad de degradación de sus gránulos densos."
            ],
            "respuesta": 0,
            "puntaje": 4,
            "explicacion": "La adenohipófisis contiene cinco tipos celulares especializados: somatotropos ($GH$, regulados por $GHRH$ y somatostatina), tirotropos ($TSH$, por $TRH$), corticotropos ($ACTH$, por $CRH$), gonadotropos ($LH/FSH$, por $GnRH$) y lactotropos (prolactina, inhibidos tónicamente por dopamina)."
        },
        {
            "id": "p4",
            "pregunta": "¿De qué manera el procesamiento proteolítico tejido-específico de la proopiomelanocortina ($POMC$) determina los péptidos activos secretados en la hipófisis y el hipotálamo?",
            "opciones": [
                "Los corticotropos adenohipofisarios expresan convertasa $PC2$ que escinde completamente la $ACTH$ en $\\alpha\\text{-}MSH$ antes de exocitarla hacia la circulación sistémica.",
                "La proopiomelanocortina ($POMC$) es una hormona esteroidea sintetizada en la corteza suprarrenal que regula por retroalimentación positiva la secreción de vasopresina.",
                "La convertasa $PC1/3$ de corticotropos escinde $POMC$ en $ACTH$ y $\\beta\\text{-}lipotropina$, mientras $PC2$ en otras neuronas la procesa hacia $\\alpha\\text{-}MSH$ y $\\beta\\text{-}endorfina$.",
                "El exceso crónico de $ACTH$ en la insuficiencia suprarrenal primaria reduce la pigmentación cutánea al bloquear los receptores de melanocortina $MC1R$ en los melanocitos."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "La $POMC$ es una poliproteína precursora cuya escisión depende de las prohormona convertasas presentes: en los corticotropos adenohipofisarios predomina $PC1/3$ generando $ACTH$ y $\\beta\\text{-}lipotropina$, mientras en neuronas del núcleo arcuato y lóbulo intermedio $PC2$ escinde la $ACTH$ en $\\alpha\\text{-}MSH$ y la $\\beta\\text{-}lipotropina$ en $\\beta\\text{-}endorfina$."
        },
        {
            "id": "p5",
            "pregunta": "En los circuitos de autorregulación del eje hipotálamo-hipófisis-glándula periférica, ¿qué niveles conectan las asas de retroalimentación negativa larga, corta y ultracorta?",
            "opciones": [
                "El asa larga consiste en la inhibición directa de la secreción hipotalámica de $CRH$ ejercida por su propia concentración en la hendidura sináptica de la eminencia media.",
                "En el asa larga las hormonas periféricas frenan hipófisis e hipotálamo, en el asa corta las tróficas frenan al hipotálamo, y en la ultracorta la neurohormona se autofrena.",
                "La retroalimentación de asa corta ocurre cuando el cortisol o la tiroxina atraviesan la barrera hematoencefálica para suprimir los receptores nucleares del núcleo arcuato.",
                "Los ejes neuroendocrinos carecen de mecanismos de retroalimentación de asa corta debido a que el flujo sanguíneo en los vasos portales es estrictamente unidireccional."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "La estabilidad de los ejes endocrinos depende de tres niveles jerárquicos de retroalimentación negativa: el asa larga (hormonas de la glándula periférica sobre adenohipófisis e hipotálamo), el asa corta (hormonas adenohipofisarias sobre el hipotálamo vía flujo retrógrado portal) y el asa ultracorta (autorregulación de la neurohormona sobre las propias neuronas hipotalámicas)."
        },
        {
            "id": "p6",
            "pregunta": "Aunque los ejes endocrinos operan habitualmente por retroalimentación negativa, ¿qué ejemplos fisiológicos emplean retroalimentación positiva y cómo se interrumpe cada ciclo?",
            "opciones": [
                "La retroalimentación positiva constituye el mecanismo dominante que mantiene estables la glucemia, la calcemia y la concentración plasmática de tiroxina libre en reposo.",
                "Cualquier elevación aguda de cortisol plasmático activa un circuito de retroalimentación positiva hipotalámica que amplifica la liberación de $CRH$ y $ACTH$ sin límite.",
                "Los lazos de retroalimentación positiva carecen de mecanismos fisiológicos de terminación, provocando hiperestimulación permanente de la glándula periférica tras activarse.",
                "El alza sostenida de estradiol preovulatorio dispara el pico de $LH$ y la distensión cervical amplifica oxitocina, terminando cada ciclo al ovular o expulsar el feto."
            ],
            "respuesta": 3,
            "puntaje": 5,
            "explicacion": "La retroalimentación positiva amplifica una señal hasta alcanzar un evento fisiológico culminante que rompe el ciclo: las concentraciones elevadas y sostenidas de $17\\beta\\text{-}estradiol$ desencadenan el pico de $LH$ (que termina con la ovulación y luteinización), y la distensión del cuello uterino estimula la oxitocina en el reflejo de Ferguson (que cesa al completarse el parto)."
        },
        {
            "id": "p7",
            "pregunta": "¿Por qué la naturaleza pulsátil de la secreción hipotalámica de neurohormonas como $GnRH$ o $GHRH$ resulta esencial para sostener la respuesta de sus células diana adenohipofisarias?",
            "opciones": [
                "Los pulsos intermitentes permiten el reciclaje y resensibilización de receptores hipofisarios, mientras la exposición continua los desensibiliza e internaliza frenando el eje.",
                "La administración continua y constante de $GnRH$ exógena maximiza la transcripción de receptores en los gonadotropos, duplicando la secreción sostenida de $LH$ y $FSH$." ,
                "La frecuencia de los pulsos hipotalámicos de $GnRH$ carece de efecto sobre la proporción de gonadotropinas, secretándose siempre cantidades equimolares de $LH$ y $FSH$.",
                "Los pulsos rápidos de $GnRH$ estimulan selectivamente la síntesis de subunidad $\\beta$ de $FSH$, mientras los pulsos lentos favorecen de forma exclusiva la descarga de $LH$."
            ],
            "respuesta": 0,
            "puntaje": 5,
            "explicacion": "Los receptores de neurohormonas peptídicas en la adenohipófisis son receptores acoplados a proteínas G que sufren fosforilación, desensibilización e internalización cuando son ocupados de forma ininterrumpida; los intervalos libres entre pulsos permiten desfosforilar y reciclar los receptores hacia la membrana."
        },
        {
            "id": "p8",
            "pregunta": "En la regulación neuroendocrina del eje somatotropo, ¿cómo coordinan la $GHRH$, la somatostatina y el factor de crecimiento insulínico tipo 1 ($IGF\\text{-}1$) la secreción de hormona del crecimiento?",
            "opciones": [
                "La somatostatina hipotalámica estimula la exocitosis de $GH$ en los somatotropos, mientras la $GHRH$ inhibe la síntesis hepática de $IGF\\text{-}1$ durante el crecimiento.",
                "El factor de crecimiento insulínico tipo 1 ($IGF\\text{-}1$) carece de receptores en el hipotálamo y la hipófisis, sin participar en el control retrógrado del eje somatotropo.",
                "La $GHRH$ estimula y la somatostatina inhibe la secreción de $GH$, la cual induce $IGF\\text{-}1$ hepático que frena a los somatotropos y estimula somatostatina hipotalámica.",
                "La secreción adenohipofisaria de hormona del crecimiento permanece completamente estable durante todo el día sin responder a la hipoglucemia ni al sueño de ondas lentas."
            ],
            "respuesta": 2,
            "puntaje": 5,
            "explicacion": "Los pulsos de $GH$ surgen de la descarga alternante de $GHRH$ (núcleo arcuato, vía $G_s$-AMPc) y caídas del tono inhibidor de somatostatina (área periventricular, vía $G_i$). La $GH$ estimula la síntesis hepática de $IGF\\text{-}1$, que cierra el asa larga inhibiendo los somatotropos y activando la somatostatina hipotalámica."
        },
        {
            "id": "p9",
            "pregunta": "¿Qué rasgo distingue el control hipotalámico de los lactotropos adenohipofisarios frente al resto de las células endocrinas de la adenohipófisis?",
            "opciones": [
                "Los lactotropos adenohipofisarios dependen de un estímulo continuo de hormona liberadora de prolactina específica, atrofiándose cuando se interrumpe el tallo hipofisario.",
                "La dopamina tuberoinfundibular inhibe tónicamente los lactotropos vía receptores $D_2$, mientras la succión del pezón frena la dopamina y eleva la secreción de prolactina.",
                "Los antagonistas dopaminérgicos reducen drásticamente la prolactina plasmática al potenciar la unión de dopamina sobre receptores $D_2$ acoplados a proteínas $G_s$.",
                "La prolactina ejerce retroalimentación negativa directa mediante la secreción de una hormona esteroidea periférica producida exclusivamente por los alvéolos mamarios."
            ],
            "respuesta": 1,
            "puntaje": 4,
            "explicacion": "A diferencia del resto de las hormonas adenohipofisarias, la prolactina está sometida a un control hipotalámico predominantemente inhibidor ejercido por la dopamina del sistema tuberoinfundibular sobre receptores $D_2$ ($G_i$). Por ello, la sección del tallo o los fármacos antagonistas $D_2$ elevan la prolactinemia, y la propia prolactina frena su secreción estimulando la dopamina hipotalámica (asa corta)."
        },
        {
            "id": "p10",
            "pregunta": "Al comparar la ritmicidad circadiana de los ejes neuroendocrinos en un sujeto con ciclo vigilia-sueño diurno normal, ¿qué patrón temporal caracteriza al eje corticotropo frente al eje somatotropo?",
            "opciones": [
                "La hormona del crecimiento alcanza su pico secretor máximo al mediodía tras la ingesta de carbohidratos, mientras el cortisol se eleva principalmente durante el sueño profundo.",
                "Los ritmos circadianos neuroendocrinos se generan de forma autónoma en la corteza suprarrenal y la tiroides sin participación del núcleo supraquiasmático hipotalámico.",
                "El eje $CRH\\text{–}ACTH\\text{–}cortisol$ presenta su concentración mínima alrededor de las siete de la mañana y alcanza su pico máximo cerca de la medianoche en sujetos diurnos.",
                "El núcleo supraquiasmático impulsa el pico matinal de $ACTH$ y cortisol al despertar, mientras la $GH$ muestra pulsos máximos al iniciar el sueño profundo de ondas lentas."
            ],
            "respuesta": 3,
            "puntaje": 4,
            "explicacion": "El marcapasos circadiano del núcleo supraquiasmático sincroniza los ejes neuroendocrinos: el eje $CRH\\text{–}ACTH\\text{–}cortisol$ alcanza su mínimo alrededor de la medianoche y su máximo cerca del despertar ($6:00\\text{–}8:00\\text{ h}$), mientras que los pulsos de mayor amplitud de $GH$ se desencadenan durante las primeras fases del sueño profundo de ondas lentas (estadios $N3$)."
        }
    ]
}
]};
