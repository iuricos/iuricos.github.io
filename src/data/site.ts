// =====================================================================
// CONTEÚDO PRÓPRIO DO SITE
// Textos que não estão no banco de experiências (banco.toml): apresentação,
// notícias, competências, galeria e hobbies. Os projetos puxam título, datas
// e textos do banco pelo `id`.
//
// MÍDIA: coloque fotos em src/assets/media/ (jpg, png, webp) e vídeos curtos
// em public/media/videos/ (mp4). Use aqui só o nome do arquivo. Enquanto o
// arquivo não existir, o site mostra um espaço reservado com o nome esperado.
// =====================================================================
import type { T } from '../lib/i18n';

export type Media = {
  /** foto em src/assets/media/ */
  image?: string;
  /** vídeo curto em public/media/videos/ */
  video?: string;
  /** id de um vídeo do YouTube (o que vem depois de watch?v=) */
  youtube?: string;
  alt: T;
};

// ---------------------------------------------------------------------
// Identidade e links
// ---------------------------------------------------------------------
/** Qual símbolo fica ao lado do nome no topo; o outro aparece grande no "Sobre".
 *  'sunflower' = girassol · 'spiral' = espiral de Fibonacci */
export const headerMark: 'sunflower' | 'spiral' = 'sunflower';

export const config = {
  name: 'Iuri Cavalcante',
  fullName: 'Iuri Costa Cavalcante',
  photo: 'perfil.jpg',
  place: 'Brasília, DF',
  coords: '15.79° S · 47.88° W',
  email: 'iuri.ccavalcante@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iuri-cavalcante-5774ab259',
  lattes: 'http://lattes.cnpq.br/4905113150346431',
  github: '', // ex.: 'https://github.com/seu-usuario' (vazio = não aparece)
  /** PDFs do currículo em public/cv/. O botão só aparece se o arquivo existir. */
  cv: { pt: 'cv/iuri-cavalcante-cv-pt.pdf', en: 'cv/iuri-cavalcante-cv-en.pdf', fr: 'cv/iuri-cavalcante-cv-fr.pdf' } as T,
};

// ---------------------------------------------------------------------
// Textos da interface
// ---------------------------------------------------------------------
export const ui = {
  kicker: { pt: 'Engenharia Mecatrônica · UnB', en: 'Mechatronics Engineering · UnB', fr: 'Génie mécatronique · UnB' },
  lede: {
    pt: 'Construo robôs que voam e que andam. Trabalho com drones autônomos, controle de robôs humanoides e IA aplicada à robótica.',
    en: 'I build robots that fly and robots that walk. I work on autonomous drones, humanoid robot control, and AI applied to robotics.',
    fr: 'Je construis des robots qui volent et des robots qui marchent. Je travaille sur les drones autonomes, la commande de robots humanoïdes et l’IA appliquée à la robotique.',
  },
  cv: { pt: 'Currículo', en: 'Résumé', fr: 'CV' },
  alsoInto: { pt: 'Também me interessam', en: 'I’m also into', fr: 'Je m’intéresse aussi à' },
  nav: {
    about: { pt: 'Sobre', en: 'About', fr: 'À propos' },
    now: { pt: 'Agora', en: 'News', fr: 'Actualités' },
    skills: { pt: 'Competências', en: 'Skills', fr: 'Compétences' },
    projects: { pt: 'Projetos', en: 'Projects', fr: 'Projets' },
    research: { pt: 'Pesquisa', en: 'Research', fr: 'Recherche' },
    path: { pt: 'Trajetória', en: 'Experience', fr: 'Parcours' },
    gallery: { pt: 'Galeria', en: 'Gallery', fr: 'Galerie' },
    blog: { pt: 'Blog', en: 'Blog', fr: 'Blog' },
    hobbies: { pt: 'Fora do lab', en: 'Off the lab', fr: 'Hors du labo' },
    awards: { pt: 'Prêmios', en: 'Awards', fr: 'Prix' },
    contact: { pt: 'Contato', en: 'Contact', fr: 'Contact' },
  },
  now: { pt: 'Agora', en: 'Now', fr: 'En ce moment' },
  before: { pt: 'Antes', en: 'Before', fr: 'Avant' },
  interests: { pt: 'Interesses', en: 'Interests', fr: 'Intérêts' },
  plain: { pt: 'Em palavras simples', en: 'In plain words', fr: 'En termes simples' },
  myRole: { pt: 'O que eu fiz', en: 'What I did', fr: 'Ce que j’ai fait' },
  stack: { pt: 'Tecnologias', en: 'Stack', fr: 'Technologies' },
  readMore: { pt: 'Ver projeto', en: 'View project', fr: 'Voir le projet' },
  allProjects: { pt: 'Todos os projetos', en: 'All projects', fr: 'Tous les projets' },
  seeGallery: { pt: 'Abrir a galeria completa', en: 'Open the full gallery', fr: 'Ouvrir la galerie complète' },
  seeBlog: { pt: 'Todos os posts', en: 'All posts', fr: 'Tous les articles' },
  seeHobbies: { pt: 'Conhecer mais', en: 'More about me', fr: 'En savoir plus' },
  readPost: { pt: 'Ler', en: 'Read', fr: 'Lire' },
  back: { pt: 'Voltar', en: 'Back', fr: 'Retour' },
  all: { pt: 'Todos', en: 'All', fr: 'Tous' },
  noPosts: { pt: 'Os primeiros posts estão a caminho.', en: 'The first posts are on their way.', fr: 'Les premiers articles arrivent bientôt.' },
  postLangNote: { pt: 'Post em', en: 'Post in', fr: 'Article en' },
  langName: { pt: { pt: 'português', en: 'Portuguese', fr: 'portugais' }, en: { pt: 'inglês', en: 'English', fr: 'anglais' }, fr: { pt: 'francês', en: 'French', fr: 'français' } },
  teams: { pt: 'Equipes e programas', en: 'Teams and programs', fr: 'Équipes et programmes' },
  work: { pt: 'Experiência profissional', en: 'Professional experience', fr: 'Expérience professionnelle' },
  volunteer: { pt: 'Voluntariado', en: 'Volunteering', fr: 'Bénévolat' },
  education: { pt: 'Formação', en: 'Education', fr: 'Formation' },
  languages: { pt: 'Idiomas', en: 'Languages', fr: 'Langues' },
  contactLead: {
    pt: 'Quer conversar sobre robótica, um estágio ou um projeto? Me escreva.',
    en: 'Want to talk about robotics, an internship, or a project? Write to me.',
    fr: 'Envie de parler robotique, stage ou projet ? Écrivez-moi.',
  },
  galleryLead: {
    pt: 'Fotos e vídeos dos robôs, drones e projetos em que trabalhei.',
    en: 'Photos and videos of the robots, drones, and projects I have worked on.',
    fr: 'Photos et vidéos des robots, drones et projets sur lesquels j’ai travaillé.',
  },
  blogTitle: { pt: 'Notas de campo', en: 'Field notes', fr: 'Notes de terrain' },
  blogLead: {
    pt: 'Escrevo sobre robôs, pesquisa e o que aprendo no caminho, inclusive quando dá errado.',
    en: 'I write about robots, research, and what I learn along the way, including when things go wrong.',
    fr: 'J’écris sur les robots, la recherche et ce que j’apprends en chemin, y compris quand ça ne marche pas.',
  },
  hobbiesTitle: { pt: 'Fora do laboratório', en: 'Off the lab clock', fr: 'Hors du labo' },
  hobbiesLead: {
    pt: 'Robôs ocupam boa parte da minha semana, mas não toda. Isto é o que me move no resto do tempo.',
    en: 'Robots take up most of my week, but not all of it. This is what keeps me going the rest of the time.',
    fr: 'Les robots occupent l’essentiel de ma semaine, mais pas tout. Voici ce qui m’anime le reste du temps.',
  },
  footer: { pt: 'Feito em Brasília.', en: 'Made in Brasília.', fr: 'Fait à Brasília.' },
  colophon: {
    pt: 'Código e design feitos com ajuda de IA. Textos, projetos e fotos são meus.',
    en: 'Code and design built with AI assistance. Words, projects and photos are my own.',
    fr: 'Code et design réalisés avec l’aide de l’IA. Textes, projets et photos sont les miens.',
  },
  theme: { pt: 'Alternar tema claro/escuro', en: 'Toggle light/dark theme', fr: 'Basculer le thème clair/sombre' },
  menu: { pt: 'Menu', en: 'Menu', fr: 'Menu' },
  close: { pt: 'Fechar', en: 'Close', fr: 'Fermer' },
};

// ---------------------------------------------------------------------
// 01 Sobre
// ---------------------------------------------------------------------
export const about = {
  paragraphs: {
    pt: [
      'Sou estudante de Engenharia Mecatrônica na Universidade de Brasília. Meu interesse está onde o software encontra o mundo físico: fazer máquinas perceberem o ambiente e agirem sozinhas.',
      'Na **EDRA**, desenvolvo algoritmos de controle para drones autônomos; meu projeto mais recente faz um drone encontrar um objeto com visão computacional e pousar sobre ele, já validado em voo real. Na **UnBeatables**, sou vice-presidente e escrevo os controladores de caminhada e chute dos humanoides NAO e K1. Na pesquisa, no **LARA**, investigo como tornar mais confiáveis os modelos de visão e linguagem que avaliam missões robóticas.',
      'Fora do laboratório, piloto e monto drones FPV desde 2023, um hobby que já virou trabalho com filmagens aéreas.',
    ],
    en: [
      'I am a Mechatronics Engineering student at the University of Brasília. My interest lies where software meets the physical world: making machines perceive their surroundings and act on their own.',
      'At **EDRA**, I develop control algorithms for autonomous drones; my latest project makes a drone find an object using computer vision and land on top of it, already validated in real flight. At **UnBeatables**, I am vice president and write the walking and kicking controllers for the NAO and K1 humanoids. In research, at **LARA**, I study how to make the vision-language models that evaluate robotic missions more reliable.',
      'Outside the lab, I have been flying and building FPV drones since 2023, a hobby that has already turned into aerial filming work.',
    ],
    fr: [
      'Je suis étudiant en génie mécatronique à l’Université de Brasília. Ce qui m’intéresse se trouve là où le logiciel rencontre le monde physique : faire en sorte que les machines perçoivent leur environnement et agissent seules.',
      'À l’**EDRA**, je développe des algorithmes de commande pour drones autonomes ; mon dernier projet permet à un drone de trouver un objet par vision par ordinateur et de se poser dessus, déjà validé en vol réel. Chez **UnBeatables**, je suis vice-président et j’écris les contrôleurs de marche et de frappe des humanoïdes NAO et K1. En recherche, au **LARA**, j’étudie comment fiabiliser les modèles vision-langage qui évaluent les missions robotiques.',
      'En dehors du labo, je pilote et construis des drones FPV depuis 2023, un loisir devenu un travail de prises de vue aériennes.',
    ],
  } as T<string[]>,
  facts: [
    {
      label: 'now',
      title: { pt: 'Engenharia Mecatrônica', en: 'Mechatronics Engineering', fr: 'Génie mécatronique' },
      sub: { pt: 'UnB · 2024 – 2028', en: 'UnB · 2024 – 2028', fr: 'UnB · 2024 – 2028' },
    },
    {
      label: 'before',
      title: { pt: 'Técnico em Informática', en: 'Technical diploma in Computer Science', fr: 'Bac technique en informatique' },
      sub: { pt: 'CEMI Gama · 2021 – 2023', en: 'CEMI Gama · 2021 – 2023', fr: 'CEMI Gama · 2021 – 2023' },
    },
    {
      label: 'interests',
      title: {
        pt: 'Drones autônomos, humanoides, controle, visão computacional, VLMs',
        en: 'Autonomous drones, humanoids, control, computer vision, VLMs',
        fr: 'Drones autonomes, humanoïdes, commande, vision par ordinateur, VLMs',
      },
      sub: {},
    },
  ],
};

// ---------------------------------------------------------------------
// 02 Agora / notícias (a mais recente primeiro)
// ---------------------------------------------------------------------
export const news: { date: T; text: T; now?: boolean }[] = [
  {
    now: true,
    date: { pt: 'Agora', en: 'Now', fr: 'En ce moment' },
    text: {
      pt: 'Escrevendo controladores de caminhada para os humanoides NAO e K1 e avaliando o Gemini Robotics-ER 2 na detecção de falhas em missões robóticas.',
      en: 'Writing walking controllers for the NAO and K1 humanoids and evaluating Gemini Robotics-ER 2 for failure detection in robotic missions.',
      fr: 'J’écris des contrôleurs de marche pour les humanoïdes NAO et K1 et j’évalue Gemini Robotics-ER 2 pour la détection d’échecs dans les missions robotiques.',
    },
  },
  {
    date: { pt: 'nov. 2026', en: 'Nov 2026', fr: 'nov. 2026' },
    text: {
      pt: 'Comecei a Residência Tecnológica Samsung OCEAN, desenvolvendo um dispositivo para a gestão de leitos em hospitais públicos.',
      en: 'Started the Samsung OCEAN Technology Residency, developing a device for bed management in public hospitals.',
      fr: 'Début de la Résidence technologique Samsung OCEAN : développement d’un dispositif de gestion des lits pour les hôpitaux publics.',
    },
  },
  {
    date: { pt: 'ago. 2026', en: 'Aug 2026', fr: 'août 2026' },
    text: {
      pt: 'Assumi a vice-presidência da UnBeatables, a equipe de futebol de robôs da UnB, após a sua reestruturação.',
      en: 'Became vice president of UnBeatables, UnB’s robot soccer team, after its restructuring.',
      fr: 'Je suis devenu vice-président d’UnBeatables, l’équipe de football robotique de l’UnB, après sa restructuration.',
    },
  },
  {
    date: { pt: '2026.2', en: '2026.2', fr: '2026.2' },
    text: {
      pt: 'Monitor do Laboratório de Eletrônica do Departamento de Engenharia Elétrica (ENE) da UnB.',
      en: 'Teaching assistant for the Electronics Laboratory at UnB’s Department of Electrical Engineering (ENE).',
      fr: 'Moniteur du Laboratoire d’électronique du Département de génie électrique (ENE) de l’UnB.',
    },
  },
  {
    date: { pt: '2026', en: '2026', fr: '2026' },
    text: {
      pt: 'Pouso de precisão guiado por visão validado em voo real na EDRA.',
      en: 'Vision-guided precision landing validated in real flight at EDRA.',
      fr: 'Atterrissage de précision guidé par la vision validé en vol réel à l’EDRA.',
    },
  },
  {
    date: { pt: '2026', en: '2026', fr: '2026' },
    text: {
      pt: 'Início da pesquisa PIBIC no LARA – UnB sobre falsos positivos em missões robóticas.',
      en: 'Started PIBIC research at LARA – UnB on false positives in robotic missions.',
      fr: 'Début de la recherche PIBIC au LARA – UnB sur les faux positifs dans les missions robotiques.',
    },
  },
];

// ---------------------------------------------------------------------
// 03 Competências
// ---------------------------------------------------------------------
export const skills: { title: T; items: string[] }[] = [
  {
    title: { pt: 'Robótica e controle', en: 'Robotics and control', fr: 'Robotique et commande' },
    items: ['ROS 2', 'PX4', 'Gazebo', 'MuJoCo', 'Malhas de controle', 'Locomoção de humanoides', 'Pouso de precisão'],
  },
  {
    title: { pt: 'Visão e IA', en: 'Vision and AI', fr: 'Vision et IA' },
    items: ['OpenCV', 'VLMs', 'Gemini Robotics-ER', 'LLMs', 'Agentes de IA', 'RAG', 'MCP', 'n8n'],
  },
  {
    title: { pt: 'Embarcados e eletrônica', en: 'Embedded and electronics', fr: 'Embarqué et électronique' },
    items: ['Raspberry Pi', 'Arduino', 'Projeto de circuitos', 'Solda', 'VHDL', 'Assembly RISC-V', 'LTspice', 'Quartus'],
  },
  {
    title: { pt: 'Software', en: 'Software', fr: 'Logiciel' },
    items: ['Python', 'C/C++', 'Linux', 'Docker', 'Git', 'Supabase', 'AWS', 'LaTeX'],
  },
  {
    title: { pt: 'Prototipagem', en: 'Prototyping', fr: 'Prototypage' },
    items: ['Drones FPV', 'Betaflight', 'Usinagem CNC', 'Marcenaria', 'AutoCAD'],
  },
];

/** Rótulo de competência no idioma pedido (os que não estão na lista ficam iguais). */
export const skillLabel = (s: string, lang: 'pt' | 'en' | 'fr') => skillNames[s]?.[lang] ?? s;

/** Tradução dos rótulos de competência que mudam de idioma (o resto é igual). */
export const skillNames: Record<string, T> = {
  'Malhas de controle': { en: 'Control loops', fr: 'Boucles de commande' },
  'Locomoção de humanoides': { en: 'Humanoid locomotion', fr: 'Locomotion humanoïde' },
  'Pouso de precisão': { en: 'Precision landing', fr: 'Atterrissage de précision' },
  'Agentes de IA': { en: 'AI agents', fr: 'Agents d’IA' },
  'Projeto de circuitos': { en: 'Circuit design', fr: 'Conception de circuits' },
  Solda: { en: 'Soldering', fr: 'Soudure' },
  'Drones FPV': { en: 'FPV drones', fr: 'Drones FPV' },
  'Usinagem CNC': { en: 'CNC machining', fr: 'Usinage CNC' },
  Marcenaria: { en: 'Woodworking', fr: 'Menuiserie' },
  'Assembly RISC-V': { en: 'RISC-V Assembly', fr: 'Assembleur RISC-V' },
  'Controle de locomoção': { en: 'Locomotion control', fr: 'Commande de locomotion' },
  'Sensores de pH e temperatura': { en: 'pH and temperature sensors', fr: 'Capteurs de pH et de température' },
  'Ideação de produto': { en: 'Product ideation', fr: 'Idéation de produit' },
  Prototipagem: { en: 'Prototyping', fr: 'Prototypage' },
};

// ---------------------------------------------------------------------
// 04 Projetos (cada um ganha uma página em /projects/<slug>)
// ---------------------------------------------------------------------
export type Category = 'aereo' | 'humanoides' | 'pesquisa' | 'ia' | 'produto' | 'fpv' | 'eventos';

export const categories: Record<Category, T> = {
  aereo: { pt: 'Aéreo', en: 'Aerial', fr: 'Aérien' },
  humanoides: { pt: 'Humanoides', en: 'Humanoids', fr: 'Humanoïdes' },
  pesquisa: { pt: 'Pesquisa', en: 'Research', fr: 'Recherche' },
  ia: { pt: 'IA', en: 'AI', fr: 'IA' },
  produto: { pt: 'Produto', en: 'Product', fr: 'Produit' },
  fpv: { pt: 'FPV', en: 'FPV', fr: 'FPV' },
  eventos: { pt: 'Eventos', en: 'Events', fr: 'Événements' },
};

export type Project = {
  slug: string;
  /** id do item no banco.toml (datas, textos e "em palavras simples") */
  id: string;
  /** nome curto do projeto no site */
  name: T;
  category: Category;
  year: string;
  cover: Media;
  /** fotos e vídeos extras mostrados na página do projeto */
  media?: Media[];
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'pouso-de-precisao',
    name: { pt: 'Pouso de precisão com visão', en: 'Vision-based precision landing', fr: 'Atterrissage de précision par vision' },
    id: 'edra_busca_pouso',
    category: 'aereo',
    year: '2026',
    featured: true,
    cover: { image: 'pouso-capa.jpg', alt: { pt: 'Drone da EDRA pousando sobre o alvo', en: 'EDRA drone landing on the target', fr: 'Drone de l’EDRA se posant sur la cible' } },
    media: [
      { video: 'pouso-voo-real.mp4', alt: { pt: 'Voo real: busca, detecção e pouso', en: 'Real flight: search, detection and landing', fr: 'Vol réel : recherche, détection et atterrissage' } },
      { image: 'pouso-gazebo.jpg', alt: { pt: 'A mesma missão na simulação no Gazebo', en: 'The same mission in Gazebo simulation', fr: 'La même mission en simulation sur Gazebo' } },
      { image: 'pouso-deteccao.jpg', alt: { pt: 'O que a câmera vê: detecção do alvo com OpenCV', en: 'What the camera sees: target detection with OpenCV', fr: 'Ce que voit la caméra : détection de la cible avec OpenCV' } },
    ],
    stack: ['ROS 2', 'PX4', 'OpenCV', 'Python', 'Gazebo', 'Raspberry Pi', 'Docker'],
  },
  {
    slug: 'unbeatables',
    name: { pt: 'Humanoides da UnBeatables', en: 'UnBeatables humanoids', fr: 'Humanoïdes UnBeatables' },
    id: 'unbeatables',
    category: 'humanoides',
    year: '2026',
    featured: true,
    cover: { image: 'unbeatables-capa.jpg', alt: { pt: 'Robôs humanoides da UnBeatables', en: 'UnBeatables humanoid robots', fr: 'Robots humanoïdes d’UnBeatables' } },
    media: [
      { image: 'nao.jpg', alt: { pt: 'O humanoide NAO', en: 'The NAO humanoid', fr: 'L’humanoïde NAO' } },
      { image: 'k1-mujoco.jpg', alt: { pt: 'O K1 caminhando na simulação no MuJoCo', en: 'The K1 walking in MuJoCo simulation', fr: 'Le K1 marchant en simulation MuJoCo' } },
    ],
    stack: ['MuJoCo', 'Python', 'C++', 'Controle de locomoção', 'Docker'],
  },
  {
    slug: 'falsos-positivos-vlm',
    name: { pt: 'Falsos positivos em missões robóticas', en: 'False positives in robotic missions', fr: 'Faux positifs dans les missions robotiques' },
    id: 'pibic_vlm',
    category: 'pesquisa',
    year: '2026 – 2027',
    featured: true,
    cover: { image: 'pibic-capa.jpg', alt: { pt: 'Missão de manipulação robótica avaliada por um VLM', en: 'Robotic manipulation mission evaluated by a VLM', fr: 'Mission de manipulation robotique évaluée par un VLM' } },
    stack: ['Python', 'Gemini Robotics-ER 2', 'VLMs', 'LLMs'],
  },
  {
    slug: 'agentes-ia-imobiliaria',
    name: { pt: 'Agentes de IA para imobiliária', en: 'AI agents for real estate', fr: 'Agents d’IA pour l’immobilier' },
    id: 'prisma',
    category: 'ia',
    year: '2025 – 2026',
    featured: true,
    cover: { image: 'prisma-capa.jpg', alt: { pt: 'Fluxo dos agentes de IA no n8n', en: 'AI agent workflow in n8n', fr: 'Flux des agents d’IA dans n8n' } },
    stack: ['n8n', 'RAG', 'MCP', 'Supabase', 'Docker', 'AWS', 'WhatsApp'],
  },
  {
    slug: 'gestao-de-leitos',
    name: { pt: 'Gestão de leitos hospitalares', en: 'Hospital bed management', fr: 'Gestion des lits hospitaliers' },
    id: 'ocean_samsung',
    category: 'produto',
    year: '2026 – 2027',
    cover: { image: 'ocean-capa.jpg', alt: { pt: 'Oficina de design thinking na residência OCEAN', en: 'Design thinking workshop at the OCEAN residency', fr: 'Atelier de design thinking à la résidence OCEAN' } },
    stack: ['Design thinking', 'Ideação de produto', 'Prototipagem'],
  },
  {
    slug: 'biodigestor',
    name: { pt: 'Biodigestor automatizado', en: 'Automated biodigester', fr: 'Biodigesteur automatisé' },
    id: 'ic_biogas',
    category: 'pesquisa',
    year: '2022 – 2023',
    cover: { image: 'biodigestor-capa.jpg', alt: { pt: 'O biodigestor automatizado no Espaço Maker do CEMI Gama', en: 'The automated biodigester at the CEMI Gama Maker Space', fr: 'Le biodigesteur automatisé à l’Espace Maker du CEMI Gama' } },
    stack: ['Arduino', 'C', 'Python', 'Sensores de pH e temperatura'],
  },
];

// ---------------------------------------------------------------------
// Galeria (filtrável por categoria). Acrescente quantas fotos/vídeos quiser.
// ---------------------------------------------------------------------
export const gallery: (Media & { category: Category; tall?: boolean })[] = [
  { category: 'aereo', video: 'pouso-voo-real.mp4', alt: { pt: 'Pouso de precisão em voo real', en: 'Precision landing in real flight', fr: 'Atterrissage de précision en vol réel' } },
  { category: 'humanoides', image: 'nao.jpg', tall: true, alt: { pt: 'Humanoide NAO', en: 'NAO humanoid', fr: 'Humanoïde NAO' } },
  { category: 'aereo', image: 'edra-drone.jpg', alt: { pt: 'Drone autônomo da EDRA', en: 'EDRA autonomous drone', fr: 'Drone autonome de l’EDRA' } },
  { category: 'humanoides', image: 'k1-mujoco.jpg', alt: { pt: 'K1 no MuJoCo', en: 'K1 in MuJoCo', fr: 'K1 dans MuJoCo' } },
  { category: 'fpv', image: 'fpv-drone.jpg', tall: true, alt: { pt: 'Meu drone FPV de 5 polegadas', en: 'My 5-inch FPV drone', fr: 'Mon drone FPV 5 pouces' } },
  { category: 'fpv', youtube: '', alt: { pt: 'Voo FPV (vídeo no YouTube)', en: 'FPV flight (YouTube video)', fr: 'Vol FPV (vidéo YouTube)' } },
  { category: 'aereo', image: 'cbr-2024.jpg', alt: { pt: 'Equipe EDRA na CBR 2024', en: 'EDRA team at CBR 2024', fr: 'Équipe EDRA à la CBR 2024' } },
  { category: 'pesquisa', image: 'biodigestor-capa.jpg', alt: { pt: 'Biodigestor automatizado', en: 'Automated biodigester', fr: 'Biodigesteur automatisé' } },
  { category: 'eventos', image: 'curicaca.jpg', alt: { pt: 'Apresentação no festival Curicaca', en: 'Presentation at the Curicaca festival', fr: 'Présentation au festival Curicaca' } },
];

// ---------------------------------------------------------------------
// Fora do laboratório
// ---------------------------------------------------------------------
export const hobbies: { title: T; text: T; meta: T; media: Media; bancoId?: string }[] = [
  {
    bancoId: 'fpv',
    title: { pt: 'Drones FPV', en: 'FPV drones', fr: 'Drones FPV' },
    text: {
      pt: 'Piloto e monto meus próprios drones, da solda à configuração no Betaflight. Voar em primeira pessoa me deu intuição de dinâmica de voo, e o hobby virou trabalho com filmagens aéreas de eventos e imóveis.',
      en: 'I fly and build my own drones, from soldering to tuning in Betaflight. Flying in first person gave me an intuition for flight dynamics, and the hobby turned into work filming events and properties from the air.',
      fr: 'Je pilote et construis mes propres drones, de la soudure au réglage dans Betaflight. Voler en immersion m’a donné une intuition de la dynamique de vol, et ce loisir est devenu un travail de prises de vue aériennes.',
    },
    meta: { pt: 'Desde 2023 · drone de 5" · Betaflight', en: 'Since 2023 · 5" drone · Betaflight', fr: 'Depuis 2023 · drone 5" · Betaflight' },
    media: { image: 'fpv-drone.jpg', alt: { pt: 'Drone FPV montado por mim', en: 'FPV drone I built', fr: 'Drone FPV que j’ai construit' } },
  },
  {
    bancoId: 'escoteiros_tesoureiro',
    title: { pt: 'Escotismo', en: 'Scouting', fr: 'Scoutisme' },
    text: {
      pt: 'Nos Escoteiros do Brasil, fui tesoureiro da Equipe Regional do DF, cuidando do caixa e ajudando a construir e coordenar as atividades do Ramo Pioneiro.',
      en: 'With the Scouts of Brazil, I was treasurer of the Federal District Regional Team, managing the cash and helping design and coordinate the Rover Scout activities.',
      fr: 'Chez les Scouts du Brésil, j’ai été trésorier de l’équipe régionale du District fédéral, gérant la trésorerie et participant à l’organisation des activités de la branche Route.',
    },
    meta: { pt: 'Escoteiros do Brasil · Ramo Pioneiro', en: 'Scouts of Brazil · Rover Scouts', fr: 'Scouts du Brésil · branche Route' },
    media: { image: 'escoteiros.jpg', alt: { pt: 'Atividade escoteira', en: 'Scouting activity', fr: 'Activité scoute' } },
  },
];

/** Outros interesses fora do laboratório (aparecem como uma linha abaixo dos hobbies). */
export const otherInterests: T[] = [
  { pt: 'Filosofia', en: 'Philosophy', fr: 'Philosophie' },
  { pt: 'Arquitetura', en: 'Architecture', fr: 'Architecture' },
];

