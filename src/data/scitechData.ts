import {
  BadgeInfo,
  BusinessScene,
  ComparisonRow,
  EthicsCriterion,
  KnowledgeFormCard,
  ResearchCaseTemplate,
  TimelineEra,
} from '../types/scitech';

export const INSPIRATIONAL_QUOTES: { text: string; source: string }[] = [
  {
    text: 'La ciencia entiende, la investigación descubre, y la tecnología transforma nuestra realidad.',
    source: 'Ciclo de Progreso SciTech',
  },
  {
    text: 'La investigación despierta la pregunta, la ciencia comprueba la verdad y la tecnología la convierte en acción responsable.',
    source: 'Principio de Acción Sostenible',
  },
  {
    text: 'La investigación científica es el puente metódico entre la curiosidad humana y la verdad comprobable.',
    source: 'Rigor y Descubrimiento',
  },
  {
    text: 'La ciencia transforma la curiosidad de la historia humana en leyes y tecnología capaces de mejorar nuestra calidad de vida.',
    source: 'Método y Sociedad',
  },
];

export const LAB_BADGES: BadgeInfo[] = [
  {
    id: 'explorador',
    title: 'Explorador del Saber',
    subtitle: 'Completó los 4 mini-quices de formas de conocimiento.',
    module: 'Módulo 1 · Conocimiento',
    xpBonus: 50,
  },
  {
    id: 'rigor',
    title: 'Rigor Científico',
    subtitle: 'Diseñó un proyecto completo y validó el checklist ético.',
    module: 'Módulo 2 · Método Científico',
    xpBonus: 60,
  },
  {
    id: 'ecotech',
    title: 'Arquitecto Eco-Tech',
    subtitle: 'Alcanzó eficiencia sostenible óptima en la Casa Eco-Friendly.',
    module: 'Módulo 3 · Casa Eco-Friendly',
    xpBonus: 60,
  },
  {
    id: 'estratega',
    title: 'Estratega Digital',
    subtitle: 'Lideró la transformación tecnológica de la empresa con ética.',
    module: 'Módulo 4 · Gestión Empresarial',
    xpBonus: 80,
  },
];

export const KNOWLEDGE_FORMS: KnowledgeFormCard[] = [
  {
    id: 'cotidiano',
    title: 'Conocimiento Cotidiano',
    tagline: 'Experiencias del día a día',
    summary:
      'Nace de la observación espontánea y de la práctica diaria. No sigue reglas estrictas ni protocolos de laboratorio, brindando un aprendizaje libre e inmediato.',
    characteristics: [
      'Basado en la costumbre, intuición y ensayo-error.',
      'Útil para resolver situaciones inmediatas de la vida diaria.',
      'Puede variar según la percepción personal de cada individuo.',
    ],
    realExamples: [
      'Saber qué ruta tomar para evitar el tráfico en hora pico.',
      'Calcular al ojo cuánta agua necesita una planta según la textura de la tierra.',
      'Notar que un cliente prefiere atención rápida por WhatsApp al mediodía.',
    ],
    accentColor: 'amber',
    quiz: {
      question: 'Un vendedor nota que los viernes llueve más y vende más paraguas sin hacer estadísticas. ¿Qué conocimiento aplica?',
      options: [
        'Conocimiento Cotidiano, basado en experiencia diaria directa.',
        'Conocimiento Científico, porque usa variables controladas.',
        'Conocimiento Filosófico, porque reflexiona sobre el clima.',
      ],
      correctIndex: 0,
      explanation:
        'Es conocimiento cotidiano: surge de la observación práctica del día a día sin un protocolo formal de medición ni verificación estadística.',
    },
  },
  {
    id: 'religioso',
    title: 'Conocimiento Religioso',
    tagline: 'Fe, tradiciones y sentido espiritual',
    summary:
      'Se fundamenta en la fe, las tradiciones culturales y los textos sagrados. Aporta valores morales y respuestas trascendentales que no se someten a prueba empírica.',
    characteristics: [
      'Aceptado por convicción espiritual o tradición comunitaria.',
      'No exige demostración experimental ni refutación física.',
      'Orienta normas éticas, esperanza y cohesión social.',
    ],
    realExamples: [
      'Celebraciones tradicionales transmitidas entre generaciones en una comunidad.',
      'Principios morales inspirados en textos sagrados como guía de conducta.',
      'Rituales de agradecimiento antes de iniciar la cosecha o un proyecto familiar.',
    ],
    accentColor: 'sky',
    quiz: {
      question: '¿Cuál es el rasgo distintivo del conocimiento religioso frente al conocimiento científico?',
      options: [
        'Exige experimentos repetibles en laboratorio antes de ser aceptado.',
        'Se sustenta en la fe y la tradición, sin requerir verificación empírica.',
        'Cambia cada semana según nuevas encuestas de mercado.',
      ],
      correctIndex: 1,
      explanation:
        'El conocimiento religioso se apoya en la fe, las creencias y la tradición, por lo que no se somete a pruebas experimentales ni duda metódica.',
    },
  },
  {
    id: 'filosofico',
    title: 'Conocimiento Filosófico',
    tagline: 'Reflexión profunda, lógica y crítica',
    summary:
      'Surge de hacerse preguntas fundamentales sobre la existencia, la ética, la verdad y el propósito humano mediante el razonamiento lógico, siempre abierto al debate.',
    characteristics: [
      'Cuestiona supuestos profundos y busca el porqué de las cosas.',
      'Utiliza la argumentación racional, crítica y sistemática.',
      'Sus conclusiones permanecen abiertas al análisis y la reinterpretación.',
    ],
    realExamples: [
      'Debatir si una empresa debe priorizar la privacidad del usuario sobre el lucro de datos.',
      'Cuestionar cómo la tecnología redefine las relaciones humanas y la atención.',
      'Analizar éticamente si una automatización reemplaza o potencia el talento humano.',
    ],
    accentColor: 'cyan',
    quiz: {
      question: 'Un equipo debate: "¿Es justo usar algoritmos para vigilar cada minuto del trabajador?". ¿Qué forma de conocimiento predomina?',
      options: [
        'Cotidiano, porque ocurre en la oficina.',
        'Filosófico, porque indaga con lógica y ética sobre valores humanos.',
        'Religioso, porque habla de justicia.',
      ],
      correctIndex: 1,
      explanation:
        'El conocimiento filosófico emplea el razonamiento crítico y ético para cuestionar principios profundos que orientan nuestras decisiones.',
    },
  },
  {
    id: 'cientifico',
    title: 'Conocimiento Científico',
    tagline: 'Métodos verificables y evidencia',
    summary:
      'Es el saber más confiable para explicar fenómenos reales: parte de la observación rigurosa, formula hipótesis, experimenta, registra datos y es validado por expertos.',
    characteristics: [
      'Metódico, sistemático, objetivo y contrastable con la realidad.',
      'Busca eliminar sesgos personales mediante evidencia comprobable.',
      'Genera leyes y teorías que impulsan tecnologías prácticas.',
    ],
    realExamples: [
      'Medir durante 30 días cuántos kilovatios genera un panel solar bajo distinta radiación.',
      'Analizar datos reales de rotación de inventario y encuestas para frenar caída de ventas.',
      'Validar ensayos clínicos de una vacuna antes de distribuirla a la población.',
    ],
    accentColor: 'emerald',
    quiz: {
      question: 'Para confirmar si un canal de agua lluvia filtra impurezas, tomas muestras y mides la turbidez durante 15 días. ¿Qué conocimiento produces?',
      options: [
        'Conocimiento Científico, al usar medición, registro y verificación empírica.',
        'Conocimiento Cotidiano, porque es agua de lluvia común.',
        'Conocimiento Filosófico, porque buscas la verdad del agua.',
      ],
      correctIndex: 0,
      explanation:
        'Al recolectar muestras, medir variables y comprobar resultados replicables, construyes conocimiento científico confiable.',
    },
  },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'paleolitico',
    period: 'Paleolítico',
    title: 'Primeros registros, fuego y piedra',
    figure: 'Primeras comunidades humanas',
    breakthrough: 'Grabado de conteos numéricos en huesos y piedras; dominio del fuego y herramientas líticas.',
    impact: 'Marcó el inicio de la técnica empírica y el pensamiento matemático básico para sobrevivir y organizar recursos.',
    category: 'Orígenes',
  },
  {
    id: 'antigua',
    period: 'Edad Antigua',
    title: 'Astronomía, calendarios y rueda',
    figure: 'Mesopotamia, Egipto y Antigua Grecia',
    breakthrough: 'Sistemas de numeración, calendarios agrícolas, la rueda, escritura y filosofía natural (física, biología y medicina).',
    impact: 'Permitió planificar cosechas, comerciar a mayor escala y pasar del mito a la explicación racional de la naturaleza.',
    category: 'Civilizaciones',
  },
  {
    id: 'copernico',
    period: 'Siglo XVI · 1543',
    title: 'Giro Heliocéntrico',
    figure: 'Nicolás Copérnico',
    breakthrough: 'Demostró matemáticamente que la Tierra gira alrededor del Sol y no es el centro inmóvil del universo.',
    impact: 'Rompió dogmas de la Edad Media e inauguró la Revolución Científica basada en observación y cálculo.',
    category: 'Revolución Científica',
  },
  {
    id: 'newton',
    period: 'Siglo XVII · 1687',
    title: 'Leyes del Movimiento y Gravedad',
    figure: 'Isaac Newton',
    breakthrough: 'Formulaciones universales de la gravitación, la mecánica clásica y el cálculo matemático.',
    impact: 'Unificó la física terrestre y celeste, sentando la base de la ingeniería y las Revoluciones Industriales.',
    category: 'Leyes Universales',
  },
  {
    id: 'einstein',
    period: 'Siglo XX · 1905–1915',
    title: 'Relatividad del Espacio y Tiempo',
    figure: 'Albert Einstein',
    breakthrough: 'Revolucionó la física moderna explicando la equivalencia masa-energía y la curvatura del espacio-tiempo.',
    impact: 'Hizo posible tecnologías actuales como el GPS, las comunicaciones satelitales y la electrónica avanzada.',
    category: 'Física Moderna',
  },
  {
    id: 'digital',
    period: 'Siglo XXI · Era Actual',
    title: 'Revolución Digital y Sostenibilidad',
    figure: 'Redes, IoT, Analítica y Energías Limpias',
    breakthrough: 'Integración de software ERP/CRM, sensores IoT, energías renovables e inteligencia de negocios basada en datos.',
    impact: 'Multiplica la eficiencia productiva y exige un uso ético que proteja el planeta y la privacidad humana.',
    category: 'Era Digital',
  },
];

export const RESEARCH_COMPARISON: ComparisonRow[] = [
  {
    criterion: 'Definición y propósito',
    leftTitle: 'Investigación Vulgar / General',
    leftText:
      'Cualquier diligencia o búsqueda informal que realiza una persona para averiguar o resolver algo de interés cotidiano.',
    rightTitle: 'Investigación Científica',
    rightText:
      'Proceso planificado, formal y sistemático regido por el método científico para producir conocimientos válidos y contrastables.',
  },
  {
    criterion: 'Rigurosidad y método',
    leftTitle: 'Investigación Vulgar / General',
    leftText:
      'No exige método formal; se apoya en la experiencia personal, la intuición o procedimientos espontáneos.',
    rightTitle: 'Investigación Científica',
    rightText:
      'Altamente estructurada, controlada y crítica; sigue un protocolo riguroso con instrumentos válidos y confiables.',
  },
  {
    criterion: 'Objetividad',
    leftTitle: 'Investigación Vulgar / General',
    leftText:
      'Puede verse influenciada por subjetividades, creencias previas, prejuicios o impresiones personales.',
    rightTitle: 'Investigación Científica',
    rightText:
      'Estrictamente objetiva; busca eliminar sesgos personales exigiendo neutralidad ética y verificación empírica.',
  },
  {
    criterion: 'Alcance y utilidad',
    leftTitle: 'Investigación Vulgar / General',
    leftText:
      'Su utilidad suele limitarse al ámbito personal o inmediato de quien realiza la consulta.',
    rightTitle: 'Investigación Científica',
    rightText:
      'Trasciende casos aislados para generar leyes, principios generales, teorías o tecnologías aplicables a la sociedad.',
  },
];

export const SOCIETY_COMPARISON: ComparisonRow[] = [
  {
    criterion: 'Tecnología predominante',
    leftTitle: 'Sociedad Antigua',
    leftText:
      'Herramientas de piedra y hueso, dominio del fuego, agricultura manual, ganadería y la rueda para transporte.',
    rightTitle: 'Sociedad Moderna',
    rightText:
      'Celulares, computadores, automatización empresarial, sensores IoT, energías limpias y avances médicos.',
  },
  {
    criterion: 'Comunicación y saber',
    leftTitle: 'Sociedad Antigua',
    leftText:
      'Comunicación mediante símbolos, escritura temprana y transmisión oral presencial dentro de comunidades locales.',
    rightTitle: 'Sociedad Moderna',
    rightText:
      'Comunicación inmediata por Internet, educación virtual y acceso global a datos en tiempo real.',
  },
  {
    criterion: 'Enfoque productivo',
    leftTitle: 'Sociedad Antigua',
    leftText:
      'Orientada principalmente a satisfacer necesidades básicas y asegurar la supervivencia de la comunidad.',
    rightTitle: 'Sociedad Moderna',
    rightText:
      'Impulsa la creación de empresas digitales, analítica de mercados y soluciones a problemas complejos.',
  },
  {
    criterion: 'Impacto ambiental y riesgos',
    leftTitle: 'Sociedad Antigua',
    leftText:
      'Transformación gradual del entorno natural con bajo residuo industrial, pero alta vulnerabilidad climática.',
    rightTitle: 'Sociedad Moderna',
    rightText:
      'Aumenta la eficiencia y calidad de vida, pero exige prevenir contaminación electrónica, dependencia digital y brechas de privacidad.',
  },
];

export const RESEARCH_CASES: ResearchCaseTemplate[] = [
  {
    id: 'ventas',
    title: 'Caída de ventas en tienda comercial',
    context: 'Las ventas cayeron 22% en el último trimestre y el equipo no sabe si es por precios, atención o falta de inventario.',
    observationPrompt: 'Registra el síntoma observable inicial:',
    sampleObservation: 'Caída del 22% en ventas trimestrales junto con quejas por demoras y falta de stock en productos clave.',
    objectiveOptions: [
      'Identificar las causas de la caída de ventas y mejorar la conversión en 60 días.',
      'Cambiar el color del local sin preguntar a los clientes.',
      'Aumentar el precio para compensar las menores unidades vendidas.',
    ],
    hypothesisOptions: [
      'Si implementamos control digital de inventario y seguimiento CRM en línea, las ventas subirán al menos 18% al reducir quiebres de stock.',
      'Las ventas bajaron únicamente por mala suerte del mercado local.',
      'Publicar más memes sin atender pedidos resolverá el desorden operativo.',
    ],
    recommendedApproach: 'Mixta',
    approachReason:
      'Combina datos Cuantitativos (cifras de ventas y rotación de inventario) con percepción Cualitativa (entrevistas y escucha social de clientes).',
    environmentRecommendation: 'Campo',
    dataInsight:
      'El 75% de los clientes consultados afirmó comprar a marcas que siguen en línea cuando reciben respuesta rápida y disponibilidad clara.',
    conclusionPrompt:
      'La hipótesis se valida con evidencia: la integración de datos de inventario y escucha al cliente permite tomar decisiones objetivas.',
  },
  {
    id: 'agua',
    title: 'Desperdicio de agua potable en el hogar',
    context: 'Una vivienda consume 42% más agua que el promedio del barrio en riego de jardín y lavado de patios.',
    observationPrompt: 'Define el problema medible:',
    sampleObservation: 'Alto consumo mensual de agua potable (28 m³) destinado a riego manual y limpieza de zonas exteriores.',
    objectiveOptions: [
      'Reducir el consumo de agua potable en un 35% mediante captación y filtrado de agua lluvia.',
      'Prohibir el riego de todas las plantas de la casa.',
      'Dejar de medir el contador para no preocuparse por la factura.',
    ],
    hypothesisOptions: [
      'Si instalamos canales de techo con tanque filtrante para riego y limpieza, ahorraremos más del 35% de agua potable.',
      'Regar a mediodía bajo el sol evaporará menos agua.',
      'El agua lluvia no sirve para limpieza ni jardinería.',
    ],
    recommendedApproach: 'Cuantitativa',
    approachReason:
      'Requiere mediciones numéricas exactas: litros captados por lluvia, caudal filtrado, consumo en m³ y porcentaje de ahorro mensual.',
    environmentRecommendation: 'Campo',
    dataInsight:
      'Durante 30 días de registro, el sistema de canales recuperó 620 litros útiles, cubriendo el 85% del riego y limpieza exterior.',
    conclusionPrompt:
      'Se confirma la hipótesis: la tecnología eco-friendly transforma un recurso natural desaprovechado en ahorro medible y sostenible.',
  },
  {
    id: 'retencion',
    title: 'Baja fidelización de clientes digitales',
    context: 'Los usuarios compran una vez en la tienda virtual, pero solo el 14% regresa en los siguientes 90 días.',
    observationPrompt: 'Describe el fenómeno detectado:',
    sampleObservation: 'Tasa de recompra de apenas 14% y abandono tras la primera entrega por falta de seguimiento postventa.',
    objectiveOptions: [
      'Comprender la experiencia postventa y elevar la recompra al 30% mediante estrategia digital.',
      'Enviar 10 correos diarios idénticos a toda la base de contactos.',
      'Eliminar los canales de atención al cliente para ahorrar tiempo.',
    ],
    hypothesisOptions: [
      'Si aplicamos encuestas breves de satisfacción y seguimiento personalizado por CRM, la recompra aumentará al menos 12 puntos.',
      'Los clientes no vuelven porque olvidaron el nombre del producto.',
      'Ocultar las reseñas negativas mejorará automáticamente la recompra.',
    ],
    recommendedApproach: 'Cualitativa',
    approachReason:
      'Aunque mide retención, el foco inicial requiere entrevistas y análisis de discurso para entender emociones, expectativas y fricciones reales.',
    environmentRecommendation: 'Campo',
    dataInsight:
      'Las entrevistas revelaron que los clientes valoran instrucciones de uso y respuesta empática dentro de las primeras 24 horas.',
    conclusionPrompt:
      'La investigación demuestra que escuchar metódicamente al cliente transforma la intuición en propuestas de valor diferenciadas.',
  },
];

export const ETHICS_CRITERIA: EthicsCriterion[] = [
  {
    id: 'planificada',
    label: 'Planificada',
    question: '¿Definiste objetivos, cronograma e instrumentos antes de recolectar datos?',
    riskIfMissing: 'Sin planificación el proyecto improvisa y pierde foco.',
  },
  {
    id: 'objetiva',
    label: 'Objetiva',
    question: '¿Evitaste sesgos personales o manipular cifras para confirmar tu idea favorita?',
    riskIfMissing: 'Los sesgos distorsionan la realidad y llevan a malas decisiones.',
  },
  {
    id: 'original',
    label: 'Original',
    question: '¿Aporta una solución propia o adaptación contextualizada sin plagiar fuentes?',
    riskIfMissing: 'Copiar sin análisis no genera aprendizaje ni innovación real.',
  },
  {
    id: 'sistematica',
    label: 'Sistemática',
    question: '¿Seguiste una secuencia lógica ordenada desde el problema hasta la conclusión?',
    riskIfMissing: 'Datos desordenados impiden relacionar causas y efectos.',
  },
  {
    id: 'verificable',
    label: 'Verificable',
    question: '¿Tus registros y métricas pueden ser comprobados y replicados por otra persona?',
    riskIfMissing: 'Sin evidencia contrastable no hay rigor científico.',
  },
  {
    id: 'etica',
    label: 'Ética y Privacidad',
    question: '¿Respetaste la privacidad de los participantes y el impacto ambiental/social?',
    riskIfMissing: 'Toda tecnología e investigación exige neutralidad ética y consentimiento.',
  },
];

export const BUSINESS_SCENES: BusinessScene[] = [
  {
    id: 'escena-1',
    sceneNumber: 'Escena 1 · Diagnóstico con Don Carlos',
    title: 'Desorden de inventarios y registros manuales',
    narrator:
      'En la empresa faltan datos claros de existencias, se cometen errores en los pedidos y los trabajadores se comunican con retraso.',
    dialogueSpeaker: 'Don Carlos (Gerente)',
    dialogueText:
      'Laura, necesitamos una solución urgente para organizar la empresa. Andrés no sabe cuántas unidades quedan disponibles.',
    options: [
      {
        id: 'erp-inventario',
        label: 'Sistema ERP / Hoja de inventario en tiempo real',
        techType: 'Dura',
        description: 'Digitalizar entradas, salidas y alertas de stock mínimo para Andrés.',
        kpiDelta: { organization: 26, timeSaved: 22, satisfaction: 12, risk: 4 },
        feedback: 'Excelente elección: Andrés ahora consulta el stock exacto en segundos sin adivinar.',
        dialogueResponse: '¡Ahora podemos consultar las cantidades disponibles al instante desde el sistema!',
        speaker: 'Andrés (Inventarios)',
      },
      {
        id: 'libretas-papel',
        label: 'Mantener libretas físicas por estantería',
        techType: 'Blanda',
        description: 'Pedir al equipo que anote todo manualmente en cuadernos separados.',
        kpiDelta: { organization: 4, timeSaved: -8, satisfaction: -5, risk: 2 },
        feedback: 'Riesgo operativo: el registro manual sigue generando errores de conteo y demoras.',
        dialogueResponse: 'Las libretas se pierden y tardamos horas cruzando los pedidos del día.',
        speaker: 'Andrés (Inventarios)',
      },
      {
        id: 'ia-sin-capacitacion',
        label: 'Automatización total sin capacitar al personal',
        techType: 'Riesgo',
        description: 'Instalar software complejo de golpe sin explicar cómo usarlo.',
        kpiDelta: { organization: 10, timeSaved: 5, satisfaction: -4, risk: 24 },
        feedback: 'Alerta de dependencia tecnológica: la tecnología sin capacitación genera rechazo y bloqueos.',
        dialogueResponse: 'El sistema es complejo y nadie sabe cómo corregir un error si falla la red.',
        speaker: 'Andrés (Inventarios)',
      },
    ],
  },
  {
    id: 'escena-2',
    sceneNumber: 'Escena 2 · Estrategia Comercial',
    title: 'Errores en ventas y desconexión con el cliente',
    narrator:
      'El 75% de los consumidores compra a marcas que sigue en línea, pero la empresa pierde pedidos por falta de registro digital.',
    dialogueSpeaker: 'Laura (Gestora Empresarial)',
    dialogueText:
      'Debemos reducir errores de facturación y entender qué esperan nuestros clientes en el entorno digital.',
    options: [
      {
        id: 'crm-escucha',
        label: 'Software CRM + Escucha social responsable',
        techType: 'Mixta',
        description: 'Registrar ventas, historial de clientes y encuestas con consentimiento de datos.',
        kpiDelta: { organization: 20, timeSaved: 18, satisfaction: 28, risk: 5 },
        feedback: 'Decisión estratégica: el CRM unifica ventas y eleva el alcance conectado con transparencia.',
        dialogueResponse: 'Los clientes reciben respuestas rápidas y nuestras propuestas responden a sus expectativas.',
        speaker: 'Laura (Gestora)',
      },
      {
        id: 'compra-bases-datos',
        label: 'Comprar bases de datos externas sin permiso',
        techType: 'Riesgo',
        description: 'Enviar mensajes masivos sin autorización de privacidad.',
        kpiDelta: { organization: 4, timeSaved: 8, satisfaction: -18, risk: 35 },
        feedback: 'Brecha ética y legal: viola la privacidad del usuario y daña la reputación de marca.',
        dialogueResponse: 'Varios clientes reportaron los mensajes como spam y perdemos confianza.',
        speaker: 'Don Carlos (Gerente)',
      },
      {
        id: 'caja-basica',
        label: 'Solo terminal de cobro sin historial de cliente',
        techType: 'Dura',
        description: 'Registrar únicamente el pago final sin analizar preferencias.',
        kpiDelta: { organization: 12, timeSaved: 10, satisfaction: 8, risk: 2 },
        feedback: 'Mejora parcial: ordena los cobros, pero desaprovecha la investigación de mercado.',
        dialogueResponse: 'Ya no fallan las cuentas, aunque seguimos sin saber qué buscan los clientes.',
        speaker: 'Laura (Gestora)',
      },
    ],
  },
  {
    id: 'escena-3',
    sceneNumber: 'Escena 3 · Talento Humano con Camila',
    title: 'Comunicación lenta y clima organizacional',
    narrator:
      'Los equipos no reciben avisos a tiempo y falta seguimiento de capacitaciones, asistencia y bienestar laboral.',
    dialogueSpeaker: 'Camila (Talento Humano)',
    dialogueText:
      '¿Cómo organizamos las capacitaciones y encuestas de bienestar sin saturar al equipo fuera de su horario?',
    options: [
      {
        id: 'canal-asincrono',
        label: 'Portal interno de Talento Humano y flujos ágiles',
        techType: 'Blanda',
        description: 'Centralizar capacitaciones, asistencia y encuestas breves respetando horarios.',
        kpiDelta: { organization: 18, timeSaved: 20, satisfaction: 22, risk: 3 },
        feedback: 'Gran equilibrio humano-digital: mejora la comunicación interna sin fatiga digital.',
        dialogueResponse: '¡Ahora organizamos capacitaciones y encuestas de bienestar en minutos!',
        speaker: 'Camila (Talento Humano)',
      },
      {
        id: 'chat-24-7',
        label: 'Grupos de mensajería con alertas 24/7',
        techType: 'Riesgo',
        description: 'Exigir respuesta inmediata a cualquier hora mediante notificaciones constantes.',
        kpiDelta: { organization: 6, timeSaved: 4, satisfaction: -10, risk: 28 },
        feedback: 'Riesgo psicosocial: genera estrés laboral, FOMO y dependencia de la economía de la atención.',
        dialogueResponse: 'La gente responde rápido, pero reporta agotamiento por mensajes nocturnos.',
        speaker: 'Camila (Talento Humano)',
      },
      {
        id: 'cartelera-fisica',
        label: 'Cartelera física en la entrada y correos semanales',
        techType: 'Blanda',
        description: 'Publicar avisos impresos una vez por semana.',
        kpiDelta: { organization: 6, timeSaved: 2, satisfaction: 4, risk: 2 },
        feedback: 'Alcance limitado: ordena un poco los avisos, pero mantiene demoras operativas.',
        dialogueResponse: 'Quienes trabajan en campo no alcanzan a ver los avisos a tiempo.',
        speaker: 'Camila (Talento Humano)',
      },
    ],
  },
  {
    id: 'escena-4',
    sceneNumber: 'Escena 4 · Analítica y Sostenibilidad',
    title: 'Decisiones con evidencia y eficiencia energética',
    narrator:
      'Don Carlos revisa los tableros finales. Es momento de consolidar la analítica de datos y el compromiso ambiental.',
    dialogueSpeaker: 'Don Carlos (Gerente)',
    dialogueText:
      'Con la operación ordenada, ¿cómo aseguramos decisiones verificables y competitividad sostenible a largo plazo?',
    options: [
      {
        id: 'bi-eco',
        label: 'Tablero de Analítica + Energía limpia en oficina',
        techType: 'Mixta',
        description: 'Cruzar KPIs reales para decidir con evidencia y reducir consumo eléctrico.',
        kpiDelta: { organization: 16, timeSaved: 20, satisfaction: 18, risk: 3 },
        feedback: 'Liderazgo integral: sustituye la intuición por evidencia verificable y sostenibilidad.',
        dialogueResponse: '¡Excelente trabajo! Tomamos decisiones con datos actualizados y menor impacto ambiental.',
        speaker: 'Don Carlos (Gerente)',
      },
      {
        id: 'solo-intuicion',
        label: 'Seguir decidiendo por intuición del gerente',
        techType: 'Blanda',
        description: 'Ignorar las métricas recopiladas y decidir según corazonadas.',
        kpiDelta: { organization: -6, timeSaved: -4, satisfaction: 0, risk: 14 },
        feedback: 'Retroceso metodológico: desperdicia la investigación cuantitativa acumulada.',
        dialogueResponse: 'Tenemos los datos guardados, pero volvemos a cometer errores de previsión.',
        speaker: 'Laura (Gestora)',
      },
      {
        id: 'desechar-equipos',
        label: 'Renovar hardware cada 6 meses sin reciclaje',
        techType: 'Riesgo',
        description: 'Acumular basura electrónica para aparentar modernidad.',
        kpiDelta: { organization: 6, timeSaved: 6, satisfaction: -6, risk: 26 },
        feedback: 'Impacto ambiental negativo: dispara la contaminación electrónica y los costos operativos.',
        dialogueResponse: 'Los costos subieron y generamos residuos electrónicos innecesarios.',
        speaker: 'Don Carlos (Gerente)',
      },
    ],
  },
];
