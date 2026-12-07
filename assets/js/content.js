/* ============================================================
   Contenido en tres idiomas (EN por defecto, ES, PT).
   L(en, es, pt) crea un texto localizado.
   ============================================================ */
(function () {
  var L = function (en, es, pt) { return { en: en, es: es, pt: pt }; };

  /* ---------- Textos de la interfaz ---------- */
  var UI = {
    "nav.home": L("Home", "Inicio", "Início"),
    "nav.videos": L("Videos", "Videos", "Vídeos"),
    "vid.title": L("Motion graphics", "Motion graphics", "Motion graphics"),
    "vid.intro": L("Short animations I built with Remotion, a framework that renders video from React code. Press play, or let them loop as you scroll.", "Animaciones cortas que construí con Remotion, un framework que genera video a partir de código React. Dale play, o déjalas en bucle mientras recorres la página.", "Animações curtas que criei com o Remotion, um framework que gera vídeo a partir de código React. Aperte play, ou deixe-as em loop enquanto você rola a página."),
    "vid.made": L("Made with Remotion · React · 1280×720 · 30 fps. The source code is included in the project folder (video-src).", "Hechos con Remotion · React · 1280×720 · 30 fps. El código fuente está en la carpeta del proyecto (video-src).", "Feitos com Remotion · React · 1280×720 · 30 fps. O código-fonte está na pasta do projeto (video-src)."),
    "hero.cta3": L("Watch the intro", "Ver la presentación", "Ver a apresentação"),
    "vid.full": L("Full screen", "Pantalla completa", "Tela cheia"),
    "vid.exit": L("Exit full screen", "Salir de pantalla completa", "Sair da tela cheia"),
    "vid.close": L("Close video", "Cerrar video", "Fechar vídeo"),
    "vid.api.t": L("See the payment flow in motion", "Mira el flujo de pago en movimiento", "Veja o fluxo de pagamento em movimento"),
    "vid.api.d": L("The same four calls from the guide (create, confirm, decline, refund), animated with their request, response and HTTP status.", "Las mismas cuatro llamadas de la guía (crear, confirmar, rechazar y reembolsar), animadas con su solicitud, respuesta y estado HTTP.", "As mesmas quatro chamadas do guia (criar, confirmar, recusar e reembolsar), animadas com sua requisição, resposta e status HTTP."),
    "vid.cv.t": L("My résumé in ten seconds", "Mi hoja de vida en diez segundos", "Meu currículo em dez segundos"),
    "vid.cv.d": L("Years in payments, authors led, English level, career timeline and tools, animated from the data below.", "Años en pagos, autores a cargo, nivel de inglés, línea de tiempo y herramientas, animados a partir de los datos de abajo.", "Anos em pagamentos, autores liderados, nível de inglês, linha do tempo e ferramentas, animados a partir dos dados abaixo."),
    "vid.play": L("Play", "Reproducir", "Reproduzir"),
    "vid.pause": L("Pause", "Pausar", "Pausar"),
    "vid.replay": L("Replay from start", "Repetir desde el inicio", "Repetir do início"),
    "nav.docs": L("Documentation", "Documentación", "Documentação"),
    "nav.resume": L("Résumé", "Hoja de vida", "Currículo"),
    "nav.projects": L("Projects", "Proyectos", "Projetos"),
    "nav.github": L("GitHub", "GitHub", "GitHub"),
    "nav.design": L("Design", "Diseño", "Design"),
    "nav.contact": L("Contact", "Contacto", "Contato"),
    "skip": L("Skip to content", "Saltar al contenido", "Ir para o conteúdo"),

    "hero.eyebrow": L("Portfolio | 2026", "Portafolio | 2026", "Portfólio | 2026"),
    "hero.lead": L(
      "I turn payments processes and APIs into documentation that developers and support teams can follow on the first read.",
      "Convierto procesos de pagos y APIs en documentación que desarrolladores y equipos de soporte pueden seguir desde la primera lectura.",
      "Transformo processos de pagamentos e APIs em documentação que desenvolvedores e equipes de suporte conseguem seguir já na primeira leitura."),
    "hero.cta1": L("Read the API guide", "Leer la guía de API", "Ler o guia de API"),
    "hero.cta2": L("Explore my résumé", "Explorar mi hoja de vida", "Explorar meu currículo"),
    "hero.alt": L(
      "Illustrated self-portrait of Alejandra: a young woman with dark hair and colorful hair clips, seen from above, smiling at the camera on a pink background with yellow chalk stars.",
      "Autorretrato ilustrado de Alejandra: una joven de cabello oscuro con ganchos de colores, vista desde arriba, sonríe a la cámara sobre un fondo rosa con estrellas de tiza amarillas.",
      "Autorretrato ilustrado de Alejandra: uma jovem de cabelo escuro com presilhas coloridas, vista de cima, sorrindo para a câmera sobre um fundo rosa com estrelas de giz amarelas."),
    "stat.1": L("years in payments operations and documentation", "años en operaciones de pagos y documentación", "anos em operações de pagamentos e documentação"),
    "stat.2": L("content authors led", "autores de contenido liderados", "autores de conteúdo liderados"),
    "stat.3": L("English · native Spanish", "Inglés · español nativo", "Inglês · espanhol nativo"),

    "docs.title": L("Technical documentation", "Documentación técnica", "Documentação técnica"),
    "docs.intro": L(
      "A hands-on sample of how I write API documentation: a guide to card payments in Stripe’s sandbox, with the request, the response, the errors and the next step for each one. Walk through it step by step and try the parts that move.",
      "Una muestra práctica de cómo escribo documentación de APIs: una guía de pagos con tarjeta en el sandbox de Stripe, con la solicitud, la respuesta, los errores y el siguiente paso para cada uno. Recórrela paso a paso y prueba las partes que se mueven.",
      "Uma amostra prática de como escrevo documentação de APIs: um guia de pagamentos com cartão no sandbox da Stripe, com a requisição, a resposta, os erros e o próximo passo para cada um. Percorra passo a passo e teste as partes que se mexem."),
    "guide.kicker": L("Portfolio sample · sandbox only", "Muestra de portafolio · solo sandbox", "Amostra de portfólio · somente sandbox"),
    "guide.title": L("Create, confirm, decline and refund a card payment", "Crear, confirmar, rechazar y reembolsar un pago con tarjeta", "Criar, confirmar, recusar e reembolsar um pagamento com cartão"),
    "guide.full": L("Full-screen reader", "Lector en pantalla completa", "Leitor em tela cheia"),
    "guide.close": L("Close reader", "Cerrar lector", "Fechar leitor"),
    "guide.prev": L("Previous", "Anterior", "Anterior"),
    "guide.next": L("Next", "Siguiente", "Próximo"),
    "guide.steps": L("Steps", "Pasos", "Passos"),
    "guide.visited": L("visited", "visitados", "visitados"),
    "guide.download": L("Download Postman collection", "Descargar colección de Postman", "Baixar coleção do Postman"),
    "guide.abridged": L(
      "Responses are abridged from Stripe’s public documentation. IDs and timestamps differ in your sandbox.",
      "Las respuestas están abreviadas a partir de la documentación pública de Stripe. Los IDs y las marcas de tiempo cambian en tu sandbox.",
      "As respostas estão resumidas a partir da documentação pública da Stripe. IDs e carimbos de data e hora mudam no seu sandbox."),
    "guide.sources": L("Official Stripe pages used", "Páginas oficiales de Stripe usadas", "Páginas oficiais da Stripe usadas"),
    "guide.copy": L("Copy", "Copiar", "Copiar"),
    "guide.copied": L("Copied", "Copiado", "Copiado"),

    "anat.title": L("Anatomy of a knowledge article", "Anatomía de un artículo de conocimiento", "Anatomia de um artigo de conhecimento"),
    "anat.intro": L(
      "The standard structure I apply with the Knowledge Author Program team. Select a part to see its job.",
      "La estructura estándar que aplico con el equipo del Knowledge Author Program. Selecciona una parte para ver su función.",
      "A estrutura padrão que aplico com a equipe do Knowledge Author Program. Selecione uma parte para ver sua função."),

    "cv.title": L("Interactive résumé", "Hoja de vida interactiva", "Currículo interativo"),
    "cv.intro": L(
      "Choose a skill to see where I used it, or select a role on the timeline.",
      "Elige una habilidad para ver dónde la usé, o selecciona un cargo en la línea de tiempo.",
      "Escolha uma habilidade para ver onde a usei, ou selecione um cargo na linha do tempo."),
    "cv.profile": L("Profile", "Perfil", "Perfil"),
    "cv.profileText": L(
      "Bilingual technical writer (English C1, Spanish native) with 4+ years working inside payments operations and documentation for global technology clients. I read JSON payloads and HTTP status codes, query transaction data with SQL, and turn validated flows into process manuals, knowledge base articles and flow diagrams. I work with QA, analysts and product managers in Agile teams, and edit Markdown in VS Code with Git and GitHub.",
      "Technical writer bilingüe (inglés C1, español nativo) con más de 4 años dentro de operaciones de pagos y documentación para clientes globales de tecnología. Leo cargas JSON y códigos de estado HTTP, consulto datos de transacciones con SQL y convierto flujos validados en manuales de proceso, artículos de base de conocimiento y diagramas de flujo. Trabajo con QA, analistas y product managers en equipos Agile, y edito Markdown en VS Code con Git y GitHub.",
      "Technical writer bilíngue (inglês C1, espanhol nativo) com mais de 4 anos dentro de operações de pagamentos e documentação para clientes globais de tecnologia. Leio payloads JSON e códigos de status HTTP, consulto dados de transações com SQL e transformo fluxos validados em manuais de processo, artigos de base de conhecimento e diagramas de fluxo. Trabalho com QA, analistas e product managers em equipes Agile, e edito Markdown no VS Code com Git e GitHub."),
    "cv.filter": L("Filter by skill", "Filtrar por habilidad", "Filtrar por habilidade"),
    "cv.all": L("All", "Todas", "Todas"),
    "cv.timeline": L("Career timeline", "Línea de tiempo profesional", "Linha do tempo profissional"),
    "cv.present": L("Present", "Actualidad", "Atual"),
    "cv.highlights": L("highlighted", "resaltados", "destacados"),
    "cv.education": L("Education", "Educación", "Formação"),
    "cv.languages": L("Languages", "Idiomas", "Idiomas"),
    "cv.tools": L("Tools", "Herramientas", "Ferramentas"),
    "cv.available": L("Open to remote roles · hours compatible with the US · Bogotá, Colombia", "Disponible para roles remotos · horario compatible con EE. UU. · Bogotá, Colombia", "Disponível para vagas remotas · horário compatível com os EUA · Bogotá, Colômbia"),

    "proj.title": L("Beyond documentation", "Más allá de la documentación", "Além da documentação"),
    "proj.intro": L(
      "Learning experiences and tools I designed and built, where documentation meets interaction.",
      "Experiencias de aprendizaje y herramientas que diseñé y construí, donde la documentación se encuentra con la interacción.",
      "Experiências de aprendizagem e ferramentas que projetei e construí, onde a documentação encontra a interação."),
    "proj.all": L("All", "Todo", "Tudo"),
    "proj.learning": L("Learning", "Aprendizaje", "Aprendizagem"),
    "proj.games": L("Games", "Juegos", "Jogos"),
    "proj.tools": L("Tools & UX", "Herramientas y UX", "Ferramentas e UX"),

    "gh.title": L("Code on GitHub", "Código en GitHub", "Código no GitHub"),
    "gh.intro": L(
      "This portfolio is plain HTML, CSS and JavaScript, so it publishes for free with GitHub Pages. The repositories below load from my public profile.",
      "Este portafolio es HTML, CSS y JavaScript estáticos, así que se publica gratis con GitHub Pages. Los repositorios de abajo se cargan desde mi perfil público.",
      "Este portfólio é HTML, CSS e JavaScript estáticos, então é publicado de graça com o GitHub Pages. Os repositórios abaixo são carregados do meu perfil público."),
    "gh.loading": L("Loading repositories…", "Cargando repositorios…", "Carregando repositórios…"),
    "gh.ok": L("Public repositories of @{u}, most recent first.", "Repositorios públicos de @{u}, del más reciente al más antiguo.", "Repositórios públicos de @{u}, do mais recente ao mais antigo."),
    "gh.fallback": L(
      "GitHub could not be reached from here, so these are my featured repositories. The list updates by itself once the page is published.",
      "No pude consultar GitHub desde aquí; muestro mis repositorios destacados. La lista se actualiza sola al publicar la página.",
      "Não foi possível consultar o GitHub daqui; mostro meus repositórios em destaque. A lista se atualiza sozinha quando a página for publicada."),
    "gh.code": L("Code", "Código", "Código"),
    "gh.demo": L("Demo", "Demo", "Demo"),

    "des.title": L("Visual design", "Diseño visual", "Design visual"),
    "des.intro": L(
      "Brand identity, logos and packaging made in Canva. Each card opens the original design.",
      "Identidad de marca, logos y empaques hechos en Canva. Cada tarjeta abre el diseño original.",
      "Identidade de marca, logos e embalagens feitos no Canva. Cada cartão abre o design original."),
    "des.embedTitle": L("Embed a Canva design", "Incrustar un diseño de Canva", "Incorporar um design do Canva"),
    "des.embedText": L(
      "Paste the Share → View link of a design and it shows here. It works once the page is published on your domain or on GitHub Pages.",
      "Pega el enlace de «Compartir → Ver» de un diseño y se muestra aquí. Funciona cuando la página está publicada en tu dominio o en GitHub Pages.",
      "Cole o link de «Compartilhar → Ver» de um design e ele aparece aqui. Funciona quando a página está publicada no seu domínio ou no GitHub Pages."),
    "des.label": L("Canva link", "Enlace de Canva", "Link do Canva"),
    "des.show": L("Show design", "Mostrar diseño", "Mostrar design"),
    "des.empty": L("The design will appear here.", "El diseño aparecerá aquí.", "O design aparecerá aqui."),
    "des.bad": L("Use a Canva link that starts with canva.com/design/ and ends in /view.", "Usa un enlace de Canva que empiece por canva.com/design/ y termine en /view.", "Use um link do Canva que comece com canva.com/design/ e termine em /view."),
    "des.invalid": L("That link is not valid.", "El enlace no es válido.", "O link não é válido."),

    "end.title": L("Thank you!", "¡Muchas gracias!", "Obrigada!"),
    "end.text": L(
      "If you have a documentation, knowledge or API project, tell me about it.",
      "Si tienes un proyecto de documentación, conocimiento o APIs, cuéntamelo.",
      "Se você tem um projeto de documentação, conhecimento ou APIs, me conte."),
    "end.mail": L("Write to me", "Escribirme", "Escrever para mim"),
    "footer": L("Laura Alejandra Patiño Jiménez · Bogotá, Colombia · Made by hand with HTML, GSAP and Lottie", "Laura Alejandra Patiño Jiménez · Bogotá, Colombia · Hecho a mano con HTML, GSAP y Lottie", "Laura Alejandra Patiño Jiménez · Bogotá, Colômbia · Feito à mão com HTML, GSAP e Lottie")
  };

  var ROLES = [L("Technical Writer", "Technical Writer", "Technical Writer"),
               L("API & payments documentation", "Documentación de APIs y pagos", "Documentação de APIs e pagamentos"),
               L("Knowledge management", "Gestión del conocimiento", "Gestão do conhecimento")];

  /* ---------- Habilidades (filtros del CV) ---------- */
  var SKILLS = [
    { id: "payments", n: L("Payments domain", "Dominio de pagos", "Domínio de pagamentos") },
    { id: "docs", n: L("Technical documentation", "Documentación técnica", "Documentação técnica") },
    { id: "qa", n: L("Quality review", "Revisión de calidad", "Revisão de qualidade") },
    { id: "json", n: L("JSON & HTTP", "JSON y HTTP", "JSON e HTTP") },
    { id: "sql", n: L("SQL", "SQL", "SQL") },
    { id: "diagrams", n: L("Flow diagrams", "Diagramas de flujo", "Diagramas de fluxo") },
    { id: "agile", n: L("Agile & Jira", "Agile y Jira", "Agile e Jira") },
    { id: "lead", n: L("Team leadership", "Liderazgo de equipo", "Liderança de equipe") },
    { id: "bilingual", n: L("Bilingual EN/ES", "Bilingüe EN/ES", "Bilíngue EN/ES") },
    { id: "editing", n: L("Editing", "Edición", "Edição") }
  ];

  var TOOLS = ["Confluence", "ReadMe", "Jira", "VS Code", "Markdown", "Git / GitHub", "HTML", "XML", "SQL", "JSON", "Postman", "Visio", "Lucidchart", "Miro", "Zendesk", "Salesforce", "Microsoft Office", "Google Workspace"];

  /* ---------- Experiencia ---------- */
  var JOBS = [
    {
      id: "tw", from: 2025.0, to: null,
      title: L("Technical Writer | Knowledge Management & Documentation", "Technical Writer | Gestión del conocimiento y documentación", "Technical Writer | Gestão do conhecimento e documentação"),
      org: L("Teleperformance Colombia · global technology client", "Teleperformance Colombia · cliente global de tecnología", "Teleperformance Colômbia · cliente global de tecnologia"),
      dates: "2025",
      items: [
        [["docs"], L("Develop and maintain Help Center articles, knowledge base resources and operational documentation for customer support and operations teams.", "Desarrollo y mantengo artículos del Help Center, recursos de base de conocimiento y documentación operativa para equipos de soporte y operaciones.", "Desenvolvo e mantenho artigos da Central de Ajuda, recursos de base de conhecimento e documentação operacional para equipes de suporte e operações.")],
        [["payments", "docs"], L("Document payment processes, payout tools and subscription workflows, structuring each procedure so agents can identify the problem and resolve it consistently.", "Documento procesos de pagos, herramientas de pago a terceros (payout) y flujos de suscripciones, estructurando cada procedimiento para que los agentes identifiquen el problema y lo resuelvan de forma consistente.", "Documento processos de pagamentos, ferramentas de repasse (payout) e fluxos de assinaturas, estruturando cada procedimento para que os agentes identifiquem o problema e o resolvam de forma consistente.")],
        [["qa"], L("Compare articles against operating procedures, detect inconsistent instructions, validate them against the source and standardize the steps to prevent misinterpretation during case handling.", "Comparo artículos con los procedimientos operativos, detecto instrucciones inconsistentes, las valido contra la fuente y estandarizo los pasos para evitar malas interpretaciones al atender casos.", "Comparo artigos com os procedimentos operacionais, detecto instruções inconsistentes, valido-as com a fonte e padronizo os passos para evitar interpretações erradas no atendimento de casos.")],
        [["docs", "bilingual"], L("Translate complex policy and technical information into clear, actionable instructions in English and Spanish.", "Traduzco información compleja de políticas y técnica en instrucciones claras y accionables en inglés y español.", "Traduzo informações complexas de políticas e técnicas em instruções claras e acionáveis em inglês e espanhol.")],
        [["qa", "editing"], L("Review content for accuracy, terminology, grammar, structure and usability; identify content gaps and propose updates.", "Reviso contenido en precisión, terminología, gramática, estructura y usabilidad; identifico vacíos de contenido y propongo actualizaciones.", "Reviso conteúdo quanto a precisão, terminologia, gramática, estrutura e usabilidade; identifico lacunas de conteúdo e proponho atualizações.")],
        [["diagrams"], L("Create process flow diagrams and standardized formats in Visio, Lucidchart and Miro.", "Creo diagramas de flujo de procesos y formatos estandarizados en Visio, Lucidchart y Miro.", "Crio diagramas de fluxo de processos e formatos padronizados no Visio, Lucidchart e Miro.")],
        [["agile"], L("Collaborate with cross-functional stakeholders to validate information and maintain documentation standards.", "Colaboro con partes interesadas de distintas áreas para validar información y mantener los estándares de documentación.", "Colaboro com partes interessadas de diferentes áreas para validar informações e manter os padrões de documentação.")],
        [["lead", "docs"], L("Lead a team of six content authors in the Knowledge Author Program, coordinating assignments and applying a standard article structure (overview, definitions, problem identification, solution, common response, FAQ, related resources).", "Lidero un equipo de seis autores de contenido en el Knowledge Author Program, coordino asignaciones y aplico una estructura estándar de artículo (resumen, definiciones, identificación del problema, solución, respuesta común, preguntas frecuentes, recursos relacionados).", "Lidero uma equipe de seis autores de conteúdo no Knowledge Author Program, coordeno atribuições e aplico uma estrutura padrão de artigo (visão geral, definições, identificação do problema, solução, resposta padrão, perguntas frequentes, recursos relacionados).")]
      ]
    },
    {
      id: "qa", from: 2022.0, to: 2025.0,
      title: L("Quality Analyst, Content & Communications Review", "Analista de Calidad, revisión de contenido y comunicaciones", "Analista de Qualidade, revisão de conteúdo e comunicações"),
      org: L("Teleperformance Colombia · global technology client", "Teleperformance Colombia · cliente global de tecnología", "Teleperformance Colômbia · cliente global de tecnologia"),
      dates: "2022 – 2025",
      items: [
        [["payments", "qa", "bilingual"], L("Evaluated English-language interactions on payment cases within sales and post-sale support (card, digital wallet, transfer and merchant payments) against policy, terminology and process, including authorization, capture, settlement, issuer, acquirer, card network and processor.", "Evalué interacciones en inglés sobre casos de pago dentro del soporte de ventas y posventa (tarjeta, billetera digital, transferencia y pagos de comercios) frente a la política, la terminología y el proceso, incluidos autorización, captura, liquidación, emisor, adquirente, red de tarjetas y procesador.", "Avaliei interações em inglês sobre casos de pagamento no suporte de vendas e pós-venda (cartão, carteira digital, transferência e pagamentos de comerciantes) em relação à política, à terminologia e ao processo, incluindo autorização, captura, liquidação, emissor, adquirente, bandeira e processador.")],
        [["payments", "qa"], L("Reviewed how agents handled payment declines, duplicate charges, refunds, chargebacks and disputes, holds, reconciliation and authorization failures, plus identity verification and fraud-alert procedures.", "Revisé cómo los agentes manejaban rechazos de pago, cobros duplicados, reembolsos, contracargos y disputas, retenciones, conciliación y fallas de autorización, además de los procedimientos de verificación de identidad y alertas de fraude.", "Revisei como os agentes tratavam recusas de pagamento, cobranças duplicadas, reembolsos, chargebacks e disputas, retenções, conciliação e falhas de autorização, além dos procedimentos de verificação de identidade e alertas de fraude.")],
        [["json", "sql"], L("Read ticket data, including JSON payloads and HTTP status and error codes; used SQL to verify transaction IDs and statuses, reconcile records and cross-check data.", "Leí datos de tiques, incluidas cargas JSON y códigos de estado y de error HTTP; usé SQL para verificar IDs y estados de transacciones, conciliar registros y cruzar datos.", "Li dados de tickets, incluindo payloads JSON e códigos de status e de erro HTTP; usei SQL para verificar IDs e status de transações, conciliar registros e cruzar dados.")],
        [["payments", "qa"], L("Validated payment flows on the client’s internal platform.", "Validé flujos de pago en la plataforma interna del cliente.", "Validei fluxos de pagamento na plataforma interna do cliente.")],
        [["docs", "diagrams", "payments"], L("Wrote process manuals from flow diagrams that explain the transaction process, how to interpret error and decline codes, and the next step for each, including when a customer must contact their bank.", "Escribí manuales de proceso a partir de diagramas de flujo que explican el proceso de la transacción, cómo interpretar los códigos de error y de rechazo y el siguiente paso para cada uno, incluido cuándo un cliente debe contactar a su banco.", "Escrevi manuais de processo a partir de diagramas de fluxo que explicam o processo da transação, como interpretar os códigos de erro e de recusa e o próximo passo para cada um, incluindo quando o cliente deve contatar o banco.")],
        [["qa"], L("Delivered structured written feedback, analyzed performance trends and produced reports to guide training and process improvements.", "Entregué retroalimentación escrita estructurada, analicé tendencias de desempeño y produje informes para orientar la capacitación y las mejoras de proceso.", "Entreguei feedback escrito estruturado, analisei tendências de desempenho e produzi relatórios para orientar o treinamento e as melhorias de processo.")],
        [["agile"], L("Worked in Agile teams with QA, analysts and product managers through discovery meetings and Jira.", "Trabajé en equipos Agile con QA, analistas y product managers mediante reuniones de descubrimiento y Jira.", "Trabalhei em equipes Agile com QA, analistas e product managers por meio de reuniões de descoberta e Jira.")]
      ]
    },
    {
      id: "fam", from: 2024.0, to: 2025.0, parallel: true,
      title: L("Editorial & Pedagogical Content Practitioner", "Profesional de contenido editorial y pedagógico", "Profissional de conteúdo editorial e pedagógico"),
      org: L("Fundación Alberto Merani · in parallel", "Fundación Alberto Merani · en paralelo", "Fundación Alberto Merani · em paralelo"),
      dates: "2024 – 2025",
      items: [
        [["docs", "qa"], L("Supported creation, editorial review and quality improvement of educational booklets and teaching guides distributed nationwide.", "Apoyé la creación, la revisión editorial y la mejora de calidad de cartillas educativas y guías docentes distribuidas a nivel nacional.", "Apoiei a criação, a revisão editorial e a melhoria de qualidade de cartilhas educacionais e guias de ensino distribuídos em todo o país.")],
        [["qa", "editing"], L("Checked each publication against the institution’s structure (objectives, introduction, development, activities, assessment) and verified citations, references, headings and formatting.", "Verifiqué cada publicación frente a la estructura de la institución (objetivos, introducción, desarrollo, actividades, evaluación) y comprobé citas, referencias, títulos y formato.", "Verifiquei cada publicação em relação à estrutura da instituição (objetivos, introdução, desenvolvimento, atividades, avaliação) e conferi citações, referências, títulos e formatação.")],
        [["editing"], L("Edited spelling, style and language, applying inclusive, non-sexist language, and reported weekly to the pedagogical coordinator.", "Edité ortografía, estilo y lenguaje aplicando lenguaje inclusivo y no sexista, y reporté semanalmente a la coordinación pedagógica.", "Editei ortografia, estilo e linguagem aplicando linguagem inclusiva e não sexista, e reportei semanalmente à coordenação pedagógica.")]
      ]
    },
    {
      id: "cs", from: 2021.0, to: 2022.0,
      title: L("Customer Service Representative", "Representante de servicio al cliente", "Representante de atendimento ao cliente"),
      org: L("Teleperformance Colombia · global technology client", "Teleperformance Colombia · cliente global de tecnología", "Teleperformance Colômbia · cliente global de tecnologia"),
      dates: "2021 – 2022",
      items: [
        [["payments", "bilingual"], L("Resolved payment issues in English and Spanish, including declines, duplicate charges, refunds, disputes and holds, explaining transaction terms and decline codes in plain language.", "Resolví problemas de pago en inglés y español, incluidos rechazos, cobros duplicados, reembolsos, disputas y retenciones, explicando en lenguaje sencillo los términos de la transacción y los códigos de rechazo.", "Resolvi problemas de pagamento em inglês e espanhol, incluindo recusas, cobranças duplicadas, reembolsos, disputas e retenções, explicando em linguagem simples os termos da transação e os códigos de recusa.")],
        [["payments"], L("Verified customer identity and handled platform fraud alerts; directed customers to their bank when a transaction required it.", "Verifiqué la identidad de los clientes y atendí alertas de fraude de la plataforma; dirigí a los clientes a su banco cuando la transacción lo requería.", "Verifiquei a identidade dos clientes e tratei alertas de fraude da plataforma; encaminhei os clientes ao banco quando a transação exigia.")]
      ]
    }
  ];

  var EDU = [
    { n: L("Law", "Derecho", "Direito"), o: "Universidad Nacional de Colombia", d: "2023 – " },
    { n: L("Bachelor’s in Social Sciences", "Licenciatura en Ciencias Sociales", "Licenciatura em Ciências Sociais"), o: "Universidad La Gran Colombia", d: "2019 – " },
    { n: L("Administrative Management Technician", "Técnico en Gestión Administrativa", "Técnico em Gestão Administrativa"), o: "SENA", d: "2018" }
  ];
  var LANGS = [
    { n: L("English", "Inglés", "Inglês"), lv: L("C1", "C1", "C1"), p: 85 },
    { n: L("Spanish", "Español", "Espanhol"), lv: L("Native", "Nativo", "Nativo"), p: 100 },
    { n: L("Portuguese", "Portugués", "Português"), lv: L("Studying", "En estudio", "Estudando"), p: 35 }
  ];

  /* ---------- Anatomía de un artículo ---------- */
  var ANATOMY = [
    { n: L("Overview", "Resumen", "Visão geral"), d: L("Tells the reader in two sentences what the article covers and who it is for.", "Dice al lector en dos frases de qué trata el artículo y para quién es.", "Diz ao leitor, em duas frases, do que trata o artigo e para quem ele é.") },
    { n: L("Definitions", "Definiciones", "Definições"), d: L("Defines the terms the procedure depends on, so every agent reads them the same way.", "Define los términos de los que depende el procedimiento, para que todos los agentes los lean igual.", "Define os termos dos quais o procedimento depende, para que todos os agentes os leiam da mesma forma.") },
    { n: L("Problem identification", "Identificación del problema", "Identificação do problema"), d: L("Describes the symptoms and checks that confirm the agent is in the right article.", "Describe los síntomas y las comprobaciones que confirman que el agente está en el artículo correcto.", "Descreve os sintomas e as verificações que confirmam que o agente está no artigo certo.") },
    { n: L("Solution", "Solución", "Solução"), d: L("Numbered steps, one action per step, in the order the agent performs them.", "Pasos numerados, una acción por paso, en el orden en que el agente los realiza.", "Passos numerados, uma ação por passo, na ordem em que o agente os executa.") },
    { n: L("Common response", "Respuesta común", "Resposta padrão"), d: L("Wording the agent can adapt when explaining the result to the customer.", "Redacción que el agente puede adaptar para explicar el resultado al cliente.", "Redação que o agente pode adaptar para explicar o resultado ao cliente.") },
    { n: L("FAQ", "Preguntas frecuentes", "Perguntas frequentes"), d: L("Edge cases and the questions that come up after the first reading.", "Casos límite y las preguntas que surgen después de la primera lectura.", "Casos limite e as perguntas que surgem depois da primeira leitura.") },
    { n: L("Related resources", "Recursos relacionados", "Recursos relacionados"), d: L("Links to neighbouring articles, policies and tools.", "Enlaces a artículos, políticas y herramientas relacionados.", "Links para artigos, políticas e ferramentas relacionados.") }
  ];

  /* ---------- Proyectos ---------- */
  var PROJECTS = [
    { t: "Mapa Alejandra", cat: ["learning", "games"], url: "https://laurapatinoj-learning.github.io/mapa-alejandra/", b: L("Open demo", "Abrir demo", "Abrir demo"),
      d: L("My résumé as an interactive game, published on GitHub Pages.", "Mi hoja de vida como juego interactivo, publicada en GitHub Pages.", "Meu currículo como jogo interativo, publicado no GitHub Pages."), tags: ["GitHub Pages", "Gamification"] },
    { t: "Bug Busters", cat: ["learning", "games"], url: "https://bug-buster-game.netlify.app/", b: L("Open site", "Abrir sitio", "Abrir site"),
      d: L("HTML game with no libraries to practice bug reporting and escalation between support tiers.", "Juego en HTML, sin librerías, para practicar el reporte de errores y el escalamiento entre niveles de soporte.", "Jogo em HTML, sem bibliotecas, para praticar o reporte de erros e o escalonamento entre níveis de suporte."), tags: ["HTML · CSS · JS", "Support"] },
    { t: L("Knowledge task simulator", "Simulador de tareas de conocimiento", "Simulador de tarefas de conhecimento"), cat: ["learning", "tools"], url: "",
      d: L("Browser simulator with no server and no real data, to practice knowledge-management tasks without touching production tools.", "Simulador en el navegador, sin servidor y sin datos reales, para practicar tareas de gestión del conocimiento sin tocar las herramientas de producción.", "Simulador no navegador, sem servidor e sem dados reais, para praticar tarefas de gestão do conhecimento sem tocar nas ferramentas de produção."), tags: ["Simulation", "Internal tools"] },
    { t: "Ishango Math", cat: ["learning"], url: "https://ishangomath.netlify.app/", b: L("Open site", "Abrir sitio", "Abrir site"),
      d: L("Interactive web experience built around a Periódico UNAL article on the Ishango bone, with a 3D bone, two reading routes and three languages.", "Experiencia web interactiva construida alrededor de un artículo del Periódico UNAL sobre el hueso de Ishango, con hueso en 3D, dos rutas de lectura y tres idiomas.", "Experiência web interativa construída em torno de um artigo do Periódico UNAL sobre o osso de Ishango, com osso em 3D, duas rotas de leitura e três idiomas."), tags: ["Interactive", "3D", "EN · ES · PT"] },
    { t: L("Obra de Barro · Colombia in the 20th century", "Obra de Barro · Colombia en el siglo XX", "Obra de Barro · Colômbia no século XX"), cat: ["learning"], url: "https://colombia-sigloxx-final.netlify.app/", b: L("Open site", "Abrir sitio", "Abrir site"),
      d: L("Interactive web piece about 20th-century Colombia, designed to be viewed on a phone held sideways.", "Pieza web interactiva sobre la Colombia del siglo XX, pensada para verse en el celular en horizontal.", "Peça web interativa sobre a Colômbia do século XX, pensada para ser vista no celular na horizontal."), tags: ["Mobile-first", "Social Sciences"] },
    { t: L("Criminal procedure study route", "Ruta de estudio de procedimiento penal", "Rota de estudo de processo penal"), cat: ["learning", "tools"], url: "https://penal-duo.netlify.app/", b: L("Open site", "Abrir sitio", "Abrir site"),
      d: L("Guided study app for Colombia’s criminal procedure (Law 906), with short lessons led by a character, practice questions, flashcards and a mock exam.", "App de estudio guiado de procedimiento penal colombiano (Ley 906), con lecciones cortas dirigidas por un personaje, preguntas de práctica, tarjetas y simulacro.", "App de estudo guiado de processo penal colombiano (Lei 906), com lições curtas conduzidas por um personagem, perguntas de prática, flashcards e simulado."), tags: ["Study app", "Law"] },
    { t: "IDONEA", cat: ["learning", "tools"], url: "",
      d: L("Web platform to prepare for Colombia’s bar-readiness exam: question bank, mock exams, flashcards and 3D elements.", "Plataforma web para preparar el Examen de Estado de Idoneidad para Abogados: banco de preguntas, simulacros, tarjetas de estudio y elementos 3D.", "Plataforma web para se preparar para o Exame de Estado de Idoneidade para Advogados da Colômbia: banco de questões, simulados, flashcards e elementos 3D."), tags: ["Study platform", "3D"] },
    { t: "Constituyente 91", cat: ["learning", "games"], url: "",
      d: L("8-bit gamified game developed as my thesis for the Social Sciences degree.", "Juego gamificado en estilo 8-bit, desarrollado como trabajo de grado de la Licenciatura en Ciencias Sociales.", "Jogo gamificado em estilo 8-bit, desenvolvido como trabalho de conclusão da Licenciatura em Ciências Sociais."), tags: ["8-bit", "Social Sciences"] },
    { t: "Puente USP–UFPE", cat: ["games"], url: "",
      d: L("Isometric web management game between the Universidade de São Paulo and the Universidade Federal de Pernambuco.", "Juego web isométrico de gestión entre la Universidade de São Paulo y la Universidade Federal de Pernambuco.", "Jogo web isométrico de gestão entre a Universidade de São Paulo e a Universidade Federal de Pernambuco."), tags: ["Isometric", "Management game"] },
    { t: "Cárcel y Fábrica", cat: ["learning", "games"], url: "",
      d: L("Board game from my instructional design portfolio.", "Juego de mesa de mi portafolio de diseño instruccional.", "Jogo de tabuleiro do meu portfólio de design instrucional."), tags: ["Board game", "Law"] },
    { t: L("Booklet: Derechos Reales", "Cartilla: Derechos Reales", "Cartilha: Derechos Reales"), cat: ["learning"], url: "",
      d: L("Instructional study booklet on property rights, written and laid out by me.", "Cartilla instruccional de estudio sobre derechos reales, escrita y diagramada por mí.", "Cartilha instrucional de estudo sobre direitos reais, escrita e diagramada por mim."), tags: ["Editorial design", "Law"] },
    { t: L("TV interface redesign", "Rediseño de la interfaz de un televisor", "Redesenho da interface de uma TV"), cat: ["tools"], url: "",
      d: L("Personal project: new interface experience for a 4K TV with built-in AI functions.", "Proyecto personal: nueva experiencia de interfaz para un televisor 4K, con funciones de IA integradas.", "Projeto pessoal: nova experiência de interface para uma TV 4K, com funções de IA integradas."), tags: ["UX/UI", "AI"] }
  ];


  var VIDEOS = [
    { id: "intro", t: L("Title reel", "Presentación animada", "Abertura animada"), d: L("Kinetic type over the cover illustration: name, role and focus areas.", "Tipografía en movimiento sobre la ilustración de portada: nombre, cargo y áreas de enfoque.", "Tipografia em movimento sobre a ilustração de capa: nome, cargo e áreas de foco."), tags: ["Remotion", "Kinetic type", "8 s"] },
    { id: "api-flow", t: L("Anatomy of a card payment", "Anatomía de un pago con tarjeta", "Anatomia de um pagamento com cartão"), d: L("Request, response and status code for create, confirm, decline and refund, taken from the guide.", "Solicitud, respuesta y código de estado al crear, confirmar, rechazar y reembolsar, tomados de la guía.", "Requisição, resposta e código de status ao criar, confirmar, recusar e reembolsar, tirados do guia."), tags: ["Remotion", "API", "12 s"] },
    { id: "cv-reel", t: L("Résumé in motion", "Hoja de vida en movimiento", "Currículo em movimento"), d: L("Counters, career timeline and tools, animated from the résumé data.", "Contadores, línea de tiempo profesional y herramientas, animados a partir de los datos de la hoja de vida.", "Contadores, linha do tempo profissional e ferramentas, animados a partir dos dados do currículo."), tags: ["Remotion", "Data", "10 s"] }
  ];
  /* ---------- Guía de Stripe ---------- */
  var G = {};
  G.steps = [
    { id: "overview", n: L("Overview", "Resumen", "Visão geral") },
    { id: "setup", n: L("Setup and authentication", "Preparación y autenticación", "Preparação e autenticação") },
    { id: "create", n: L("Create a PaymentIntent", "Crear un PaymentIntent", "Criar um PaymentIntent") },
    { id: "confirm", n: L("Confirm the payment", "Confirmar el pago", "Confirmar o pagamento") },
    { id: "decline", n: L("Handle declines", "Manejar rechazos", "Tratar recusas") },
    { id: "refund", n: L("Refund", "Reembolsar", "Reembolsar") },
    { id: "idem", n: L("Idempotency and retries", "Idempotencia y reintentos", "Idempotência e novas tentativas") },
    { id: "trouble", n: L("Troubleshooting", "Solución de problemas", "Solução de problemas") }
  ];

  G.overview = {
    lead: L("This guide takes a card payment through the Stripe API from the first request to a refund, and shows how to read the errors you meet on the way. It is written for developers and technical support analysts who integrate or troubleshoot card payments in Stripe’s sandbox and know the basics of REST and JSON.",
      "Esta guía lleva un pago con tarjeta por la API de Stripe desde la primera solicitud hasta un reembolso, y muestra cómo leer los errores que aparecen en el camino. Está escrita para desarrolladores y analistas de soporte técnico que integran o diagnostican pagos con tarjeta en el sandbox de Stripe y conocen lo básico de REST y JSON.",
      "Este guia leva um pagamento com cartão pela API da Stripe, da primeira requisição até um reembolso, e mostra como ler os erros que aparecem no caminho. Foi escrito para desenvolvedores e analistas de suporte técnico que integram ou diagnosticam pagamentos com cartão no sandbox da Stripe e conhecem o básico de REST e JSON."),
    tasksTitle: L("You will complete six tasks", "Completarás seis tareas", "Você vai concluir seis tarefas"),
    tasks: [
      ["setup", L("Authenticate a request.", "Autenticar una solicitud.", "Autenticar uma requisição.")],
      ["create", L("Create a PaymentIntent.", "Crear un PaymentIntent.", "Criar um PaymentIntent.")],
      ["confirm", L("Confirm it with a test payment method.", "Confirmarlo con un método de pago de prueba.", "Confirmá-lo com um método de pagamento de teste.")],
      ["decline", L("Simulate a declined payment and read the error.", "Simular un pago rechazado y leer el error.", "Simular um pagamento recusado e ler o erro.")],
      ["refund", L("Refund a successful payment.", "Reembolsar un pago exitoso.", "Reembolsar um pagamento bem-sucedido.")],
      ["idem", L("Retry a request safely with an idempotency key.", "Reintentar una solicitud de forma segura con una clave de idempotencia.", "Repetir uma requisição com segurança usando uma chave de idempotência.")]
    ],
    note: L("Every request uses sandbox (test mode) values, so no real funds move.", "Todas las solicitudes usan valores de sandbox (modo de prueba), así que no se mueven fondos reales.", "Todas as requisições usam valores de sandbox (modo de teste), então nenhum dinheiro real é movimentado.")
  };

  G.setup = {
    before: L("Before you begin", "Antes de empezar", "Antes de começar"),
    list: [
      L("Create a Stripe account and switch to a sandbox (test mode). Sandbox transactions simulate payments and do not move funds.", "Crea una cuenta de Stripe y cambia a un sandbox (modo de prueba). Las transacciones del sandbox simulan pagos y no mueven fondos.", "Crie uma conta na Stripe e mude para um sandbox (modo de teste). As transações do sandbox simulam pagamentos e não movimentam dinheiro."),
      L("In the Dashboard, copy your test secret key. It starts with sk_test_.", "En el Dashboard, copia tu clave secreta de prueba. Empieza por sk_test_.", "No Dashboard, copie sua chave secreta de teste. Ela começa com sk_test_."),
      L("In Postman, create a collection with two variables: base_url = https://api.stripe.com and secret_key = your test key. Keep the key in a variable, never in the request URL or in shared files.", "En Postman, crea una colección con dos variables: base_url = https://api.stripe.com y secret_key = tu clave de prueba. Guarda la clave en una variable, nunca en la URL de la solicitud ni en archivos compartidos.", "No Postman, crie uma coleção com duas variáveis: base_url = https://api.stripe.com e secret_key = sua chave de teste. Guarde a chave em uma variável, nunca na URL da requisição nem em arquivos compartilhados."),
      L("Use form-encoded bodies. API v1 requests are sent as application/x-www-form-urlencoded and responses come back as JSON. In Postman choose Body > x-www-form-urlencoded, not raw JSON.", "Usa cuerpos codificados como formulario. Las solicitudes de la API v1 se envían como application/x-www-form-urlencoded y las respuestas llegan en JSON. En Postman elige Body > x-www-form-urlencoded, no JSON sin procesar.", "Use corpos codificados como formulário. As requisições da API v1 são enviadas como application/x-www-form-urlencoded e as respostas voltam em JSON. No Postman escolha Body > x-www-form-urlencoded, não JSON bruto.")
    ],
    authTitle: L("Authentication", "Autenticación", "Autenticação"),
    auth: L("Stripe authenticates every request with HTTP Basic Auth. Send your secret key as the username and leave the password empty. All requests must use HTTPS: calls over plain HTTP fail, and so do requests without authentication. In Postman, open the Authorization tab, choose Basic Auth, enter {{secret_key}} as the username and leave the password blank. As an alternative, send the header Authorization: Bearer {{secret_key}}.",
      "Stripe autentica cada solicitud con HTTP Basic Auth. Envía tu clave secreta como nombre de usuario y deja la contraseña vacía. Todas las solicitudes deben usar HTTPS: las llamadas por HTTP simple fallan, igual que las solicitudes sin autenticación. En Postman, abre la pestaña Authorization, elige Basic Auth, escribe {{secret_key}} como usuario y deja la contraseña en blanco. Como alternativa, envía el encabezado Authorization: Bearer {{secret_key}}.",
      "A Stripe autentica cada requisição com HTTP Basic Auth. Envie sua chave secreta como nome de usuário e deixe a senha vazia. Todas as requisições devem usar HTTPS: chamadas por HTTP simples falham, assim como requisições sem autenticação. No Postman, abra a aba Authorization, escolha Basic Auth, informe {{secret_key}} como usuário e deixe a senha em branco. Como alternativa, envie o cabeçalho Authorization: Bearer {{secret_key}}."),
    keysTitle: L("Which key goes where?", "¿Qué clave va dónde?", "Qual chave vai onde?"),
    keys: [
      { k: "sk_test_", ok: true, n: L("Sandbox secret key", "Clave secreta de sandbox", "Chave secreta de sandbox"), d: L("Unrestricted access to its sandbox. Use it for everything in this guide.", "Acceso sin restricciones a su sandbox. Úsala para todo en esta guía.", "Acesso irrestrito ao seu sandbox. Use-a para tudo neste guia.") },
      { k: "sk_live_", ok: false, n: L("Live secret key", "Clave secreta en vivo", "Chave secreta de produção"), d: L("Access to all Stripe API resources. Never use it while testing.", "Acceso a todos los recursos de la API de Stripe. Nunca la uses mientras pruebas.", "Acesso a todos os recursos da API da Stripe. Nunca a use durante os testes.") },
      { k: "rk_live_", ok: false, n: L("Restricted live key", "Clave en vivo restringida", "Chave de produção restrita"), d: L("Limited to the permissions you choose. Stripe recommends it for live mode.", "Limitada a los permisos que elijas. Stripe la recomienda para el modo en vivo.", "Limitada às permissões que você escolher. A Stripe a recomenda para o modo de produção.") }
    ],
    safetyTitle: L("Key safety rules", "Reglas de seguridad de claves", "Regras de segurança das chaves"),
    safety: [
      L("Never embed a secret or restricted key in source code or client-side applications. Use a secrets vault or environment variables.", "Nunca incrustes una clave secreta o restringida en el código fuente ni en aplicaciones del lado del cliente. Usa un gestor de secretos o variables de entorno.", "Nunca incorpore uma chave secreta ou restrita no código-fonte nem em aplicações do lado do cliente. Use um cofre de segredos ou variáveis de ambiente."),
      L("In Postman, keep the key in a variable and remove it before you export or share a collection.", "En Postman, guarda la clave en una variable y quítala antes de exportar o compartir una colección.", "No Postman, guarde a chave em uma variável e remova-a antes de exportar ou compartilhar uma coleção."),
      L("A 401 response means no valid API key was provided.", "Una respuesta 401 significa que no se envió una clave de API válida.", "Uma resposta 401 significa que nenhuma chave de API válida foi enviada.")
    ],
    table: [
      [L("Base URL", "URL base", "URL base"), "https://api.stripe.com"],
      [L("API version namespace", "Espacio de nombres de la versión de API", "Namespace da versão da API"), "/v1"],
      [L("Request encoding", "Codificación de la solicitud", "Codificação da requisição"), "application/x-www-form-urlencoded"],
      [L("Response encoding", "Codificación de la respuesta", "Codificação da resposta"), "JSON"]
    ]
  };

  G.create = {
    lead: L("A PaymentIntent tracks one payment from creation to completion. Create it first, then attach a payment method and confirm it.", "Un PaymentIntent sigue un pago desde su creación hasta que se completa. Créalo primero, luego adjunta un método de pago y confírmalo.", "Um PaymentIntent acompanha um pagamento da criação até a conclusão. Crie-o primeiro, depois anexe um método de pagamento e confirme."),
    params: [
      ["amount", "integer", true, L("Amount to collect, in the smallest currency unit. 2000 is $20.00 USD. The minimum is $0.50 USD; up to eight digits are supported.", "Monto a cobrar, en la unidad más pequeña de la moneda. 2000 son 20,00 USD. El mínimo es 0,50 USD; se admiten hasta ocho dígitos.", "Valor a cobrar, na menor unidade da moeda. 2000 equivale a 20,00 USD. O mínimo é 0,50 USD; são aceitos até oito dígitos.")],
      ["currency", "string", true, L("Three-letter ISO currency code, lowercase, for example usd.", "Código ISO de moneda de tres letras, en minúsculas, por ejemplo usd.", "Código ISO de moeda de três letras, em minúsculas, por exemplo usd.")],
      ["automatic_payment_methods[enabled]", "boolean", false, L("Accepts the payment methods you enabled in the Dashboard that are compatible with the other parameters.", "Acepta los métodos de pago que habilitaste en el Dashboard y que son compatibles con los demás parámetros.", "Aceita os métodos de pagamento que você ativou no Dashboard e que são compatíveis com os demais parâmetros.")],
      ["confirm", "boolean", false, L("Defaults to false. Set to true to create and confirm in one call.", "Por defecto es false. Ponlo en true para crear y confirmar en una sola llamada.", "O padrão é false. Defina como true para criar e confirmar em uma só chamada.")],
      ["capture_method", "enum", false, L("automatic_async (default), automatic or manual. With manual, the funds are held and captured later.", "automatic_async (por defecto), automatic o manual. Con manual, los fondos se retienen y se capturan después.", "automatic_async (padrão), automatic ou manual. Com manual, os fundos ficam retidos e são capturados depois.")],
      ["description", "string", false, L("Free text, often shown to users.", "Texto libre, a menudo visible para los usuarios.", "Texto livre, muitas vezes exibido aos usuários.")],
      ["metadata", "map", false, L("Key-value pairs for your own data, such as your order ID.", "Pares clave-valor para tus propios datos, como el ID de tu pedido.", "Pares chave-valor para seus próprios dados, como o ID do seu pedido.")]
    ],
    th: [L("Parameter", "Parámetro", "Parâmetro"), L("Type", "Tipo", "Tipo"), L("Required", "Obligatorio", "Obrigatório"), L("Description", "Descripción", "Descrição")],
    yes: L("Yes", "Sí", "Sim"), no: L("No", "No", "Não"),
    convTitle: L("Try the amount parameter", "Prueba el parámetro amount", "Teste o parâmetro amount"),
    convLabel: L("Amount in dollars", "Monto en dólares", "Valor em dólares"),
    convOut: L("Send amount={c}, the value in cents.", "Envía amount={c}, el valor en centavos.", "Envie amount={c}, o valor em centavos."),
    read: L("How to read the response", "Cómo leer la respuesta", "Como ler a resposta"),
    readList: [
      L("status is requires_payment_method because no payment method is attached yet.", "status es requires_payment_method porque aún no hay un método de pago adjunto.", "status é requires_payment_method porque ainda não há método de pagamento anexado."),
      L("latest_charge stays null until a confirmation is attempted.", "latest_charge queda en null hasta que se intenta una confirmación.", "latest_charge permanece null até que uma confirmação seja tentada."),
      L("livemode is false in the sandbox.", "livemode es false en el sandbox.", "livemode é false no sandbox."),
      L("client_secret must not be stored, logged or shown to anyone except the customer.", "client_secret no debe guardarse, registrarse ni mostrarse a nadie salvo al cliente.", "client_secret não deve ser armazenado, registrado nem exibido a ninguém além do cliente.")
    ],
    save: L("Save the ID for the next request. In the Postman Tests tab:", "Guarda el ID para la siguiente solicitud. En la pestaña Tests de Postman:", "Guarde o ID para a próxima requisição. Na aba Tests do Postman:"),
    req: L("Request", "Solicitud", "Requisição"), res: L("Response (abridged)", "Respuesta (abreviada)", "Resposta (resumida)")
  };

  G.confirm = {
    lead: L("Confirming tells Stripe the customer intends to pay with the attached payment method, and Stripe attempts the payment. Use pm_card_visa, Stripe’s test PaymentMethod for the Visa test card 4242 4242 4242 4242.",
      "Confirmar le dice a Stripe que el cliente quiere pagar con el método de pago adjunto, y Stripe intenta el pago. Usa pm_card_visa, el PaymentMethod de prueba de Stripe para la tarjeta Visa de prueba 4242 4242 4242 4242.",
      "Confirmar informa à Stripe que o cliente pretende pagar com o método de pagamento anexado, e a Stripe tenta o pagamento. Use pm_card_visa, o PaymentMethod de teste da Stripe para o cartão Visa de teste 4242 4242 4242 4242."),
    params: [
      ["payment_method", L("Yes (in this flow)", "Sí (en este flujo)", "Sim (neste fluxo)"), L("ID of the PaymentMethod to attach. Use pm_card_visa.", "ID del PaymentMethod que se adjunta. Usa pm_card_visa.", "ID do PaymentMethod a anexar. Use pm_card_visa.")],
      ["return_url", L("No", "No", "Não"), L("Where to send the customer after they authenticate or cancel on a redirect-based method. Stripe’s own example includes it, so this guide does too.", "Adónde enviar al cliente después de autenticarse o cancelar en un método con redirección. El ejemplo de Stripe lo incluye, así que esta guía también.", "Para onde enviar o cliente depois de se autenticar ou cancelar em um método com redirecionamento. O exemplo da própria Stripe o inclui, então este guia também.")],
      ["capture_method", L("No", "No", "Não"), L("Overrides when the funds are captured.", "Sustituye el momento en que se capturan los fondos.", "Substitui o momento em que os fundos são capturados.")],
      ["error_on_requires_action", L("No", "No", "Não"), L("If true, the attempt fails instead of moving to requires_action.", "Si es true, el intento falla en lugar de pasar a requires_action.", "Se true, a tentativa falha em vez de passar para requires_action.")]
    ],
    th: [L("Parameter", "Parámetro", "Parâmetro"), L("Required", "Obligatorio", "Obrigatório"), L("Description", "Descripción", "Descrição")],
    simulate: L("Confirm with pm_card_visa", "Confirmar con pm_card_visa", "Confirmar com pm_card_visa"),
    statusTitle: L("What each status means", "Qué significa cada estado", "O que cada status significa"),
    th2: [L("Status", "Estado", "Status"), L("Meaning", "Significado", "Significado"), L("What to do", "Qué hacer", "O que fazer")],
    statuses: [
      ["requires_payment_method", L("No payment method is attached, or the last attempt failed.", "No hay un método de pago adjunto, o el último intento falló.", "Não há método de pagamento anexado, ou a última tentativa falhou."), L("Attach a new payment method and confirm again.", "Adjunta un nuevo método de pago y confirma de nuevo.", "Anexe um novo método de pagamento e confirme novamente.")],
      ["requires_confirmation", L("The PaymentIntent needs confirmation.", "El PaymentIntent necesita confirmación.", "O PaymentIntent precisa de confirmação."), L("Send the confirm request.", "Envía la solicitud de confirmación.", "Envie a requisição de confirmação.")],
      ["requires_action", L("The customer must do something, such as authenticate.", "El cliente debe hacer algo, como autenticarse.", "O cliente precisa fazer algo, como se autenticar."), L("Handle next_action.", "Gestiona next_action.", "Trate o next_action.")],
      ["processing", L("The payment is being processed.", "El pago se está procesando.", "O pagamento está sendo processado."), L("Wait, then retrieve the PaymentIntent.", "Espera y luego consulta el PaymentIntent.", "Aguarde e depois consulte o PaymentIntent.")],
      ["requires_capture", L("Confirmed, with funds held (capture_method=manual).", "Confirmado, con fondos retenidos (capture_method=manual).", "Confirmado, com fundos retidos (capture_method=manual)."), L("Capture the funds.", "Captura los fondos.", "Capture os fundos.")],
      ["succeeded", L("The payment completed.", "El pago se completó.", "O pagamento foi concluído."), L("Fulfil the order.", "Cumple el pedido.", "Atenda o pedido.")],
      ["canceled", L("The PaymentIntent was canceled.", "El PaymentIntent se canceló.", "O PaymentIntent foi cancelado."), L("Create a new PaymentIntent.", "Crea un nuevo PaymentIntent.", "Crie um novo PaymentIntent.")]
    ],
    outcomes: L("Two outcomes to know: a failed attempt returns the PaymentIntent to requires_payment_method, and once the confirmation limit is reached, further calls move it to canceled.", "Dos resultados que conviene conocer: un intento fallido devuelve el PaymentIntent a requires_payment_method, y al alcanzar el límite de confirmaciones, las llamadas siguientes lo pasan a canceled.", "Dois resultados que convém conhecer: uma tentativa que falha devolve o PaymentIntent a requires_payment_method, e ao atingir o limite de confirmações, as chamadas seguintes o movem para canceled."),
    save: L("Save latest_charge for the refund step:", "Guarda latest_charge para el paso del reembolso:", "Guarde latest_charge para o passo do reembolso:")
  };

  G.decline = {
    lead: L("Stripe provides test payment methods that make the issuer decline a payment on purpose, so you can test your error handling without a real card. Create a new PaymentIntent, then confirm it with one of these payment_method values instead of pm_card_visa.",
      "Stripe ofrece métodos de pago de prueba que hacen que el emisor rechace un pago a propósito, para que pruebes el manejo de errores sin una tarjeta real. Crea un nuevo PaymentIntent y confírmalo con uno de estos valores de payment_method en lugar de pm_card_visa.",
      "A Stripe oferece métodos de pagamento de teste que fazem o emissor recusar um pagamento de propósito, para que você teste o tratamento de erros sem um cartão real. Crie um novo PaymentIntent e confirme-o com um destes valores de payment_method em vez de pm_card_visa."),
    pick: L("Pick a scenario", "Elige un escenario", "Escolha um cenário"),
    cases: [
      { id: "generic", n: L("Generic decline", "Rechazo genérico", "Recusa genérica"), pm: "pm_card_visa_chargeDeclined", card: "4000 0000 0000 0002", code: "card_declined", dc: "generic_decline", msg: "Your card was declined.",
        d: L("Declined for an unknown reason, or blocked by Stripe Radar or Adaptive Acceptance.", "Rechazado por un motivo desconocido, o bloqueado por Stripe Radar o Adaptive Acceptance.", "Recusado por motivo desconhecido, ou bloqueado pelo Stripe Radar ou Adaptive Acceptance."),
        next: L("The customer contacts their card issuer.", "El cliente contacta a su emisor de tarjeta.", "O cliente entra em contato com o emissor do cartão.") },
      { id: "funds", n: L("Insufficient funds", "Fondos insuficientes", "Saldo insuficiente"), pm: "pm_card_visa_chargeDeclinedInsufficientFunds", card: "4000 0000 0000 9995", code: "card_declined", dc: "insufficient_funds", msg: "Your card has insufficient funds.",
        d: L("The card has insufficient funds to complete the purchase.", "La tarjeta no tiene fondos suficientes para completar la compra.", "O cartão não tem saldo suficiente para concluir a compra."),
        next: L("The customer uses another payment method.", "El cliente usa otro método de pago.", "O cliente usa outro método de pagamento.") },
      { id: "lost", n: L("Lost card", "Tarjeta perdida", "Cartão perdido"), pm: "pm_card_visa_chargeDeclinedLostCard", card: "4000 0000 0000 9987", code: "card_declined", dc: "lost_card", msg: "Your card was declined.",
        d: L("The card is reported lost.", "La tarjeta está reportada como perdida.", "O cartão está reportado como perdido."),
        next: L("Don’t tell the customer the specific reason. Show the same message as for generic_decline.", "No le digas al cliente el motivo específico. Muestra el mismo mensaje que para generic_decline.", "Não diga ao cliente o motivo específico. Mostre a mesma mensagem de generic_decline.") },
      { id: "stolen", n: L("Stolen card", "Tarjeta robada", "Cartão roubado"), pm: "pm_card_visa_chargeDeclinedStolenCard", card: "4000 0000 0000 9979", code: "card_declined", dc: "stolen_card", msg: "Your card was declined.",
        d: L("The card is reported stolen.", "La tarjeta está reportada como robada.", "O cartão está reportado como roubado."),
        next: L("Don’t tell the customer the specific reason. Show the same message as for generic_decline.", "No le digas al cliente el motivo específico. Muestra el mismo mensaje que para generic_decline.", "Não diga ao cliente o motivo específico. Mostre a mesma mensagem de generic_decline.") },
      { id: "expired", n: L("Expired card", "Tarjeta vencida", "Cartão vencido"), pm: "pm_card_chargeDeclinedExpiredCard", card: "4000 0000 0000 0069", code: "expired_card", dc: null, msg: "Your card has expired.",
        d: L("The card has expired.", "La tarjeta está vencida.", "O cartão está vencido."),
        next: L("The customer uses another card.", "El cliente usa otra tarjeta.", "O cliente usa outro cartão.") },
      { id: "cvc", n: L("Incorrect CVC", "CVC incorrecto", "CVC incorreto"), pm: "pm_card_chargeDeclinedIncorrectCvc", card: "4000 0000 0000 0127", code: "incorrect_cvc", dc: null, msg: "Your card’s security code is incorrect.",
        d: L("The CVC is incorrect.", "El CVC es incorrecto.", "O CVC está incorreto."),
        next: L("The customer retries with the correct CVC.", "El cliente reintenta con el CVC correcto.", "O cliente tenta novamente com o CVC correto.") },
      { id: "proc", n: L("Processing error", "Error de procesamiento", "Erro de processamento"), pm: "pm_card_chargeDeclinedProcessingError", card: "4000 0000 0000 0119", code: "processing_error", dc: null, msg: "An error occurred while processing your card. Try again in a little bit.",
        d: L("An error occurred while processing the card.", "Ocurrió un error al procesar la tarjeta.", "Ocorreu um erro ao processar o cartão."),
        next: L("Ask the customer to try again. If it still fails, the customer contacts the issuer.", "Pide al cliente que lo intente de nuevo. Si sigue fallando, el cliente contacta al emisor.", "Peça ao cliente que tente novamente. Se continuar falhando, o cliente entra em contato com o emissor.") },
      { id: "velocity", n: L("Velocity limit exceeded", "Límite de velocidad excedido", "Limite de velocidade excedido"), pm: "pm_card_visa_chargeDeclinedVelocityLimitExceeded", card: "4000 0000 0000 6975", code: "card_declined", dc: "card_velocity_exceeded", msg: "Your card was declined.",
        d: L("The customer exceeded the balance, credit limit or transaction amount limit on the card.", "El cliente superó el saldo, el límite de crédito o el límite de monto por transacción de la tarjeta.", "O cliente excedeu o saldo, o limite de crédito ou o limite de valor por transação do cartão."),
        next: L("The customer contacts their card issuer.", "El cliente contacta a su emisor de tarjeta.", "O cliente entra em contato com o emissor do cartão.") }
    ],
    http402: L("A declined card returns HTTP 402 Request Failed: the parameters were valid, but the request failed.", "Una tarjeta rechazada devuelve HTTP 402 Request Failed: los parámetros eran válidos, pero la solicitud falló.", "Um cartão recusado retorna HTTP 402 Request Failed: os parâmetros eram válidos, mas a requisição falhou."),
    method: L("Test PaymentMethod", "PaymentMethod de prueba", "PaymentMethod de teste"),
    cardNo: L("Test card number", "Número de tarjeta de prueba", "Número do cartão de teste"),
    nextLabel: L("Next step", "Siguiente paso", "Próximo passo"),
    run: L("Confirm payment", "Confirmar pago", "Confirmar pagamento"),
    order: L("Read the error from the most general field to the most specific", "Lee el error del campo más general al más específico", "Leia o erro do campo mais geral ao mais específico"),
    orderList: [
      L("type gives you the category. card_error means the payment itself failed.", "type te da la categoría. card_error significa que el pago en sí falló.", "type dá a categoria. card_error significa que o próprio pagamento falhou."),
      L("code names the error, for example card_declined.", "code nombra el error, por ejemplo card_declined.", "code nomeia o erro, por exemplo card_declined."),
      L("decline_code gives Stripe’s reason when the issuer declined the card. It is more specific than the issuer’s own code.", "decline_code da el motivo de Stripe cuando el emisor rechazó la tarjeta. Es más específico que el código del propio emisor.", "decline_code dá o motivo da Stripe quando o emissor recusou o cartão. É mais específico que o código do próprio emissor."),
      L("message is readable text. Use code and decline_code in your logic, not the message.", "message es texto legible. Usa code y decline_code en tu lógica, no el mensaje.", "message é texto legível. Use code e decline_code na sua lógica, não a mensagem.")
    ],
    after: L("After the failed attempt, the PaymentIntent returns to requires_payment_method and last_payment_error holds the error.", "Tras el intento fallido, el PaymentIntent vuelve a requires_payment_method y last_payment_error guarda el error.", "Depois da tentativa que falhou, o PaymentIntent volta a requires_payment_method e last_payment_error guarda o erro.")
  };

  G.refund = {
    lead: L("A refund returns funds to the card that was originally charged. Use the PaymentIntent from a successful payment; refunding the PaymentIntent is the same as refunding its underlying charge. You can refund part of a payment, more than once, until the full amount is refunded.",
      "Un reembolso devuelve fondos a la tarjeta que se cobró originalmente. Usa el PaymentIntent de un pago exitoso; reembolsar el PaymentIntent equivale a reembolsar el cargo subyacente. Puedes reembolsar una parte del pago, más de una vez, hasta reembolsar el monto total.",
      "Um reembolso devolve fundos ao cartão que foi cobrado originalmente. Use o PaymentIntent de um pagamento bem-sucedido; reembolsar o PaymentIntent equivale a reembolsar a cobrança subjacente. Você pode reembolsar parte do pagamento, mais de uma vez, até que o valor total seja reembolsado."),
    params: [
      ["payment_intent", L("One of payment_intent or charge", "Uno de payment_intent o charge", "Um entre payment_intent ou charge"), L("ID of the PaymentIntent to refund.", "ID del PaymentIntent que se reembolsa.", "ID do PaymentIntent a reembolsar.")],
      ["charge", L("One of payment_intent or charge", "Uno de payment_intent o charge", "Um entre payment_intent ou charge"), L("ID of the charge to refund.", "ID del cargo que se reembolsa.", "ID da cobrança a reembolsar.")],
      ["amount", L("No", "No", "Não"), L("Amount to refund, in the smallest currency unit. Omit it to refund the full remaining amount. It cannot exceed what is left to refund.", "Monto a reembolsar, en la unidad más pequeña de la moneda. Omítelo para reembolsar todo el monto restante. No puede superar lo que queda por reembolsar.", "Valor a reembolsar, na menor unidade da moeda. Omita-o para reembolsar todo o valor restante. Não pode exceder o que resta a reembolsar.")],
      ["reason", L("No", "No", "Não"), L("duplicate, fraudulent or requested_by_customer.", "duplicate, fraudulent o requested_by_customer.", "duplicate, fraudulent ou requested_by_customer.")],
      ["metadata", L("No", "No", "Não"), L("Key-value pairs for your own data.", "Pares clave-valor para tus propios datos.", "Pares chave-valor para seus próprios dados.")]
    ],
    th: [L("Parameter", "Parámetro", "Parâmetro"), L("Required", "Obligatorio", "Obrigatório"), L("Description", "Descripción", "Descrição")],
    calcTitle: L("Try a partial refund on a $20.00 payment", "Prueba un reembolso parcial en un pago de 20,00 USD", "Teste um reembolso parcial em um pagamento de 20,00 USD"),
    amount: L("Amount to refund", "Monto a reembolsar", "Valor a reembolsar"),
    remaining: L("Left to refund", "Queda por reembolsar", "Resta a reembolsar"),
    refundBtn: L("Create refund", "Crear reembolso", "Criar reembolso"),
    reset: L("Start over", "Empezar de nuevo", "Recomeçar"),
    history: L("Refunds created", "Reembolsos creados", "Reembolsos criados"),
    fully: L("Fully refunded. Another refund request would fail because there is nothing left to refund.", "Reembolsado por completo. Otra solicitud de reembolso fallaría porque no queda nada por reembolsar.", "Totalmente reembolsado. Outra requisição de reembolso falharia porque não há mais nada a reembolsar."),
    rules: [
      L("The refund fails if the payment is already fully refunded, or if you ask for more than what is left.", "El reembolso falla si el pago ya está reembolsado por completo, o si pides más de lo que queda.", "O reembolso falha se o pagamento já estiver totalmente reembolsado, ou se você pedir mais do que resta."),
      L("Refunds use your available Stripe balance, not your pending balance. For card payments, if the available balance is too low, Stripe holds the refund as pending until the balance is sufficient.", "Los reembolsos usan tu saldo disponible de Stripe, no tu saldo pendiente. En pagos con tarjeta, si el saldo disponible es bajo, Stripe retiene el reembolso como pendiente hasta que el saldo sea suficiente.", "Os reembolsos usam seu saldo disponível na Stripe, não o saldo pendente. Em pagamentos com cartão, se o saldo disponível for baixo, a Stripe mantém o reembolso como pendente até que o saldo seja suficiente."),
      L("Stripe’s processing fees from the original transaction aren’t returned.", "Las comisiones de procesamiento de Stripe de la transacción original no se devuelven.", "As taxas de processamento da Stripe da transação original não são devolvidas.")
    ]
  };

  G.idem = {
    lead: L("A network error can leave you not knowing whether Stripe received your request. An idempotency key lets you send the same request again without creating a second payment or a second refund. Add the Idempotency-Key header to every API v1 POST request.",
      "Un error de red puede dejarte sin saber si Stripe recibió tu solicitud. Una clave de idempotencia te permite enviar la misma solicitud otra vez sin crear un segundo pago ni un segundo reembolso. Agrega el encabezado Idempotency-Key a cada solicitud POST de la API v1.",
      "Um erro de rede pode deixar você sem saber se a Stripe recebeu sua requisição. Uma chave de idempotência permite enviar a mesma requisição de novo sem criar um segundo pagamento nem um segundo reembolso. Adicione o cabeçalho Idempotency-Key a cada requisição POST da API v1."),
    demoTitle: L("Try it: send the same request twice", "Pruébalo: envía la misma solicitud dos veces", "Teste: envie a mesma requisição duas vezes"),
    key: L("Idempotency-Key", "Idempotency-Key", "Idempotency-Key"),
    amountLbl: L("amount (cents)", "amount (centavos)", "amount (centavos)"),
    send: L("Send request", "Enviar solicitud", "Enviar requisição"),
    newKey: L("New key", "Clave nueva", "Nova chave"),
    log: L("Log", "Registro", "Registro"),
    first: L("First request with this key: Stripe runs it and saves the response.", "Primera solicitud con esta clave: Stripe la ejecuta y guarda la respuesta.", "Primeira requisição com esta chave: a Stripe a executa e guarda a resposta."),
    replay: L("Same key and same parameters: Stripe returns the saved response and adds Idempotent-Replayed: true. No second PaymentIntent is created.", "Misma clave y mismos parámetros: Stripe devuelve la respuesta guardada y añade Idempotent-Replayed: true. No se crea un segundo PaymentIntent.", "Mesma chave e mesmos parâmetros: a Stripe devolve a resposta guardada e adiciona Idempotent-Replayed: true. Nenhum segundo PaymentIntent é criado."),
    mismatch: L("Same key, different parameters: Stripe returns an error because the request does not match the original.", "Misma clave, parámetros distintos: Stripe devuelve un error porque la solicitud no coincide con la original.", "Mesma chave, parâmetros diferentes: a Stripe retorna um erro porque a requisição não corresponde à original."),
    behavesTitle: L("How it behaves", "Cómo se comporta", "Como se comporta"),
    behaves: [
      L("Stripe saves the status code and body of the first request made with a key, once the endpoint starts executing. A retry with the same key returns that saved response, including a 500 error. A replayed response carries the header Idempotent-Replayed: true.", "Stripe guarda el código de estado y el cuerpo de la primera solicitud hecha con una clave, una vez que el endpoint empieza a ejecutarse. Un reintento con la misma clave devuelve esa respuesta guardada, incluso un error 500. Una respuesta repetida lleva el encabezado Idempotent-Replayed: true.", "A Stripe guarda o código de status e o corpo da primeira requisição feita com uma chave, assim que o endpoint começa a ser executado. Uma nova tentativa com a mesma chave devolve essa resposta guardada, inclusive um erro 500. Uma resposta repetida leva o cabeçalho Idempotent-Replayed: true."),
      L("Requests that fail before execution begins, such as invalid parameters or an invalid API key, are not saved. Fix the error and retry.", "Las solicitudes que fallan antes de empezar a ejecutarse, como parámetros no válidos o una clave de API no válida, no se guardan. Corrige el error y reintenta.", "Requisições que falham antes de a execução começar, como parâmetros inválidos ou uma chave de API inválida, não são guardadas. Corrija o erro e tente novamente."),
      L("Reusing a key with different parameters returns an error, because the request does not match the original.", "Reutilizar una clave con parámetros distintos devuelve un error, porque la solicitud no coincide con la original.", "Reutilizar uma chave com parâmetros diferentes retorna um erro, porque a requisição não corresponde à original."),
      L("Keys are kept for at least 24 hours. Retry an unresolved request only within the first 24 hours, with the same key and the same parameters.", "Las claves se conservan al menos 24 horas. Reintenta una solicitud sin resolver solo dentro de las primeras 24 horas, con la misma clave y los mismos parámetros.", "As chaves são mantidas por pelo menos 24 horas. Repita uma requisição não resolvida somente nas primeiras 24 horas, com a mesma chave e os mesmos parâmetros."),
      L("A 409 means another request with the same key is still running. Wait, then retry with the same key and parameters.", "Un 409 significa que otra solicitud con la misma clave sigue en curso. Espera y reintenta con la misma clave y los mismos parámetros.", "Um 409 significa que outra requisição com a mesma chave ainda está em andamento. Aguarde e tente novamente com a mesma chave e os mesmos parâmetros."),
      L("Generate a unique key for each operation, for example a UUID v4, or derive it from an object you own, such as a shopping cart ID.", "Genera una clave única para cada operación, por ejemplo un UUID v4, o derívala de un objeto propio, como el ID de un carrito de compras.", "Gere uma chave única para cada operação, por exemplo um UUID v4, ou derive-a de um objeto seu, como o ID de um carrinho de compras."),
      L("GET and DELETE requests do not need a key.", "Las solicitudes GET y DELETE no necesitan clave.", "Requisições GET e DELETE não precisam de chave.")
    ],
    after5xx: L("After a 5xx response, treat the outcome as unknown. Do not retry with a new key. Retrieve the PaymentIntent, check the request in the Dashboard and use webhook events to confirm what happened.", "Tras una respuesta 5xx, trata el resultado como desconocido. No reintentes con una clave nueva. Consulta el PaymentIntent, revisa la solicitud en el Dashboard y usa eventos de webhook para confirmar qué pasó.", "Depois de uma resposta 5xx, trate o resultado como desconhecido. Não tente novamente com uma chave nova. Consulte o PaymentIntent, verifique a requisição no Dashboard e use eventos de webhook para confirmar o que aconteceu.")
  };

  G.trouble = {
    lead: L("Start with the HTTP status code, then read the code and decline_code fields of the error. Select a status to see its cause and what to do.", "Empieza por el código de estado HTTP y luego lee los campos code y decline_code del error. Selecciona un estado para ver su causa y qué hacer.", "Comece pelo código de status HTTP e depois leia os campos code e decline_code do erro. Selecione um status para ver sua causa e o que fazer."),
    http: [
      ["400", "Bad Request", L("A required parameter is missing, for example amount or currency, or the body was sent as raw JSON instead of form-encoded.", "Falta un parámetro obligatorio, por ejemplo amount o currency, o el cuerpo se envió como JSON sin procesar en lugar de codificado como formulario.", "Falta um parâmetro obrigatório, por exemplo amount ou currency, ou o corpo foi enviado como JSON bruto em vez de codificado como formulário."), L("Check the body type is x-www-form-urlencoded and every required parameter is present.", "Comprueba que el tipo de cuerpo sea x-www-form-urlencoded y que estén todos los parámetros obligatorios.", "Verifique se o tipo de corpo é x-www-form-urlencoded e se todos os parâmetros obrigatórios estão presentes.")],
      ["401", "Unauthorized", L("No valid API key was provided.", "No se envió una clave de API válida.", "Nenhuma chave de API válida foi enviada."), L("Check that the Basic Auth username is your sk_test_ key and the password is empty.", "Comprueba que el usuario de Basic Auth sea tu clave sk_test_ y que la contraseña esté vacía.", "Verifique se o usuário do Basic Auth é sua chave sk_test_ e se a senha está vazia.")],
      ["402", "Request Failed", L("The parameters were valid, but the payment failed, for example a card decline.", "Los parámetros eran válidos, pero el pago falló, por ejemplo un rechazo de tarjeta.", "Os parâmetros eram válidos, mas o pagamento falhou, por exemplo uma recusa de cartão."), L("Read code and decline_code, then follow the decline table.", "Lee code y decline_code y sigue la tabla de rechazos.", "Leia code e decline_code e siga a tabela de recusas.")],
      ["403", "Forbidden", L("The API key doesn’t have permission for this request.", "La clave de API no tiene permiso para esta solicitud.", "A chave de API não tem permissão para esta requisição."), L("Use a key with the permissions the endpoint needs.", "Usa una clave con los permisos que necesita el endpoint.", "Use uma chave com as permissões de que o endpoint precisa.")],
      ["409", "Conflict", L("Another request with the same idempotency key is still running.", "Otra solicitud con la misma clave de idempotencia sigue en curso.", "Outra requisição com a mesma chave de idempotência ainda está em andamento."), L("Wait, then retry with the same key and the same parameters.", "Espera y reintenta con la misma clave y los mismos parámetros.", "Aguarde e tente novamente com a mesma chave e os mesmos parâmetros.")],
      ["429", "Too Many Requests", L("Too many requests hit the API too quickly.", "Demasiadas solicitudes llegaron a la API demasiado rápido.", "Requisições demais chegaram à API rápido demais."), L("Retry with exponential backoff.", "Reintenta con retroceso exponencial.", "Tente novamente com backoff exponencial.")],
      ["5xx", "Server error", L("A problem on Stripe’s side (500, 502, 503, 504).", "Un problema del lado de Stripe (500, 502, 503, 504).", "Um problema do lado da Stripe (500, 502, 503, 504)."), L("Treat the outcome as unknown. Don’t retry with a new key. Retrieve the object and check webhooks.", "Trata el resultado como desconocido. No reintentes con una clave nueva. Consulta el objeto y revisa los webhooks.", "Trate o resultado como desconhecido. Não tente novamente com uma chave nova. Consulte o objeto e verifique os webhooks.")]
    ],
    causeLbl: L("Likely cause", "Causa probable", "Causa provável"), doLbl: L("What to do", "Qué hacer", "O que fazer"),
    symTitle: L("Other symptoms", "Otros síntomas", "Outros sintomas"),
    sym: [
      [L("Confirm returns status: requires_action", "Confirm devuelve status: requires_action", "Confirm retorna status: requires_action"), L("The payment needs customer authentication.", "El pago necesita autenticación del cliente.", "O pagamento precisa de autenticação do cliente."), L("Handle next_action, or use a test card that doesn’t require authentication.", "Gestiona next_action, o usa una tarjeta de prueba que no requiera autenticación.", "Trate o next_action, ou use um cartão de teste que não exija autenticação.")],
      [L("Confirm after a decline fails, or the PaymentIntent is canceled", "Confirm tras un rechazo falla, o el PaymentIntent está canceled", "Confirm após uma recusa falha, ou o PaymentIntent está canceled"), L("The confirmation limit was reached.", "Se alcanzó el límite de confirmaciones.", "O limite de confirmações foi atingido."), L("Create a new PaymentIntent.", "Crea un nuevo PaymentIntent.", "Crie um novo PaymentIntent.")],
      [L("Error saying the request doesn’t match the original", "Error que dice que la solicitud no coincide con la original", "Erro dizendo que a requisição não corresponde à original"), L("An idempotency key was reused with different parameters.", "Se reutilizó una clave de idempotencia con parámetros distintos.", "Uma chave de idempotência foi reutilizada com parâmetros diferentes."), L("Use the same parameters, or confirm the first request didn’t succeed before using a new key.", "Usa los mismos parámetros, o confirma que la primera solicitud no tuvo éxito antes de usar una clave nueva.", "Use os mesmos parâmetros, ou confirme que a primeira requisição não teve sucesso antes de usar uma chave nova.")],
      [L("Refund returns an error", "El reembolso devuelve un error", "O reembolso retorna um erro"), L("The payment is already fully refunded, or the amount is larger than what remains.", "El pago ya está reembolsado por completo, o el monto es mayor que lo que queda.", "O pagamento já está totalmente reembolsado, ou o valor é maior do que o que resta."), L("Retrieve the payment, check what is left, and refund up to that amount.", "Consulta el pago, revisa lo que queda y reembolsa hasta ese monto.", "Consulte o pagamento, verifique o que resta e reembolse até esse valor.")]
    ]
  };

  G.sources = [
    ["Authentication", "https://docs.stripe.com/api/authentication"],
    ["Create a PaymentIntent", "https://docs.stripe.com/api/payment_intents/create"],
    ["Confirm a PaymentIntent", "https://docs.stripe.com/api/payment_intents/confirm"],
    ["The PaymentIntent object", "https://docs.stripe.com/api/payment_intents/object"],
    ["Create a refund", "https://docs.stripe.com/api/refunds/create"],
    ["Testing", "https://docs.stripe.com/testing"],
    ["Stripe decline codes", "https://docs.stripe.com/declines/codes"],
    ["Advanced error handling", "https://docs.stripe.com/error-low-level"],
    ["API v2 overview", "https://docs.stripe.com/api-v2-overview"]
  ];

  window.PF = { L: L, UI: UI, ROLES: ROLES, SKILLS: SKILLS, TOOLS: TOOLS, JOBS: JOBS, EDU: EDU, LANGS: LANGS, ANATOMY: ANATOMY, PROJECTS: PROJECTS, VIDEOS: VIDEOS, G: G };
})();
