// All translatable strings for the portfolio site.
// Proper nouns (names, project names, locations, URLs) are NOT translated.

export const translations = {
  // Header
  nav: {
    experience: { en: "EXPERIENCE", es: "EXPERIENCIA" },
    projects: { en: "PROJECTS", es: "PROYECTOS" },
    aboutMe: { en: "ABOUT ME", es: "SOBRE M\u00CD" },
  },

  // About Section
  about: {
    sectionLabel: { en: "ABOUT", es: "SOBRE M\u00CD" },
    heading: {
      prefix: { en: "building ", es: "creando " },
      accentOne: { en: "fintech", es: "productos fintech" },
      middle: { en: " products ", es: " " },
      accentTwo: { en: "people", es: "que la gente" },
      suffix: { en: " actually ", es: " realmente " },
      accentThree: { en: "use", es: "usa" },
    },
  bio1: {
    en: "Originally from Galicia and now based in Barcelona, I spent my first years in the trenches of early-stage startups as a founder. I am finishing an MBA at",
    es: "Originario de Galicia y actualmente en Barcelona, pasé mis primeros años en las trincheras de startups en fase inicial, como fundador. Estoy terminando un MBA en",
  },
  bio1End: {
    en: "to add market view and structure to the skills I built by instinct. Today I bring both to fintech, and I build with AI agents every day.",
    es: "para sumar visión de mercado y estructura a lo que aprendí por instinto. Hoy llevo las dos cosas al fintech, y construyo con agentes de IA todos los días.",
  },
  bio2: {
    en: "I founded four companies before this. I led a team of 17 people across 8 countries, and two of my products lost their market to bridge hacks that we did not cause. What drives me has not changed: keep things moving forward.",
      es: "Antes de esto fundé cuatro empresas. Lideré un equipo de 17 personas en 8 países, y dos de mis productos perdieron su mercado por hackeos de bridges que no causamos nosotros. Lo que me mueve no ha cambiado: que las cosas sigan avanzando.",
    },
    bio3: {
      en: "I work best between engineering and the end user. I talk to the people who use the product, ship a first version fast, and check what they really do with it. My goal is to turn a raw idea into something people keep using.",
      es: "Donde mejor trabajo es entre la ingeniería y el usuario final. Hablo con la gente que usa el producto, lanzo rápido una primera versión y miro qué hacen de verdad con ella. Mi objetivo es convertir una idea en bruto en algo que la gente siga usando.",
    },
    stats: {
      onChainVolume: { en: "ON-CHAIN VOLUME", es: "VOLUMEN ON-CHAIN" },
      capitalSecured: { en: "CAPITAL SECURED", es: "CAPITAL ASEGURADO" },
      revenueGenerated: { en: "REVENUE GENERATED", es: "INGRESOS GENERADOS" },
    },
    howIWork: { en: "HOW I WORK", es: "C\u00D3MO TRABAJO" },
    approach: [
      {
        title: { en: "Identify the Pain Point", es: "Identificar el Problema" },
        description: {
          en: "I analyze market gaps and user behavior to find exactly where competitors miss the hook. Instead of guessing, I pinpoint the precise pain point, then design mechanics that solve it directly. This turns early adopters into an organic growth engine.",
          es: "Analizo brechas de mercado y comportamiento del usuario para encontrar exactamente d\u00F3nde los competidores fallan. En lugar de adivinar, identifico el punto de dolor preciso y dise\u00F1o mec\u00E1nicas que lo resuelven directamente. Esto convierte a los early adopters en un motor de crecimiento org\u00E1nico.",
        },
      },
      {
        title: { en: "Validate the Loop", es: "Validar el Ciclo" },
        description: {
          en: "I prove utility first. Before writing complex code, I ship a functional core loop to solve that pain point immediately. I test the thesis with real users, ensuring the value actually exists before investing in heavy architecture.",
          es: "Primero demuestro la utilidad. Antes de escribir c\u00F3digo complejo, lanzo un ciclo funcional para resolver ese problema de inmediato. Pruebo la tesis con usuarios reales, asegurando que el valor existe antes de invertir en arquitectura pesada.",
        },
      },
      {
        title: { en: "Architect the Foundation", es: "Arquitectar la Base" },
        description: {
          en: "Once the signal is proven, I go deep. I refactor the prototype into a robust system where the frontend feels effortless and the backend is built to scale. I prioritize modularity, allowing real user data to reshape the product organically.",
          es: "Una vez probada la se\u00F1al, profundizo. Refactorizo el prototipo en un sistema robusto donde el frontend se siente fluido y el backend est\u00E1 construido para escalar. Priorizo la modularidad, permitiendo que los datos reales de los usuarios transformen el producto org\u00E1nicamente.",
        },
      },
      {
        title: { en: "Optimize the Performance", es: "Optimizar el Rendimiento" },
        description: {
          en: "I look beyond what users say to analyze what their behavior actually reveals. Using data-driven systems, I identify hidden friction and uncover new opportunities for growth. Then I iterate on the product loops, so that people keep coming back.",
          es: "Voy m\u00E1s all\u00E1 de lo que dicen los usuarios para analizar lo que su comportamiento realmente revela. Usando sistemas basados en datos, identifico fricciones ocultas y descubro nuevas oportunidades de crecimiento. Despu\u00E9s itero en los ciclos del producto, para que la gente vuelva.",
        },
      },
    ],
    nowPlaying: { en: "NOW PLAYING", es: "REPRODUCIENDO" },
    soundQuote: {
      en: "Sound is another form of architecture\u2014it\u2019s about structure, space, and a flow that is always evolving.",
      es: "El sonido es otra forma de arquitectura\u2014se trata de estructura, espacio y un flujo que siempre est\u00E1 evolucionando.",
    },
    contact: { en: "CONTACT", es: "CONTACTO" },
    letsChat: {
      en: "Let\u2019s talk about what\u2019s next.",
      es: "Hablemos de lo que viene.",
    },
    connect: { en: "Connect", es: "Conectar" },
  },

  // Photo captions
  photoCaptions: {
    "SCHOOL SHOOTING": { en: "SCHOOL SHOOTING", es: "FOTO ESCOLAR" },
    "SPRING AT BARCELONA": { en: "SPRING AT BARCELONA", es: "PRIMAVERA EN BARCELONA" },
    "CIES ISLANDS": { en: "CIES ISLANDS", es: "ISLAS C\u00CDES" },
    "RANDOM SELFIE": { en: "RANDOM SELFIE", es: "SELFIE RANDOM" },
    "LIFETIME FRIEND": { en: "LIFETIME FRIEND", es: "AMIGO DE TODA LA VIDA" },
  },

  // Project Feed
  projectFeed: {
    fullCaseStudy: { en: "Full Case Study", es: "Caso Completo" },
    noCaseStudy: { en: "No Full Case Study Yet", es: "Sin Caso Completo Todavía" },
    openLink: { en: "Open", es: "Abrir" },
    year: { en: "YEAR", es: "A\u00D1O" },
    product: { en: "PRODUCT", es: "PRODUCTO" },
  },

  // Project blurbs (ES translations)
  projectBlurbs: {
    kintai: { en: "work in progress!", es: "work in progress!" },
    distronow: {
      en: "I built the funding case for a Spanish music distributor from scratch and got a formal offer from its Australian partner.",
      es: "Preparé desde cero el caso de financiación de una distribuidora musical española y conseguí una oferta formal de su partner australiano.",
    },
    northgoing: {
      en: "AI job engine that finds tech roles in Europe, scores them against a candidate's profile, and prepares each application. It helped me land my current job.",
      es: "Motor de empleo con IA que encuentra puestos tech en Europa, los puntúa según el perfil del candidato y prepara cada candidatura. Me ayudó a conseguir mi trabajo actual.",
    },
    "esade-electives": {
      en: "Marketplace for MBA students to trade courses. 50 of 160 classmates signed up in 72 hours.",
      es: "Marketplace para que los estudiantes del MBA intercambien asignaturas. 50 de 160 compañeros se registraron en 72 horas.",
    },
    "slop-or-real": {
      en: "I gave a team of AI agents one month to find an edge in DeFi. They checked 13.4 million positions, and I funded nothing. I turned the results into a free, open-source tool that tells AI agents how similar money ideas did when tested.",
      es: "Le di a un equipo de agentes de IA un mes para encontrar una ventaja en DeFi. Revisaron 13,4 millones de posiciones y no invert\u00ed nada. Convert\u00ed los resultados en una herramienta gratuita y de c\u00f3digo abierto que dice a los agentes de IA c\u00f3mo les fue a ideas parecidas cuando se probaron.",
    },
    gliquid: {
      en: "In a highly technical market, we bet on speed and simplicity. GLIQUID automated the most frustrating parts of trading in one clear interface and returned around 90% of its fees to users. It grew organically to 5,000 users and $375M in trading volume in six months.",
      es: "En un mercado muy t\u00E9cnico, apostamos por la velocidad y la sencillez. GLIQUID automatiz\u00F3 las partes m\u00E1s frustrantes del trading en una interfaz clara y devolvi\u00F3 alrededor del 90% de sus comisiones a los usuarios. Creci\u00F3 de forma org\u00E1nica hasta 5.000 usuarios y $375M en volumen de trading en seis meses.",
    },
    "tierra-labs": {
      en: "We stopped a social investing app with a 1,200-user waitlist because the unit economics did not work. We pivoted to an AI support agent (RAG) for blockchain projects, and Berachain gave us a $150,000 token grant.",
      es: "Paramos una app de inversión social con 1.200 usuarios en lista de espera porque los números no salían. Pivotamos a un agente de soporte con IA (RAG) para proyectos blockchain, y Berachain nos dio un grant de $150,000 en tokens.",
    },
    "baile-das-piranhas": {
      en: "Produced for artists in Spain's urban scene, such as Kaydy Cain, MDA, and West Dubai. Made 'Baile Das Piranhas', a 9-track album with Brabo Dinovo and 12 guest artists, released by the label Honey Money. Reached around 200,000 streams across my full catalog, played club sets, and was a guest at a producer workshop in Madrid.",
      es: "Produje para artistas de la escena urbana española como Kaydy Cain, MDA y West Dubai. Hice 'Baile Das Piranhas', un álbum de 9 canciones con Brabo Dinovo y 12 artistas invitados, que salió con el sello Honey Money. Llegué a unas 200.000 escuchas en todo mi catálogo, pinché en clubs y fui invitado a un workshop de productores en Madrid.",
    },
    "equilibre-finance": {
      en: "After a hack ended our previous project, we built an exchange to fix mercenary capital, the money that leaves as soon as the rewards stop. We signed 15 partners one by one before launch, and became the #1 exchange on KAVA with nearly $50M in deposits within two weeks.",
      es: "Después de que un hackeo acabara con nuestro proyecto anterior, construimos un exchange para resolver el capital mercenario, el dinero que se va en cuanto se acaban los incentivos. Firmamos 15 partners uno a uno antes del lanzamiento y fuimos el exchange número 1 de KAVA, con casi $50M en depósitos en dos semanas.",
    },
    "hermes-defi": {
      en: "I started it alone during the COVID lockdowns. A $55,000 pre-sale sold out in under 12 hours. We then raised $550,000 from investors including M6 and the Harmony Foundation, and grew to 17 people across 8 countries.",
      es: "Lo empecé solo durante los confinamientos por COVID. Una preventa de $55,000 se agotó en menos de 12 horas. Después levantamos $550,000 de inversores como M6 y la Harmony Foundation, y crecimos hasta 17 personas en 8 países.",
    },
  },

  // Project stat labels
  projectStatLabels: {
    "Classmates in 72 Hours": { en: "Classmates in 72 Hours", es: "Compañeros en 72 Horas" },
    "Listings Posted": { en: "Listings Posted", es: "Anuncios Publicados" },
    "Positions Checked": { en: "Positions Checked", es: "Posiciones Revisadas" },
    "Days of Research": { en: "Days of Research", es: "D\u00edas de Investigaci\u00f3n" },
    "Strategies Funded": { en: "Strategies Funded", es: "Estrategias Financiadas" },
    "Trading Volume": { en: "Trading Volume", es: "Volumen de Trading" },
    "Fees Generated": { en: "Fees Generated", es: "Comisiones Generadas" },
    "Unique Wallets": { en: "Unique Wallets", es: "Wallets \u00DAnicas" },
    "Token Grant (Berachain)": { en: "Token Grant (Berachain)", es: "Grant en Tokens (Berachain)" },
    "Community Members": { en: "Community Members", es: "Miembros de la Comunidad" },
    "Collectible Sales": { en: "Collectible Sales", es: "Ventas de Coleccionables" },
    "Streams (Full Catalog)": { en: "Streams (Full Catalog)", es: "Reproducciones (Todo el Cat\u00E1logo)" },
    "Guest Artists (Album)": { en: "Guest Artists (Album)", es: "Artistas Invitados (Álbum)" },
    "Live Shows": { en: "Live Shows", es: "Shows en Vivo" },
    "Peak TVL": { en: "Peak TVL", es: "TVL M\u00E1ximo" },
    "Protocol Revenue": { en: "Protocol Revenue", es: "Ingresos del Protocolo" },
    "KAVA Grant": { en: "KAVA Grant", es: "Grant de KAVA" },
    "Private Round": { en: "Private Round", es: "Ronda Privada" },
    "Person Global Team": { en: "Person Global Team", es: "Equipo Global" },
    "Project Revenue": { en: "Project Revenue", es: "Ingresos del Proyecto" },
  },

  // Product types
  productTypes: {
    "Music Distribution": { en: "Music Distribution", es: "Distribución Musical" },
    "AI Job Engine": { en: "AI Job Engine", es: "Motor de Empleo con IA" },
    "Student Marketplace": { en: "Student Marketplace", es: "Marketplace para Estudiantes" },
    "Open-Source AI Tool": { en: "Open-Source AI Tool", es: "Herramienta de IA Open Source" },
    "Decentralized Exchange": { en: "Decentralized Exchange", es: "Exchange Descentralizado" },
    "Social DeFi App": { en: "Social DeFi App", es: "App Social DeFi" },
    "Music Production": { en: "Music Production", es: "Producción Musical" },
    "DeFi Suite": { en: "DeFi Suite", es: "Suite DeFi" },
  },

  // Project descriptions
  projectDescriptions: {
    gliquid: {
      en: "GLIQUID is a next-generation decentralized exchange built for seamless token swaps and liquidity provision. The platform combines cutting-edge AMM technology with an intuitive user interface, enabling users to trade with minimal slippage and maximum efficiency across multiple blockchain networks.",
      es: "GLIQUID es un exchange descentralizado de nueva generaci\u00F3n construido para intercambios de tokens y provisi\u00F3n de liquidez sin fricci\u00F3n. La plataforma combina tecnolog\u00EDa AMM de vanguardia con una interfaz de usuario intuitiva, permitiendo a los usuarios operar con m\u00EDnimo deslizamiento y m\u00E1xima eficiencia en m\u00FAltiples redes blockchain.",
    },
    "tierra-labs": {
      en: "Tierra Labs revolutionizes decentralized finance by combining social features with DeFi primitives. Users can follow top traders, share strategies, and participate in community-driven investment DAOs, all while maintaining full custody of their assets through smart contract integration.",
      es: "Tierra Labs revoluciona las finanzas descentralizadas combinando funciones sociales con primitivas DeFi. Los usuarios pueden seguir a los mejores traders, compartir estrategias y participar en DAOs de inversi\u00F3n comunitarias, manteniendo la custodia total de sus activos a trav\u00E9s de la integraci\u00F3n con smart contracts.",
    },
    "baile-das-piranhas": {
      en: "A vibrant fusion of Brazilian funk and global sounds, Baile Das Piranhas captures the energy and spirit of street parties with infectious rhythms and bold production. Featuring collaborations with artists across multiple continents, this album pushes the boundaries of contemporary Latin music.",
      es: "Una vibrante fusi\u00F3n de funk brasile\u00F1o y sonidos globales, Baile Das Piranhas captura la energ\u00EDa y el esp\u00EDritu de las fiestas callejeras con ritmos contagiosos y una producci\u00F3n audaz. Con colaboraciones de artistas de m\u00FAltiples continentes, este \u00E1lbum empuja los l\u00EDmites de la m\u00FAsica latina contempor\u00E1nea.",
    },
    "equilibre-finance": {
      en: "Equilibre Finance is a ve(3,3) decentralized exchange designed to provide deep liquidity and sustainable yields. The protocol incentivizes long-term liquidity provision through its innovative tokenomics model, creating a balanced ecosystem for traders and liquidity providers alike.",
      es: "Equilibre Finance es un exchange descentralizado ve(3,3) dise\u00F1ado para proporcionar liquidez profunda y rendimientos sostenibles. El protocolo incentiva la provisi\u00F3n de liquidez a largo plazo a trav\u00E9s de su modelo innovador de tokenomics, creando un ecosistema equilibrado para traders y proveedores de liquidez.",
    },
    "hermes-defi": {
      en: "Hermes Defi offers a comprehensive suite of decentralized financial tools including swapping, staking, and yield farming. Built on Harmony blockchain, Hermes provides users with fast, low-cost transactions while maintaining the security and transparency of decentralized infrastructure.",
      es: "Hermes Defi ofrece un conjunto completo de herramientas financieras descentralizadas que incluyen intercambio, staking y yield farming. Construido sobre la blockchain Harmony, Hermes proporciona a los usuarios transacciones r\u00E1pidas y de bajo costo manteniendo la seguridad y transparencia de la infraestructura descentralizada.",
    },
  },

  // Case study page
  caseStudyPage: {
    back: { en: "BACK", es: "VOLVER" },
    projectNotFound: { en: "Project not found", es: "Proyecto no encontrado" },
    backToHome: { en: "Back to home", es: "Volver al inicio" },
    dataSource: { en: "Data Source:", es: "Fuente de Datos:" },
  },

  // Case study section content translations
  caseStudySections: {
    "slop-or-real": {
      sections: [
        { type: "heading", en: "01 The Question", es: "01 La Pregunta" },
        { type: "text", en: "X is full of posts about AI agents that turn $100 into thousands in one night. I spent years building exchanges, so I wanted to know if an agent could find a real edge in DeFi. I gave a team of AI agents one month and \u20ac786, and I set the rules.", es: "X est\u00e1 lleno de posts sobre agentes de IA que convierten 100 $ en miles en una noche. Pas\u00e9 a\u00f1os creando exchanges, as\u00ed que quer\u00eda saber si un agente pod\u00eda encontrar una ventaja real en DeFi. Le di a un equipo de agentes de IA un mes y 786 \u20ac, y puse las reglas." },
        { type: "heading", en: "02 One Builds, Another Attacks", es: "02 Uno Construye, Otro Ataca" },
        { type: "text", en: "I set the goal, chose what to follow, and made the final calls. The agents did most of the research and the code. One group built each idea, and a separate agent had one job: to attack the result. For the numbers that mattered most, I asked several models the same question without showing them the other answers.", es: "Yo puse el objetivo, eleg\u00ed qu\u00e9 seguir y tom\u00e9 las decisiones finales. Los agentes hicieron la mayor parte de la investigaci\u00f3n y del c\u00f3digo. Un grupo constru\u00eda cada idea y otro agente ten\u00eda un solo trabajo: atacar el resultado. Para los n\u00fameros m\u00e1s importantes, hice la misma pregunta a varios modelos sin ense\u00f1arles las otras respuestas." },
        { type: "text", en: "Each main test had a pass rule, written before we saw the data. We logged 146 decisions and 66 corrections in 32 days.", es: "Cada prueba principal ten\u00eda una regla para aprobar, escrita antes de ver los datos. Registramos 146 decisiones y 66 correcciones en 32 d\u00edas." },
        { type: "heading", en: "03 The Answer Was No", es: "03 La Respuesta Fue No" },
        { type: "text", en: "The agents checked 13.4 million liquidity positions on Solana. The best lead looked real until the attacking agent found a fault in the data. The last idea made $159 in 48 hours on paper. With all costs and capital counted, a later test made $6 in two days on $10,000.", es: "Los agentes revisaron 13,4 millones de posiciones de liquidez en Solana. La mejor pista parec\u00eda real hasta que el agente que atacaba encontr\u00f3 un fallo en los datos. La \u00faltima idea gan\u00f3 159 $ en 48 horas sobre el papel. Con todos los costes y el capital contados, una prueba posterior gan\u00f3 6 $ en dos d\u00edas con 10.000 $." },
        { type: "text", en: "I funded nothing. That was the most useful result of the month, and I [published the full story](https://github.com/lifeinprogrezz/slop-or-real/blob/main/docs/story.md).", es: "No invert\u00ed nada. Fue el resultado m\u00e1s \u00fatil del mes, y [publiqu\u00e9 la historia completa](https://github.com/lifeinprogrezz/slop-or-real/blob/main/docs/story.md)." },
        { type: "heading", en: "04 From Research to Product", es: "04 De la Investigaci\u00f3n al Producto" },
        { type: "text", en: "A research file helps nobody if nobody reads it, so I turned it into a tool. [Slop or real?](https://slop-or-real.vercel.app) is a free, open-source MCP server. You tell your AI agent a money idea, and it answers with what happened when something like it was tested. It needs no login and no wallet.", es: "Un archivo de investigaci\u00f3n no ayuda a nadie si nadie lo lee, as\u00ed que lo convert\u00ed en una herramienta. [Slop or real?](https://slop-or-real.vercel.app) es un servidor MCP gratuito y de c\u00f3digo abierto. Le cuentas a tu agente de IA una idea para ganar dinero y te responde con lo que pas\u00f3 cuando se prob\u00f3 algo parecido. No pide registro ni wallet." },
        { type: "text", en: "I tested it the same way. On 37 real questions about ideas, blind AI graders preferred the answers with the tool by 41 votes to 14. It still failed my own rule, because two of those answers had a false statement and Claude alone had none. [Both results are public](https://github.com/lifeinprogrezz/slop-or-real/blob/main/docs/idea-exam.md).", es: "La prob\u00e9 igual. En 37 preguntas reales sobre ideas, unos jueces de IA que no sab\u00edan cu\u00e1l era cu\u00e1l prefirieron las respuestas con la herramienta por 41 votos a 14. Aun as\u00ed no pas\u00f3 mi propia regla, porque dos de esas respuestas ten\u00edan un dato falso y Claude solo no tuvo ninguno. [Los dos resultados son p\u00fablicos](https://github.com/lifeinprogrezz/slop-or-real/blob/main/docs/idea-exam.md)." },
      ],
    },
    gliquid: {
      sections: [
        // 01 The Mobilization
        { type: "heading", en: "01 The Mobilization", es: "01 La Movilizaci\u00F3n" },
        { type: "text", en: "By mid-2025, the crypto market had matured. The middle class of DeFi, the true power users, had migrated to HyperEVM, attracted by an ecosystem with fast-growing revenue and user incentives. Yet, the infrastructure was thin. Only two decentralized exchanges existed to serve this growing sector. I realized I held a strategic asset sitting idle: a V4 DEX license purchased from Algebra in 2023.", es: "A mediados de 2025, el mercado crypto hab\u00EDa madurado. La clase media de DeFi, los verdaderos power users, hab\u00EDan migrado a HyperEVM, atraídos por un ecosistema con ingresos en rápido crecimiento e incentivos para usuarios. Sin embargo, la infraestructura era escasa. Solo exist\u00EDan dos exchanges descentralizados para servir a este sector en crecimiento. Me di cuenta de que ten\u00EDa un activo estrat\u00E9gico parado: una licencia de DEX V4 comprada a Algebra en 2023." },
        { type: "text", en: "I didn\u2019t write a whitepaper. I mobilized my CTO, lead dev, and the Algebra team to deploy in days. We adopted a strategy of direct community engagement: building in public and shipping one feature every single day based on specific user requests. This created a dynamic, ever-evolving experience that kept users hooked. Key Opinion Leaders (KOLs) began to take notice, validating that we were early and we were right. Within 72 hours, we attracted $500,000 in TVL.", es: "No escrib\u00ED un whitepaper. Movilic\u00E9 a mi CTO, lead dev y al equipo de Algebra para desplegar en d\u00EDas. Adoptamos una estrategia de engagement directo con la comunidad: construyendo en p\u00FAblico y lanzando una funci\u00F3n cada d\u00EDa basada en peticiones espec\u00EDficas de usuarios. Esto cre\u00F3 una experiencia din\u00E1mica y en constante evoluci\u00F3n que manten\u00EDa enganchados a los usuarios. Los Key Opinion Leaders (KOLs) empezaron a fijarse, validando que \u00E9ramos early y ten\u00EDamos raz\u00F3n. En 72 horas, atrajimos $500,000 en TVL." },
        // 02 Designing Revenue
        { type: "heading", en: "02 Designing Revenue", es: "02 Dise\u00F1ando Ingresos" },
        { type: "text", en: "As we scaled to $1M in daily volume, we had to decide how to charge without losing trust. We kept the fee inside the swap rate, the standard way for this type of exchange, and returned around 90% of it to users. Traffic was too low for a reliable A/B test, so we used PostHog to see which screens people used and where they left, and we watched session replays.", es: "Al escalar a $1M en volumen diario, tuvimos que decidir c\u00F3mo cobrar sin perder la confianza. Dejamos la comisi\u00F3n dentro del precio del intercambio, lo habitual en este tipo de exchange, y devolvimos alrededor del 90% a los usuarios. El tr\u00E1fico era demasiado bajo para un test A/B fiable, as\u00ED que usamos PostHog para ver qu\u00E9 pantallas se usaban y d\u00F3nde se iba la gente, y vimos grabaciones de sesiones." },
        { type: "text", en: "In six months, the platform generated about $600,000 in fees and $60,000 in revenue for the project. We also solved the cold start: we won large liquidity providers first, with one-to-one interviews and a daily update to the top 20. Each dollar deposited drove more than $200 in trading volume.", es: "En seis meses, la plataforma gener\u00F3 unos $600,000 en comisiones y $60,000 en ingresos para el proyecto. Tambi\u00E9n resolvimos el arranque en fr\u00EDo: primero conseguimos grandes proveedores de liquidez, con entrevistas uno a uno y una actualizaci\u00F3n diaria a los 20 mayores. Cada d\u00F3lar depositado movi\u00F3 m\u00E1s de $200 en volumen de trading." },
        // 03 Masking Complexity
        { type: "heading", en: "03 Masking Complexity", es: "03 Enmascarando la Complejidad" },
        { type: "text", en: "By day 50, the platform was managing $7M in daily volume and had onboarded 5,000+ unique wallets.", es: "Para el d\u00EDa 50, la plataforma gestionaba $7M en volumen diario y hab\u00EDa incorporado m\u00E1s de 5,000 wallets \u00FAnicas." },
        { type: "text", en: "The core technical challenge was Concentrated Liquidity. Users needed to add liquidity within specific price ranges, a complex process that typically introduces significant friction. While our backend, provided by Algebra, was rigid to ensure maximum security and robustness, our frontend needed to be the opposite.", es: "El desaf\u00EDo t\u00E9cnico central era la Liquidez Concentrada. Los usuarios necesitaban a\u00F1adir liquidez dentro de rangos de precio espec\u00EDficos, un proceso complejo que t\u00EDpicamente introduce una fricci\u00F3n significativa. Mientras nuestro backend, proporcionado por Algebra, era r\u00EDgido para asegurar m\u00E1xima seguridad y robustez, nuestro frontend necesitaba ser lo contrario." },
        { type: "text", en: "We architected a UX that eliminated these frictions, giving users the feeling of interacting with a completely fluid and customizable product. We didn\u2019t just build a DEX; we built a layer that translated raw protocol constraints into a seamless trader and liquidity provider experience.", es: "Arquitectamos una UX que eliminaba estas fricciones, dando a los usuarios la sensaci\u00F3n de interactuar con un producto completamente fluido y personalizable. No solo construimos un DEX; construimos una capa que traduc\u00EDa las restricciones del protocolo en una experiencia fluida para traders y proveedores de liquidez." },
      ],
    },
    "tierra-labs": {
      sections: [
        { type: "heading", en: "01 The Lean Pivot", es: "01 El Pivote Lean" },
        { type: "text", en: "Leaving ETH CC Brussels in the summer of 2024, we wanted a new challenge. After three years of building DEXs, we were burnt out on pure finance. Seeing the traction of Berachain's testnet, we pivoted and initially bet on the emerging Social Finance trend.", es: "Saliendo de ETH CC Bruselas en el verano de 2024, queríamos un nuevo reto. Despu\u00E9s de tres a\u00F1os construyendo DEXs, est\u00E1bamos agotados de las finanzas puras. Al ver la tracción de la testnet de Berachain, pivotamos y apostamos inicialmente por la tendencia emergente de Social Finance." },
        { type: "text", en: "We launched a mobile app abstracting Web3 for social investing, and built a waitlist of 1,200 users through influencers and gamification. But the data didn\u2019t lie. Despite the hype, the LTV/CAC ratio was upside down. Development cost too much, and the unit economics did not work.", es: "Lanzamos una app m\u00F3vil abstrayendo Web3 para inversi\u00F3n social, y creamos una lista de espera de 1.200 usuarios a través de influencers y gamificación. Pero los datos no ment\u00EDan. A pesar del hype, el ratio LTV/CAC estaba invertido. El desarrollo costaba demasiado y los números por usuario no salían." },
        { type: "text", en: "Instead of burning cash, we applied Lean Startup principles. We killed the feature but preserved the asset: The Community. We leveraged our visual culture to launch a Fund Tokenization testnet product, a trending, rapidly deployable model. To finance the next phase, we sold a collectible NFT collection to our power users, generating $50,000 in seed capital to expand the team.", es: "En lugar de quemar capital, aplicamos principios de Lean Startup. Eliminamos la funci\u00F3n pero preservamos el activo: La Comunidad. Aprovechamos nuestra cultura visual para lanzar un producto de Tokenizaci\u00F3n de Fondos en testnet, un modelo trending y r\u00E1pidamente desplegable. Para financiar la siguiente fase, vendimos una colecci\u00F3n de NFTs coleccionables a nuestros power users, generando $50,000 en capital semilla para expandir el equipo." },
        { type: "heading", en: "02 The RAG Architecture", es: "02 La Arquitectura RAG" },
        { type: "text", en: "With the team expanded and the runway secured, we identified a critical gap while we continued to polish our new product. The AI Gold Rush was in full swing, yet niche blockchain projects suffered from poor customer support. Generic LLMs hallucinated when queried about specific protocol documentation.", es: "Con el equipo expandido y la financiaci\u00F3n asegurada, identificamos una brecha cr\u00EDtica mientras continu\u00E1bamos puliendo nuestro nuevo producto. La Fiebre del Oro de la IA estaba en pleno apogeo, pero los proyectos blockchain de nicho sufr\u00EDan de un soporte al cliente deficiente. Los LLMs gen\u00E9ricos alucinaban al ser consultados sobre documentaci\u00F3n espec\u00EDfica de protocolos." },
        { type: "text", en: "We engineered a Retrieval-Augmented Generation (RAG) system designed specifically for technical documentation, creating a pipeline where the system scraped and structured complex protocol docs into reliable truth sources. We then packaged this infrastructure as a White-Glove SDK, allowing projects to plug our AI agent into their documentation effortlessly with full brand customization.", es: "Dise\u00F1amos un sistema de Generaci\u00F3n Aumentada por Recuperaci\u00F3n (RAG) espec\u00EDficamente para documentaci\u00F3n t\u00E9cnica, creando un pipeline donde el sistema extra\u00EDa y estructuraba documentos complejos de protocolos en fuentes de verdad fiables. Luego empaquetamos esta infraestructura como un SDK White-Glove, permitiendo a los proyectos integrar nuestro agente de IA en su documentaci\u00F3n sin esfuerzo con personalizaci\u00F3n total de marca." },
        { type: "heading", en: "03 The Ecosystem Fit", es: "03 El Encaje en el Ecosistema" },
        { type: "text", en: "The shift from B2C Social to B2B Infrastructure changed everything. We moved from chasing low-value users to solving high-value pain points for protocols.", es: "El cambio de B2C Social a Infraestructura B2B lo cambi\u00F3 todo. Pasamos de perseguir usuarios de bajo valor a resolver problemas de alto valor para protocolos." },
        { type: "text", en: "We were featured on the [Dabit3 AI podcast on X](https://x.com/dabit3/status/1878622136203653332?s=20). [Berachain awarded us a $150,000 token grant](https://blog.berachain.com/blog/request-for-broposal-update-applications) in a program open to 200+ testnet teams. On X, we reached 780,000+ impressions and 14,000 followers, and built a community of 2,000 members. We also took the fund tokenization product to a Mainnet launch.", es: "Nos presentaron en el [podcast de IA de Dabit3 en X](https://x.com/dabit3/status/1878622136203653332?s=20). [Berachain nos otorg\u00F3 un grant de $150,000 en tokens](https://blog.berachain.com/blog/request-for-broposal-update-applications) en un programa abierto a m\u00E1s de 200 equipos de su testnet. En X alcanzamos m\u00E1s de 780.000 impresiones y 14.000 seguidores, y creamos una comunidad de 2.000 miembros. También lanzamos en Mainnet el producto de tokenización de fondos." },
      ],
    },
    "baile-das-piranhas": {
      sections: [
        { type: "heading", en: "01 The Cultural Context", es: "01 El Contexto Cultural" },
        { type: "text", en: "I have produced music as 05shawty since 2022. This is the story of my biggest project, the album \"Baile Das Piranhas\".", es: "Produzco música como 05shawty desde 2022. Esta es la historia de mi proyecto más grande, el álbum \"Baile Das Piranhas\"." },
        { type: "text", en: "After more than three years of producing tracks together under my alias [05shawty](https://open.spotify.com/intl-es/artist/5e7Q6fx3lSMwG1wdwEc65d), moving from Vigo to Madrid and occasionally to Salobre\u00F1a after [Brabo Dinovo](https://open.spotify.com/intl-es/artist/0s0vEPYb6t0sZ1D6CE4Mi0) signed with Vendicion gave us the resources to evolve. We realized we needed to build a cohesive universe with a very specific sonic and visual identity rather than just dropping isolated mixtapes.", es: "Despu\u00E9s de m\u00E1s de tres a\u00F1os produciendo tracks juntos bajo mi alias [05shawty](https://open.spotify.com/intl-es/artist/5e7Q6fx3lSMwG1wdwEc65d), mudarnos de Vigo a Madrid y ocasionalmente a Salobre\u00F1a despu\u00E9s de que [Brabo Dinovo](https://open.spotify.com/intl-es/artist/0s0vEPYb6t0sZ1D6CE4Mi0) firmara con Vendicion nos dio los recursos para evolucionar. Nos dimos cuenta de que necesit\u00E1bamos construir un universo cohesivo con una identidad sonora y visual muy espec\u00EDfica en lugar de simplemente soltar mixtapes aislados." },
        { type: "text", en: "I produced the instrumentals to blend two distinct styles. We took the raw, dark drum patterns of Sacramento/North California rap (influences like Young Slo-Be) and layered them with the sweet, bright, and highly harmonic melodies of the Plugg subgenre (MexikoDro, Pierre Bourne). This created a complex backdrop for Brabo's ironic, innocent brazilian portuguese vocal delivery.", es: "Produje los instrumentales para mezclar dos estilos distintos. Tomamos los patrones de bater\u00EDa crudos y oscuros del rap de Sacramento/Norte de California (influencias como Young Slo-Be) y los superpusimos con las melod\u00EDas dulces, brillantes y altamente arm\u00F3nicas del subg\u00E9nero Plugg (MexikoDro, Pierre Bourne). Esto cre\u00F3 un tel\u00F3n de fondo complejo para la entrega vocal ir\u00F3nica e inocente en portugu\u00E9s brasile\u00F1o de Brabo." },
        { type: "text", en: "We needed a symbol to tie the California aesthetic (palm trees, low-riders) to Brazil. We chose the kite. In Brazilian favelas, children use kites not for play, but to warn local factions that authorities are approaching. It is a symbol of lost innocence. I built and flew these kites for the album artwork, mapping the gritty reality of favela survival onto the American rap aesthetic.", es: "Necesit\u00E1bamos un s\u00EDmbolo para unir la est\u00E9tica californiana (palmeras, low-riders) con Brasil. Elegimos la cometa. En las favelas brasile\u00F1as, los ni\u00F1os usan cometas no para jugar, sino para avisar a las facciones locales de que las autoridades se acercan. Es un s\u00EDmbolo de la inocencia perdida. Constru\u00ED y vol\u00E9 estas cometas para el artwork del \u00E1lbum, mapeando la cruda realidad de la supervivencia en las favelas sobre la est\u00E9tica del rap americano." },
        { type: "heading", en: "02 Session Psychology", es: "02 Psicolog\u00EDa de Sesi\u00F3n" },
        { type: "text", en: "Because our sound was distinct, it attracted attention. Through our stylist and connector, [Wetty Boop](https://www.instagram.com/wettyboop), we secured sessions with top-tier national artists like Kaydy Cain, MDA, and West Dubai, alongside elite producers like Bexnil and Pochi. As an emerging producer in the room with million-stream artists, I had to treat the studio like a high-performance engine.", es: "Porque nuestro sonido era distinto, atrajo atenci\u00F3n. A trav\u00E9s de nuestra estilista y conectora, [Wetty Boop](https://www.instagram.com/wettyboop), conseguimos sesiones con artistas nacionales de primer nivel como Kaydy Cain, MDA y West Dubai, junto a productores de \u00E9lite como Bexnil y Pochi. Como productor emergente en la sala con artistas de millones de reproducciones, tuve que tratar el estudio como un motor de alto rendimiento." },
        { type: "text", en: "Applying the 80/20 rule means understanding that a studio session is a race against time and focus. If the momentum stops, the drop in energy shows up immediately in the vocal performance. Instead of building from scratch, I used curated song samples to set the vibe instantly, programming drums in real-time so the artist could start writing right away.", es: "Aplicar la regla 80/20 significa entender que una sesi\u00F3n de estudio es una carrera contra el tiempo y la concentraci\u00F3n. Si el momentum se detiene, la ca\u00EDda de energ\u00EDa aparece inmediatamente en la interpretaci\u00F3n vocal. En lugar de construir desde cero, usaba samples de canciones seleccionados para establecer el vibe instant\u00E1neamente, programando bater\u00EDas en tiempo real para que el artista pudiera empezar a escribir de inmediato." },
        { type: "text", en: "Maintaining that flow means being part producer, part psychologist. You have to push the artist to finish the verse on the spot, if they leave the studio without a finished song, it usually dies. To protect that energy, I never wasted time on tiny details while the artist waited. I made hype mixes on the fly with aggressive filters and compression so the demo hit hard in their car on the way home, making them think, \u201CI have to drop this\u201D.", es: "Mantener ese flujo significa ser parte productor, parte psic\u00F3logo. Tienes que empujar al artista a terminar el verso en el momento; si se van del estudio sin una canci\u00F3n terminada, normalmente muere. Para proteger esa energ\u00EDa, nunca perd\u00EDa tiempo en peque\u00F1os detalles mientras el artista esperaba. Hac\u00EDa mezclas hype al vuelo con filtros agresivos y compresi\u00F3n para que la demo golpeara duro en su coche camino a casa, haci\u00E9ndoles pensar: \u00ABTengo que sacar esto\u00BB." },
        { type: "heading", en: "03 The Engineering & Execution", es: "03 La Ingenier\u00EDa y Ejecuci\u00F3n" },
        { type: "text", en: "Creating the raw tracks was collaborative chaos, but finishing the album was an exercise in systematic isolation. Post-production took almost half a year as I spent months in the headphones, pushing the raw studio energy to its absolute technical limits. This was followed by a rigorous two-month mastering process in collaboration with [Wabii](https://www.instagram.com/wabiiwannadie) to lock in the final sound.", es: "Crear los tracks en bruto fue un caos colaborativo, pero terminar el \u00E1lbum fue un ejercicio de aislamiento sistem\u00E1tico. La postproducci\u00F3n tom\u00F3 casi medio a\u00F1o mientras pasaba meses con los auriculares puestos, llevando la energ\u00EDa cruda del estudio a sus l\u00EDmites t\u00E9cnicos absolutos. Esto fue seguido de un riguroso proceso de masterizaci\u00F3n de dos meses en colaboraci\u00F3n con [Wabii](https://www.instagram.com/wabiiwannadie) para cerrar el sonido final." },
        { type: "text", en: "Once the masters were delivered, we didn't just drop the files. I coordinated directly with [Honey Money](https://www.instagram.com/honey_money_records) management to execute a 2.5-month rollout strategy. This involved mapping out a strict grid of vertical and horizontal content, scheduling social media drops, and managing the logistical friction of a complex, multi-artist release pipeline.", es: "Una vez entregados los masters, no simplemente soltamos los archivos. Coordin\u00E9 directamente con la gesti\u00F3n de [Honey Money](https://www.instagram.com/honey_money_records) para ejecutar una estrategia de lanzamiento de 2.5 meses. Esto implic\u00F3 mapear una cuadr\u00EDcula estricta de contenido vertical y horizontal, programar lanzamientos en redes sociales y gestionar la fricci\u00F3n log\u00EDstica de un pipeline de lanzamiento complejo y multi-artista." },
        { type: "text", en: "The ultimate lesson of Baile Das Piranhas was knowing when to let go. When you handle the beat, the recording, the mix, and the master, it will never sound perfect to your own ears. I learned to trust the initial instinct, preserve the raw human energy we captured in the room, and ship the product.", es: "La lecci\u00F3n definitiva de Baile Das Piranhas fue saber cu\u00E1ndo soltar. Cuando manejas el beat, la grabaci\u00F3n, la mezcla y el master, nunca sonar\u00E1 perfecto a tus propios o\u00EDdos. Aprend\u00ED a confiar en el instinto inicial, preservar la energ\u00EDa humana cruda que capturamos en la sala y lanzar el producto." },
      ],
    },
    "equilibre-finance": {
      sections: [
        { type: "heading", en: "01 The ve(3,3) Thesis", es: "01 La Tesis ve(3,3)" },
        { type: "text", en: "Losing our previous project to the [$100 million Harmony chain](https://www.merklescience.com/blog/hack-track-analysis-of-harmonys-horizon-bridge-exploit) hack forced a hard reset. While the market was collapsing under the Luna and FTX scandals, I realized the prevailing DEX model was structurally broken. Platforms were issuing hyper-inflated tokens to attract Liquidity Providers (LPs), who would instantly dump the tokens to cover impermanent loss. This mercenary capital created a death spiral of zero liquidity, zero volume, and zero fees.", es: "Perder nuestro proyecto anterior por el [hackeo de $100 millones de la cadena Harmony](https://www.merklescience.com/blog/hack-track-analysis-of-harmonys-horizon-bridge-exploit) forz\u00F3 un reinicio total. Mientras el mercado colapsaba bajo los esc\u00E1ndalos de Luna y FTX, me di cuenta de que el modelo DEX predominante estaba estructuralmente roto. Las plataformas emit\u00EDan tokens hiperinflados para atraer a Proveedores de Liquidez (LPs), quienes instantaneamente vend\u00EDan los tokens para cubrir p\u00E9rdidas impermanentes. Este capital mercenario cre\u00F3 una espiral de muerte de cero liquidez, cero volumen y cero comisiones." },
        { type: "text", en: "The paradigm shift was ve(3,3), a circular economic model that democratized token issuances and distributed 100% of trading fees to users who locked their tokens for up to four years. It aligned the incentives of LPs, DEX token, and traders.", es: "El cambio de paradigma fue ve(3,3), un modelo econ\u00F3mico circular que democratiz\u00F3 las emisiones de tokens y distribu\u00EDa el 100% de las comisiones de trading a usuarios que bloqueaban sus tokens hasta por cuatro a\u00F1os. Alineaba los incentivos de LPs, el token del DEX y los traders." },
        { type: "text", en: "Building this was hard because there was almost no documentation, so it took us months. While operating with a lean squad of five, led technically by my CTO [Miguel Acu\u00f1a](https://www.linkedin.com/in/miguelangelacunareboreda/), I lived in spreadsheets reverse-engineering smart contracts, modeling emission schedules, and mapping user flows based on early prototypes.", es: "Construir esto fue difícil porque casi no había documentación, así que nos llevó meses. Mientras oper\u00E1bamos con un equipo lean de cinco personas, liderado t\u00E9cnicamente por mi CTO [Miguel Acu\u00f1a](https://www.linkedin.com/in/miguelangelacunareboreda/), viv\u00ED en hojas de c\u00E1lculo haciendo ingenier\u00EDa inversa de smart contracts, modelando calendarios de emisi\u00F3n y mapeando flujos de usuario basados en prototipos tempranos." },
        { type: "heading", en: "02 Solving the Cold Start", es: "02 Resolviendo el Arranque en Fr\u00EDo" },
        { type: "text", en: "Code is useless without capital. The fatal flaw of any new DEX is the cold start problem, because without volume there are no fees, and without fees LPs won\u2019t deposit liquidity.", es: "El c\u00F3digo es in\u00FAtil sin capital. El defecto fatal de cualquier nuevo DEX es el problema de arranque en fr\u00EDo, porque sin volumen no hay comisiones, y sin comisiones los LPs no depositar\u00E1n liquidez." },
        { type: "text", en: "While the engineering team built the infrastructure, I sold. To avoid the cold start, we pitched DeFi protocols one by one and showed how our ve(3,3) mechanics used capital better than the traditional models. By launch day, we had signed 15 partners with capital committed to the platform. We didn't just build a DEX\u2014we built a B2B liquidity marketplace.", es: "Mientras el equipo de ingenier\u00EDa constru\u00EDa la infraestructura, yo vendía. Para evitar el arranque en frío, hablamos con protocolos DeFi uno a uno y les enseñamos cómo nuestras mecánicas ve(3,3) usaban mejor el capital que los modelos tradicionales. El día del lanzamiento, habíamos firmado 15 partners con capital comprometido en la plataforma. No solo construimos un DEX\u2014construimos un marketplace de liquidez B2B." },
        { type: "text", en: "We then took our 15 committed partners and approached the KAVA Chain with a simple proposition, telling them we had the narrative, the partners, and the money on the table, and asking if they were going to amplify us. KAVA backed us with a $200,000 grant in bootstrapping incentives.", es: "Luego tomamos a nuestros 15 partners comprometidos y nos acercamos a KAVA Chain con una propuesta simple, dici\u00E9ndoles que ten\u00EDamos la narrativa, los partners y el dinero sobre la mesa, y pregunt\u00E1ndoles si iban a amplificarnos. KAVA nos respald\u00F3 completamente, proporcionando un grant de $200,000 en incentivos de arranque." },
        { type: "heading", en: "03 Execution & The Black Swan Again", es: "03 Ejecuci\u00F3n y el Cisne Negro de Nuevo" },
        { type: "text", en: "We reached nearly $50M in TVL within two weeks and became the #1 exchange on KAVA. At its peak, Equilibre was #4 worldwide among ve(3,3) exchanges, and it generated $330,000 in protocol revenue. To sustain this momentum and reach beyond the hardcore DeFi niche, we redesigned the complex ve(3,3) UX by simplifying interaction loops, standardizing protocol documentation, and hosting weekly educational spaces.", es: "Alcanzamos casi $50M en TVL en dos semanas y fuimos el exchange n\u00FAmero 1 de KAVA. En su pico, Equilibre fue el n\u00FAmero 4 del mundo entre los exchanges ve(3,3), y gener\u00F3 $330,000 en ingresos del protocolo. Para sostener este momentum y llegar m\u00E1s all\u00E1 del nicho hardcore de DeFi, rediseñamos la compleja UX ve(3,3) simplificando los loops de interacci\u00F3n, estandarizando la documentaci\u00F3n del protocolo y organizando espacios educativos semanales." },
        { type: "text", en: "Deposits had already fallen from their March peak when we were hit by a systemic failure outside of our smart contracts again. In July 2023, the Multichain Bridge, which was KAVA\u2019s primary cross-chain bridge, suffered a [catastrophic exploit resulting in over $125 million in stolen assets](https://www.forbes.com/sites/digital-assets/2023/07/07/multichain-missing-120-million-of-cryptocurrencies-and-its-ceo-pulls-the-plug/). Because KAVA\u2019s ecosystem relied heavily on this provider, millions in value plummeted, and trust in the network evaporated overnight.", es: "Los dep\u00F3sitos ya hab\u00EDan bajado desde el pico de marzo cuando fuimos golpeados por un fallo sist\u00E9mico fuera de nuestros smart contracts de nuevo. En julio de 2023, el Multichain Bridge, que era el bridge cross-chain principal de KAVA, sufri\u00F3 un [exploit catastr\u00F3fico que result\u00F3 en m\u00E1s de $125 millones en activos robados](https://www.forbes.com/sites/digital-assets/2023/07/07/multichain-missing-120-million-of-cryptocurrencies-and-its-ceo-pulls-the-plug/). Como el ecosistema de KAVA depend\u00EDa en gran medida de este proveedor, millones en valor cayeron en picado y la confianza en la red se evapor\u00F3 de la noche a la ma\u00F1ana." },
        { type: "text", en: "Having already lost Hermes to a bridge exploit, watching Equilibre fall to another cross-chain hack was a wake-up call. We had proven our ability to execute at the application layer, but this second systemic failure confirmed that the underlying infrastructure of DeFi carried an unmanageable level of counterparty risk.", es: "Habiendo ya perdido Hermes por un exploit de bridge, ver caer a Equilibre por otro hackeo cross-chain fue una llamada de atención. Hab\u00EDamos demostrado nuestra capacidad de ejecuci\u00F3n en la capa de aplicaci\u00F3n, pero este segundo fallo sist\u00E9mico confirm\u00F3 que la infraestructura subyacente de DeFi conllevaba un nivel inmanejable de riesgo de contraparte." },
      ],
    },
    "hermes-defi": {
      sections: [
        { type: "heading", en: "01 The Shift from Player to Builder", es: "01 De Jugador a Constructor" },
        { type: "text", en: "I graduated with a business degree during the peak of the COVID pandemic and took a job as a web designer in Galicia. I spent my free hours trying to trade crypto with my modest salary, hoping to make life-changing money. Like most retail traders, my psychological discipline was lacking, and after losing my entire paycheck to a developer who drained a protocol, my perspective completely flipped. I realized I needed to stop being the liquidity and start being the architect.", es: "Me gradu\u00E9 con un t\u00EDtulo en empresa durante el pico de la pandemia de COVID y consegu\u00ED un trabajo como dise\u00F1ador web en Galicia. Pasaba mis horas libres intentando hacer trading de crypto con mi modesto salario, esperando ganar dinero que cambiara mi vida. Como la mayor\u00EDa de los traders retail, me faltaba disciplina psicol\u00F3gica, y despu\u00E9s de perder toda mi n\u00F3mina con un desarrollador que dren\u00F3 un protocolo, mi perspectiva cambi\u00F3 completamente. Me di cuenta de que necesitaba dejar de ser la liquidez y empezar a ser el arquitecto." },
        { type: "text", en: "Using my next salary, I hired freelance developers and started sketching UI designs entirely by hand. My 15-year-old brother helped me digest the technical code while I focused on the whitepaper, branding, and community building. We observed the market, reverse-engineered successful mechanics, and added our own user experience layer to capture the hype. We launched a simple $55,000 pre-sale to test the waters, and it sold out in under 12 hours. Overnight, we went from zero to managing real capital.", es: "Con mi siguiente salario, contrat\u00E9 desarrolladores freelance y empec\u00E9 a bocetar dise\u00F1os de UI completamente a mano. Mi hermano de 15 a\u00F1os me ayudaba a digerir el c\u00F3digo t\u00E9cnico mientras yo me enfocaba en el whitepaper, el branding y la construcci\u00F3n de comunidad. Observamos el mercado, hicimos ingenier\u00EDa inversa de mec\u00E1nicas exitosas y a\u00F1adimos nuestra propia capa de experiencia de usuario para capturar el hype. Lanzamos una preventa simple de $55,000 para tantear el terreno, y se agot\u00F3 en menos de 12 horas. De la noche a la ma\u00F1ana, pasamos de cero a gestionar capital real." },
        { type: "heading", en: "02 Scaling the Operation", es: "02 Escalando la Operaci\u00F3n" },
        { type: "text", en: "From there, it was a race to scale the protocol. We started on Polygon, but I quickly realized the advantage of being a big player in a smaller ecosystem, which led us to pivot to the Harmony network. At the same time, we grew the core team with my long-time CTO Miguel, a Brazilian senior lead dev, an American COO, and a dedicated all around squad from Argentina. We maintained a strictly horizontal structure, and focused on hiring good developers and keeping them motivated with high compensation and flexible hours.", es: "A partir de ah\u00ED, fue una carrera para escalar el protocolo. Empezamos en Polygon, pero r\u00E1pidamente me di cuenta de la ventaja de ser un jugador grande en un ecosistema más pequeño, lo que nos llev\u00F3 a pivotar a la red Harmony. A la vez, ampliamos el equipo central con mi CTO de siempre Miguel, un senior lead dev brasile\u00F1o, un COO americano y un equipo polivalente dedicado de Argentina. Manten\u00EDamos una estructura estrictamente horizontal, centrados en contratar buenos desarrolladores y mantenerlos motivados con alta compensaci\u00F3n y horarios flexibles." },
        { type: "text", en: "We didn\u2019t just ship code, we built a highly engaged community. We created public goods like investment tracking spreadsheets, hosted weekly gaming sessions, and shipped merchandise to our most active users. Our impact even extended into the physical world when we [used protocol funds to back a local bakery in Michigan](https://x.com/hermesdefi/status/1491571632887975943?s=20), financing them to distribute food to families facing hardship. We hit the ground running at ETH Denver, directly lobbying the Harmony [foundation for grants](https://talk.harmony.one/t/hermes-defi-the-hermes-protocol/10339) and securing [validator nodes](https://staking.harmony.one/validators/mainnet/one1ac8yehqexdnam9yza4q4y3zwrkyhrf4hqcpqy5) to build deep trust within the network. Our public servers for the Harmony blockchain answered 2.5 billion requests a month from 106 countries. As our treasury grew, we hired a former JP Morgan analyst to deploy delta-neutral strategies, optimizing our internal yield multipliers and safely managing our rising Assets Under Management.", es: "No solo lanz\u00E1bamos c\u00F3digo, construimos una comunidad altamente comprometida. Creamos bienes p\u00FAblicos como hojas de c\u00E1lculo de seguimiento de inversiones, organizamos sesiones semanales de gaming y enviamos merch a nuestros usuarios m\u00E1s activos. Nuestro impacto se extendi\u00F3 incluso al mundo f\u00EDsico cuando [usamos fondos del protocolo para apoyar una panader\u00EDa local en Michigan](https://x.com/hermesdefi/status/1491571632887975943?s=20), financiando la distribuci\u00F3n de comida a familias en dificultades. Salimos a toda velocidad en ETH Denver, presionando directamente a la [fundaci\u00F3n Harmony por grants](https://talk.harmony.one/t/hermes-defi-the-hermes-protocol/10339) y asegurando [nodos validadores](https://staking.harmony.one/validators/mainnet/one1ac8yehqexdnam9yza4q4y3zwrkyhrf4hqcpqy5) para construir confianza profunda dentro de la red. Nuestros servidores p\u00FAblicos para la blockchain de Harmony atend\u00EDan 2.500 millones de peticiones al mes desde 106 pa\u00EDses. A medida que crec\u00EDa nuestra tesorer\u00EDa, contratamos a un ex analista de JP Morgan para desplegar estrategias delta-neutral, optimizando nuestros multiplicadores de rendimiento internos y gestionando de forma segura nuestros crecientes Assets Under Management." },
        { type: "heading", en: "03 The Peak and The Reset", es: "03 El Pico y el Reinicio" },
        { type: "text", en: "Our growth metrics and deep community integration attracted investors. We pitched a one-stop-shop decentralized exchange for all the liquidity on Harmony. We closed a $550,000 funding round from investors including [M6](https://medium.com/hermes-defi/hermes-defi-receives-a-175-000-investment-for-their-trader-focused-dex-launching-on-harmony-9f25dd99b6f7) and [Harmony](https://talk.harmony.one/t/hermes-defi-investment/12405), allowing us to scale into a global operation with a team of 17 people across 8 countries. To get the launch right, I moved to the Basque Country and worked 14-hour days.", es: "Nuestras m\u00E9tricas de crecimiento y la profunda integraci\u00F3n comunitaria atrajeron a inversores. Presentamos un exchange descentralizado todo-en-uno para la liquidez de Harmony. Cerramos una ronda de financiaci\u00F3n de $550,000 con inversores como [M6](https://medium.com/hermes-defi/hermes-defi-receives-a-175-000-investment-for-their-trader-focused-dex-launching-on-harmony-9f25dd99b6f7) y [Harmony](https://talk.harmony.one/t/hermes-defi-investment/12405), permiti\u00E9ndonos escalar a una operaci\u00F3n global con un equipo de 17 personas en 8 pa\u00EDses. Para que el lanzamiento saliera bien, me fui al País Vasco y trabajé 14 horas al día." },
        { type: "text", en: "We shipped the DEX. But just weeks later, the entire ecosystem collapsed. In June 2022, [hackers compromised the Harmony Horizon bridge, stealing over $100 million](https://www.merklescience.com/blog/hack-track-analysis-of-harmonys-horizon-bridge-exploit) and completely draining the collateral that backed the network\u2019s assets. The exploit rendered the blockchain a ghost town practically overnight, destroying the economic viability of our protocol. With our revenue model shattered by an external macro failure, I was forced to scale down and close Hermes Protocol. It was a hard lesson in scaling, leadership, and systemic risk.", es: "Lanzamos el DEX. Pero solo semanas despu\u00E9s, todo el ecosistema colaps\u00F3. En junio de 2022, [hackers comprometieron el bridge Harmony Horizon, robando m\u00E1s de $100 millones](https://www.merklescience.com/blog/hack-track-analysis-of-harmonys-horizon-bridge-exploit) y drenando completamente el colateral que respaldaba los activos de la red. El exploit convirti\u00F3 la blockchain en un pueblo fantasma pr\u00E1cticamente de la noche a la ma\u00F1ana, destruyendo la viabilidad econ\u00F3mica de nuestro protocolo. Con nuestro modelo de ingresos destrozado por un fallo macro externo, me vi obligado a reducir y cerrar Hermes Protocol. Fue una lección dura sobre escalado, liderazgo y riesgo sistémico." },
      ],
    },
  },
} as const
