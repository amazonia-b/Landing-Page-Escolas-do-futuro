// Fonte única dos conteúdos da LP. Todos os números vêm do briefing de 17/12/2026.
// Se a tabela edf_indicators do Supabase estiver configurada, ela sobrepõe os indicadores (src/lib/indicators.ts).

export type EditionKey = "eneva" | "novaera";
export type DashView = "acumulado" | "2026" | "eneva" | "novaera";

/* ----------------------------- Navegação ----------------------------- */
export const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#impacto", label: "Nosso impacto" },
  { href: "#biodigestores", label: "Biodigestores" },
  { href: "#escolas", label: "Escolas" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#midia", label: "Na mídia" },
  { href: "#expansao", label: "Expansão" },
  { href: "#parceiro", label: "Seja parceiro" },
] as const;

/* ----------------------------- Seção 03: contexto global ----------------------------- */
export const GLOBAL_STATS = [
  {
    value: 1.05, decimals: 2, suffix: " bilhão t", kind: "observado" as const,
    label: "Resíduos alimentares gerados mundialmente em 2022",
    source: "PNUMA, Food Waste Index Report 2024",
    href: "https://www.unep.org/pt-br/noticias-e-reportagens/comunicado-de-imprensa/mundo-joga-fora-mais-de-1-bilhao-de-refeicoes-por-dia",
    icon: "waste" as const,
  },
  {
    value: 19, decimals: 0, suffix: "%", kind: "observado" as const,
    label: "Dos alimentos disponíveis aos consumidores foram desperdiçados em 2022",
    source: "PNUMA, Food Waste Index Report 2024",
    href: "https://www.unep.org/pt-br/noticias-e-reportagens/comunicado-de-imprensa/mundo-joga-fora-mais-de-1-bilhao-de-refeicoes-por-dia",
    icon: "plate" as const,
  },
  {
    value: 8, valueTo: 10, decimals: 0, suffix: "%", kind: "observado" as const,
    label: "Das emissões globais de GEE associadas à perda e ao desperdício de alimentos",
    source: "PNUMA, Food Waste Index Report 2024",
    href: "https://www.unep.org/pt-br/noticias-e-reportagens/comunicado-de-imprensa/mundo-joga-fora-mais-de-1-bilhao-de-refeicoes-por-dia",
    icon: "cloud" as const,
  },
  {
    value: 50, decimals: 0, suffix: "%", kind: "meta" as const,
    label: "Meta UNESCO de escolas verdes em cada país até 2030",
    source: "UNESCO, Greening Education Partnership",
    href: "https://www.unesco.org/en/articles/green-school-quality-standard-greening-every-learning-environment",
    icon: "school" as const,
  },
];

/* ----------------------------- Seção 04: jornada ----------------------------- */
export const JOURNEY = [
  { n: "01", title: "Investimento social", text: "Patrocinadores viabilizam a edição e o território atendido." },
  { n: "02", title: "Infraestrutura ambiental", text: "Instalação de biodigestores em escolas públicas selecionadas." },
  { n: "03", title: "Educação e formação", text: "Oficinas, experiências pedagógicas e capacitação das equipes." },
  { n: "04", title: "Acompanhamento", text: "Visitas técnicas, orientação e registro de resíduos." },
  { n: "05", title: "Legado", text: "Uma cultura sustentável que permanece no território." },
];

/* ----------------------------- Seção 05: dashboard ----------------------------- */
export interface Metric {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  unit?: string;
  note?: string;
  updated: string; // data de atualização do indicador
  tone?: "default" | "env";
  group: "educacao" | "instalacao" | "ambiental";
}

const UPD = "dez/2026";
const UPD_ENV = "nov/2026";

export const METRICS: Record<DashView, Metric[]> = {
  acumulado: [
    { id: "part", group: "educacao", label: "Participações em oficinas", value: 2326, note: "1.900 Eneva + 426 Nova Era. Não necessariamente pessoas únicas.", updated: UPD },
    { id: "inst", group: "instalacao", label: "Biodigestores instalados (Eneva)", value: 9, note: "9 instalações em 9 escolas", updated: UPD },
    { id: "lanc", group: "instalacao", label: "Escolas com lançamento realizado (Eneva)", value: 5, updated: UPD },
    { id: "mun", group: "educacao", label: "Municípios no recorte educacional", value: 4, note: "Manaus, Rio Preto da Eva, Itapiranga e Silves", updated: UPD },
    { id: "cap", group: "educacao", label: "Pessoas capacitadas pelo projeto", value: 55, updated: UPD },
    { id: "res", group: "ambiental", tone: "env", label: "Resíduos tratados (Eneva)", value: 98.5, decimals: 1, unit: "kg", updated: UPD_ENV },
    { id: "bio", group: "ambiental", tone: "env", label: "Biofertilizante (Eneva)", value: 202, unit: "L", updated: UPD_ENV },
    { id: "co2", group: "ambiental", tone: "env", label: "CO₂ evitados (Eneva)", value: 49.3, decimals: 1, unit: "kg", updated: UPD_ENV },
  ],
  "2026": [
    { id: "part", group: "educacao", label: "Participações em oficinas", value: 2326, note: "1.900 Eneva + 426 Nova Era. Não necessariamente pessoas únicas.", updated: UPD },
    { id: "inst", group: "instalacao", label: "Biodigestores instalados (Eneva)", value: 9, note: "9 instalações em 9 escolas", updated: UPD },
    { id: "lanc", group: "instalacao", label: "Escolas com lançamento realizado (Eneva)", value: 5, updated: UPD },
    { id: "mun", group: "educacao", label: "Municípios no recorte educacional", value: 4, note: "Manaus, Rio Preto da Eva, Itapiranga e Silves", updated: UPD },
    { id: "cap", group: "educacao", label: "Pessoas capacitadas pelo projeto", value: 55, updated: UPD },
    { id: "res", group: "ambiental", tone: "env", label: "Resíduos tratados (Eneva)", value: 98.5, decimals: 1, unit: "kg", updated: UPD_ENV },
    { id: "bio", group: "ambiental", tone: "env", label: "Biofertilizante (Eneva)", value: 202, unit: "L", updated: UPD_ENV },
    { id: "co2", group: "ambiental", tone: "env", label: "CO₂ evitados (Eneva)", value: 49.3, decimals: 1, unit: "kg", updated: UPD_ENV },
  ],
  eneva: [
    { id: "part", group: "educacao", label: "Participações em oficinas", value: 1900, note: "Não necessariamente pessoas únicas.", updated: UPD },
    { id: "inst", group: "instalacao", label: "Biodigestores instalados", value: 9, note: "9 instalações em 9 escolas em 2026", updated: UPD },
    { id: "lanc", group: "instalacao", label: "Escolas com lançamento realizado", value: 5, updated: UPD },
    { id: "mun", group: "educacao", label: "Municípios no recorte educacional", value: 4, updated: UPD },
    { id: "cap", group: "educacao", label: "Pessoas capacitadas pelo projeto", value: 55, updated: UPD },
    { id: "res", group: "ambiental", tone: "env", label: "Resíduos tratados", value: 98.5, decimals: 1, unit: "kg", updated: UPD_ENV },
    { id: "bio", group: "ambiental", tone: "env", label: "Biofertilizante", value: 202, unit: "L", updated: UPD_ENV },
    { id: "co2", group: "ambiental", tone: "env", label: "CO₂ evitados", value: 49.3, decimals: 1, unit: "kg", updated: UPD_ENV },
  ],
  // Nova Era: somente indicadores educacionais; cards ambientais ocultos.
  novaera: [
    { id: "part", group: "educacao", label: "Participações em oficinas", value: 426, note: "Não necessariamente pessoas únicas.", updated: UPD },
    { id: "esc", group: "educacao", label: "Escola atendida", value: 1, updated: UPD },
    { id: "mun", group: "educacao", label: "Município", value: 1, note: "Manaus", updated: UPD },
  ],
};

export const ENEVA_GOAL = { installed: 9, goal: 27, remaining: 18, updated: UPD };
export const INDIRECT_AUDIENCE = { value: 2956, label: "alunos potencialmente beneficiados indiretamente (público institucional de referência da Eneva)", note: "Indicador separado: não soma ao atendimento direto." };

export const DASH_FILTERS: { key: DashView; label: string }[] = [
  { key: "acumulado", label: "Acumulado" },
  { key: "2026", label: "2026" },
  { key: "eneva", label: "Eneva" },
  { key: "novaera", label: "Nova Era" },
];

/* ----------------------------- Seção 06: território ----------------------------- */
export type CityKey = "manaus" | "rioPretoDaEva" | "itapiranga" | "silves";
export const CITIES: { key: CityKey; name: string; text: string }[] = [
  { key: "manaus", name: "Manaus", text: "Implantação inicial na EE Cid Cabral da Silva (Eneva) e ações educativas da edição Nova Era, com valorização da cultura amazônica." },
  { key: "rioPretoDaEva", name: "Rio Preto da Eva", text: "Ações da edição Eneva em duas escolas municipais." },
  { key: "itapiranga", name: "Itapiranga", text: "Ações da edição Eneva em escola municipal do interior do Amazonas." },
  { key: "silves", name: "Silves", text: "Ações da edição Eneva em escola municipal do interior do Amazonas." },
];

export const TIMELINE = [
  { year: "2026", status: "registrado", title: "Eneva: da capital ao interior", text: "Implantação inicial na EE Cid Cabral da Silva, em Manaus, seguida de ações em Rio Preto da Eva, Itapiranga e Silves." },
  { year: "2026", status: "registrado", title: "Nova Era: cultura amazônica", text: "Ações educativas em Manaus, com valorização da cultura amazônica e da Gramática Kambeba." },
  { year: "2027", status: "planejado", title: "Expansão para novas escolas", text: "57 escolas previstas, em diálogo com redes de ensino e empresas parceiras." },
];

/* ----------------------------- Seção 07: biodigestor ----------------------------- */
export const BIO_STEPS = [
  { n: "01", title: "Resíduos", color: "#a6ee5c", text: "Arraste (ou toque) um resíduo até o funil. Ele entra com a mesma quantidade de água." },
  { n: "02", title: "Biodigestão", color: "#ff7a1a", text: "Microrganismos transformam a matéria orgânica em um ambiente sem oxigênio." },
  { n: "03", title: "Biogás", color: "#ffc21f", text: "O biogás se acumula na parte de cima e pode ser usado no preparo de alimentos." },
  { n: "04", title: "Biofertilizante", color: "#6fd672", text: "O líquido que sai pode ser aproveitado no cultivo de plantas, conforme orientação técnica." },
];

export const BIO_FOODS = [
  { id: "banana", icon: "🍌", label: "Casca de banana", ok: true, why: "Restos de frutas são ótimo alimento para os microrganismos." },
  { id: "tomate", icon: "🍅", label: "Tomate", ok: true, why: "Sobras de verduras e legumes se decompõem bem." },
  { id: "alface", icon: "🥬", label: "Folhas", ok: true, why: "Folhas de hortaliças da cozinha podem entrar." },
  { id: "arroz", icon: "🍚", label: "Sobra de comida", ok: true, why: "Restos de refeição viram energia em vez de lixo." },
  { id: "ovo", icon: "🥚", label: "Casca de ovo", ok: true, why: "Pode entrar junto com os outros restos de alimento." },
  { id: "plastico", icon: "🥤", label: "Copo plástico", ok: false, why: "Plástico não é digerido pelos microrganismos. Vai para a reciclagem." },
  { id: "lata", icon: "🥫", label: "Lata", ok: false, why: "Metal não se decompõe e pode danificar o sistema." },
  { id: "sabao", icon: "🧼", label: "Sabão e químicos", ok: false, why: "Produtos de limpeza podem matar os microrganismos." },
  { id: "citrico", icon: "🍊", label: "Muita casca cítrica", ok: false, why: "Em grande quantidade, o óleo da casca atrapalha a digestão." },
] as const;

export const BIO_PHASES = [
  { name: "Hidrólise", from: "Carboidratos, proteínas e gorduras", to: "açúcares, aminoácidos e ácidos graxos", text: "As moléculas grandes são quebradas em pedaços menores.", color: "#ffc21f" },
  { name: "Acidogênese", from: "Açúcares, aminoácidos e ácidos graxos", to: "ácidos orgânicos, H₂ e CO₂", text: "Bactérias fermentam esses pedaços e produzem ácidos.", color: "#ff7a1a" },
  { name: "Acetogênese", from: "Ácidos orgânicos", to: "acetato, H₂ e CO₂", text: "Os ácidos viram o alimento das produtoras de metano.", color: "#ff5d8f" },
  { name: "Metanogênese", from: "Acetato, H₂ e CO₂", to: "metano (CH₄) e CO₂ = biogás", text: "Arqueias, que só vivem sem oxigênio, produzem o metano.", color: "#39b0ff" },
];

export const FABRICANTE_DOCS = [
  { label: "Manual do fabricante", href: "https://drive.google.com/file/d/1NstGeGjmA0GFjlmcugJXYfPDgjaPF9zN/view" },
  { label: "Descritivo técnico", href: "https://drive.google.com/file/d/1c5N1vzgXWn8OjJiWn0XIEq54yw6HQWm3/view" },
  { label: "Apresentação", href: "https://drive.google.com/file/d/1UX3MFRwwctbhOMI4dXwk3a0QV-7KeguW/view" },
];

/* ----------------------------- Seção 08/09/10 ----------------------------- */
export const LAB_CARDS = [
  { icon: "recycle", title: "Gestão de resíduos", text: "Separação e reaproveitamento: da cozinha escolar ao biodigestor.", photo: "eneva/18", alt: "Estudantes participam de oficina de compostagem e bioeconomia" },
  { icon: "flame", title: "Energia renovável", text: "Compreensão do biogás como fonte de energia produzida a partir de resíduos.", photo: null, alt: "" },
  { icon: "sprout", title: "Hortas pedagógicas", text: "Aproveitamento responsável de nutrientes do biofertilizante.", photo: null, alt: "" },
  { icon: "atom", title: "Aprendizagem interdisciplinar", text: "Ciências, matemática, química e cidadania na prática.", photo: "eneva/04", alt: "Estudante alimenta o biodigestor da escola" },
] as const;

export const EDU_TOPICS = [
  { title: "ODS", text: "Os Objetivos de Desenvolvimento Sustentável como pauta do dia a dia escolar.", photo: "eneva/24", alt: "Painéis dos ODS com a marca Escolas do Futuro" },
  { title: "Compostagem e bioeconomia", text: "Do resíduo da merenda ao nutriente: ciência com a mão na massa.", photo: "eneva/18", alt: "Oficina de compostagem e bioeconomia com estudantes" },
  { title: "Artesanato circular", text: "Reaproveitar materiais para criar, com identidade amazônica.", photo: "municipios/silves/02", alt: "Peças de artesanato circular expostas sobre uma mesa" },
  { title: "Alimentação consciente", text: "Cuidar do que sobra no prato e do que chega à mesa.", photo: "municipios/itapiranga/01", alt: "Merendeira separa resíduos orgânicos na cozinha escolar" },
  { title: "Visitas guiadas", text: "Conhecer o equipamento por dentro, com adultos capacitados.", photo: "eneva/25", alt: "Estudantes e facilitador posam em frente aos painéis do projeto" },
];

export const FOLLOWUP = [
  "Visitas técnicas às escolas",
  "Orientação sobre a alimentação do equipamento",
  "Registro de resíduos",
  "Verificação do funcionamento",
  "Suporte às equipes escolares",
];

/* ----------------------------- Seção 11: escolas ----------------------------- */
export const SCHOOLS = [
  { city: "Manaus", name: "EE Cid Cabral da Silva", people: 300, photo: "eneva/02", alt: "Biodigestor instalado na EE Cid Cabral da Silva, com painel explicativo do projeto" },
  { city: "Rio Preto da Eva", name: "EM Luís Alberto Carvalho Castelo", people: 400, photo: "municipios/rio-preto/01", alt: "Equipe do projeto conversa com moradores e estudantes em Rio Preto da Eva" },
  { city: "Rio Preto da Eva", name: "EM Alegria do Saber", people: 400, photo: "municipios/rio-preto/01", alt: "Registro do projeto em Rio Preto da Eva" },
  { city: "Itapiranga", name: "EM Maria Aparecida Libório Monteiro", people: 100, photo: "municipios/itapiranga/03", alt: "Biodigestor instalado em escola de Itapiranga, com painel do projeto" },
  { city: "Silves", name: "EM Prof. Alda Amazonas Martins", people: 700, photo: "municipios/silves/01", alt: "Quadra coberta de escola em Silves durante atividade do projeto" },
];

/* ----------------------------- Seção 12: edições ----------------------------- */
export const EDITIONS = [
  {
    key: "eneva" as const,
    name: "Eneva 2026",
    tagline: "Tecnologia ambiental e educação em Manaus e no interior do Amazonas.",
    sponsor: "Eneva",
    stats: [
      { v: "1.900", l: "participações em oficinas" },
      { v: "9", l: "biodigestores instalados" },
      { v: "4", l: "municípios" },
    ],
    cities: "Manaus, Rio Preto da Eva, Itapiranga e Silves",
    photo: "eneva/22",
    alt: "Equipe do projeto e representantes da Eneva em uma das escolas",
  },
  {
    key: "novaera" as const,
    name: "Nova Era 2026",
    tagline: "Educação sustentável e valorização da identidade amazônica.",
    sponsor: "Nova Era",
    stats: [
      { v: "426", l: "participações em oficinas" },
      { v: "1", l: "escola" },
      { v: "Manaus", l: "município" },
    ],
    cities: "Manaus",
    photo: "kambeba/03",
    alt: "Plateia de estudantes em auditório durante a ação da Gramática Kambeba",
    extra: "Frente cultural associada: Gramática Kambeba. Seus resultados não se misturam aos indicadores de biodigestores.",
  },
];

/* ----------------------------- Seção 13: galeria ----------------------------- */
export type Theme = "instalacao" | "oficinas" | "formacao" | "acompanhamento" | "lancamento" | "biofertilizante" | "cultura";
export const THEME_LABEL: Record<Theme, string> = {
  instalacao: "Instalação", oficinas: "Oficinas", formacao: "Formação", acompanhamento: "Acompanhamento",
  lancamento: "Lançamento", biofertilizante: "Biofertilizante", cultura: "Cultura amazônica",
};
export type Municipality = "Manaus" | "Rio Preto da Eva" | "Itapiranga" | "Silves";

export interface Photo {
  src: string; alt: string; caption: string; edition: EditionKey; theme: Theme; city?: Municipality;
}

const E = (n: string, theme: Theme, caption: string, alt: string, city?: Municipality): Photo => ({ src: `eneva/${n}`, edition: "eneva", theme, caption, alt, city });
const K = (n: string, caption: string, alt: string, theme: Theme = "cultura"): Photo => ({ src: `kambeba/${n}`, edition: "novaera", theme, caption, alt, city: "Manaus" });

export const GALLERY: Photo[] = [
  E("02", "instalacao", "Biodigestor instalado na escola", "Biodigestor instalado no pátio com painel \"Do lixo à energia\"", "Manaus"),
  E("01", "oficinas", "Estudantes e o painel \"Cuidando melhor do nosso resíduo\"", "Grupo de estudantes ao lado do biodigestor e do painel do projeto"),
  E("03", "oficinas", "Alimentando o biodigestor", "Resíduos orgânicos sendo despejados no funil do biodigestor"),
  E("04", "oficinas", "Estudante opera o funil", "Estudante segura o funil do biodigestor com apoio de colegas"),
  E("21", "lancamento", "Lançamento com a equipe do projeto", "Equipe do projeto em frente aos painéis do lançamento"),
  E("22", "lancamento", "Parceiros e equipe no lançamento", "Representante da Eneva e equipe do projeto posam juntos"),
  E("27", "lancamento", "Lançamento com a comunidade escolar", "Equipe, direção da escola e parceiros em frente ao painel colorido"),
  E("28", "lancamento", "Mesa de abertura", "Mesa de abertura do lançamento em quadra escolar"),
  E("20", "oficinas", "Auditório escolar cheio", "Estudantes reunidos em pátio coberto durante atividade"),
  E("23", "oficinas", "Palestra na quadra", "Palestrante diante de estudantes em quadra coberta", "Manaus"),
  E("24", "oficinas", "Painéis dos ODS", "Painéis de madeira com os Objetivos de Desenvolvimento Sustentável", "Manaus"),
  E("25", "oficinas", "Visita com estudantes", "Estudantes uniformizados posam com facilitador do projeto"),
  E("26", "oficinas", "Estudantes no dia de atividades", "Grupo de estudantes em frente a painel colorido"),
  E("18", "oficinas", "Compostagem e bioeconomia", "Estudantes em oficina de compostagem e bioeconomia"),
  E("19", "oficinas", "ODS em movimento", "Estudantes montam painel de ODS durante oficina"),
  E("05", "instalacao", "Equipamento HomeBiogas", "Biodigestor HomeBiogas com funil de alimentação"),
  E("10", "instalacao", "Biodigestor pronto para uso", "Biodigestor visto de cima, com o funil de alimentação"),
  E("11", "instalacao", "Estrutura de proteção do equipamento", "Biodigestor sob estrutura metálica amarela em corredor da escola"),
  E("12", "instalacao", "Instalação concluída", "Biodigestor ao lado do reservatório de biofertilizante"),
  E("09", "instalacao", "Equipe de instalação", "Equipe de instalação ao lado do biodigestor"),
  E("13", "instalacao", "Montagem das conexões", "Técnico faz conexões na montagem do biodigestor"),
  E("14", "instalacao", "Montagem em andamento", "Manta do biodigestor aberta no chão durante a montagem"),
  E("15", "instalacao", "Equipe técnica", "Dois técnicos ao lado do biodigestor"),
  E("16", "instalacao", "Preparação do local", "Trabalhadores montam a estrutura de proteção ao ar livre"),
  E("30", "instalacao", "Equipamento antes do enchimento", "Biodigestor estendido em área coberta da escola"),
  E("29", "instalacao", "Logística de materiais", "Embarque de materiais em margem de rio"),
  E("17", "acompanhamento", "Cozinha escolar", "Profissional trabalha na cozinha da escola com equipamento do projeto"),
  E("06", "biofertilizante", "Biofertilizante envasado", "Garrafas de biofertilizante identificadas com a marca do projeto"),
  E("07", "biofertilizante", "Modo de uso no rótulo", "Mãos seguram garrafas de biofertilizante com rótulo do projeto"),
  E("08", "biofertilizante", "Saída do biofertilizante", "Torneira do reservatório de biofertilizante"),
  { src: "municipios/silves/01", edition: "eneva", theme: "oficinas", city: "Silves", caption: "Atividade na quadra em Silves", alt: "Estudantes reunidos em quadra coberta de escola em Silves" },
  { src: "municipios/silves/02", edition: "eneva", theme: "oficinas", city: "Silves", caption: "Artesanato circular", alt: "Peças de artesanato circular sobre mesa" },
  { src: "municipios/silves/03", edition: "eneva", theme: "oficinas", city: "Silves", caption: "Dinâmica com estudantes", alt: "Facilitadora conduz atividade com crianças no pátio" },
  { src: "municipios/itapiranga/01", edition: "eneva", theme: "oficinas", city: "Itapiranga", caption: "Separação de resíduos na cozinha", alt: "Merendeira separa resíduos orgânicos na cozinha" },
  { src: "municipios/itapiranga/02", edition: "eneva", theme: "formacao", city: "Itapiranga", caption: "Treinamento da equipe escolar", alt: "Equipe escolar em sala de treinamento com facilitadora" },
  { src: "municipios/itapiranga/03", edition: "eneva", theme: "instalacao", city: "Itapiranga", caption: "Biodigestor instalado", alt: "Biodigestor instalado com painel explicativo e reservatório" },
  { src: "municipios/rio-preto/01", edition: "eneva", theme: "oficinas", city: "Rio Preto da Eva", caption: "Conversa com a comunidade", alt: "Equipe conversa com moradores e estudantes" },
  { src: "municipios/manaus/01", edition: "eneva", theme: "oficinas", city: "Manaus", caption: "Atividade com estudantes", alt: "Estudantes assistem a atividade em quadra com painel colorido" },
  K("01", "Nova Gramática da Língua Kambeba", "Exemplares da Nova Gramática da Língua Kambeba"),
  K("02", "Estudante com a Gramática Kambeba", "Estudante segura a Gramática Kambeba diante de painel colorido"),
  K("03", "Auditório com estudantes", "Estudantes e equipe posam em auditório"),
  K("04", "Plateia no auditório", "Plateia de estudantes em auditório"),
  K("12", "Roda de conversa", "Conversa no palco durante a ação cultural"),
  K("17", "Detalhe da publicação", "Detalhe da Nova Gramática da Língua Kambeba"),
];

export const GALLERY_FILTERS = {
  edition: [{ k: "all", l: "Todas" }, { k: "eneva", l: "Eneva" }, { k: "novaera", l: "Nova Era" }],
  theme: (Object.keys(THEME_LABEL) as Theme[]).map((k) => ({ k, l: THEME_LABEL[k] })),
  city: ["Manaus", "Rio Preto da Eva", "Itapiranga", "Silves"] as Municipality[],
};

export const REELS = [
  { id: "geral", title: "Lançamento na EE Cid Cabral da Silva", edition: "Eneva" },
  { id: "oficina1", title: "Oficina com estudantes", edition: "Eneva" },
  { id: "externa", title: "Área externa e biodigestor", edition: "Eneva" },
  { id: "quadra", title: "Estudantes na quadra", edition: "Eneva" },
];

/* Depoimentos em vídeo (Rio Preto da Eva) — uso de imagem e voz autorizado pelo cliente */
export const DEPOIMENTOS = [
  { id: "d01", school: "Rio Preto da Eva", title: "Depoimento 01" },
  { id: "d02", school: "Rio Preto da Eva", title: "Depoimento 02" },
  { id: "d03", school: "Rio Preto da Eva", title: "Depoimento 03" },
  { id: "d04", school: "Rio Preto da Eva", title: "Depoimento 04" },
  { id: "d05", school: "Rio Preto da Eva", title: "Depoimento 05" },
  { id: "d08", school: "Rio Preto da Eva", title: "Depoimento 06" },
  { id: "d09", school: "Rio Preto da Eva", title: "Depoimento 07" },
  { id: "d10", school: "Rio Preto da Eva", title: "Depoimento 08" },
  { id: "d11", school: "Rio Preto da Eva", title: "Depoimento 09" },
  { id: "d12", school: "Rio Preto da Eva", title: "Depoimento 10" },
];

/* ----------------------------- Seção 14: mídia ----------------------------- */
export const MEDIA_TOTALS = {
  total: 59, launch: 43, continuity: 16,
  byType: [
    { k: "Portais", v: 30 }, { k: "TV", v: 12 }, { k: "Rádio", v: 7 }, { k: "Redes sociais", v: 10 },
  ],
  clippings: {
    launch: "https://drive.google.com/file/d/1Q6ARWfYlaa-eQYjAe1LaN43hP_UBek5m/view",
    continuity: "https://drive.google.com/file/d/1QM7Vx6Bk530o6MGZELVMYmlVacoSN89v/view",
  },
};

export interface Clip { vehicle: string; title: string; date: string; medium: "Portal" | "TV" | "Rádio"; href: string; featured?: boolean }
// Manchetes e links originais conforme os relatórios de clipping (curadoria; sem valores financeiros).
export const CLIPS: Clip[] = [
  { vehicle: "A Crítica", title: "Projeto transforma escolas públicas do Amazonas em espaços de produção de energia e aprendizado", date: "2026-08-03", medium: "Portal", href: "https://www.acritica.com/geral/projeto-transforma-escolas-publicas-do-amazonas-em-espacos-de-produc-o-de-energia-e-aprendizado-1.411405", featured: true },
  { vehicle: "Tech Amazônia", title: "Escolas do AM passam a gerar o próprio gás de cozinha com biodigestor", date: "2026-08-07", medium: "Portal", href: "https://techamazonia.com/escolas-do-am-passam-a-gerar-o-proprio-gas-de-cozinha-com-biodigestor/", featured: true },
  { vehicle: "Amazonas Atual", title: "Mais três municípios do AM serão beneficiados pelo projeto Escolas do Futuro com apoio da Eneva", date: "2026-09-16", medium: "Portal", href: "https://amazonasatual.com.br/mais-tres-municipios-do-am-serao-beneficiados-pelo-projeto-escolas-do-futuro-com-apoio-da-eneva/", featured: true },
  { vehicle: "TV Amazonas · Bom Dia Amazônia", title: "Reciclando sobras: resíduos orgânicos são transformados em produtos naturais", date: "2026-11-24", medium: "TV", href: "https://g1.globo.com/am/amazonas/videos-bom-dia-amazonia/video/reciclando-sobras-residuos-organicos-sao-transformados-em-produtos-naturais-15276286.ghtml", featured: true },
  { vehicle: "ALEAM", title: "Projeto Escolas do Futuro incentiva mudança de consciência ambiental", date: "2026-08-10", medium: "Portal", href: "https://www.aleam.gov.br/adjuto-afonso-destaca-projeto-escolas-do-futuro-e-mudanca-de-consciencia-ambiental/" },
  { vehicle: "Jovem Pan News Manaus", title: "Escolas públicas do Amazonas receberão biodigestores para gerar energia e biofertilizante", date: "2026-08-04", medium: "Portal", href: "https://jpnewsmanaus.com.br/escolas-publicas-do-amazonas-receberao-biodigestores-para-gerar-energia-e-biofertilizante/" },
  { vehicle: "Amazonas 1", title: "Escolas do Futuro leva biodigestores a mais três municípios do Amazonas", date: "2026-09-16", medium: "Portal", href: "https://amazonas1.com.br/escolas-do-futuro-leva-biodigestores-a-mais-tres-municipios-do-amazonas/" },
  { vehicle: "Fato Amazônico", title: "Projeto inovador transforma escolas públicas do Amazonas em espaços de produção de energia e aprendizado", date: "2026-07-30", medium: "Portal", href: "https://fatoamazonico.com.br/projeto-inovador-transforma-escolas-publicas-do-amazonas-em-espacos-de-producao-de-energia-e-aprendizado/" },
  { vehicle: "Mário Adolfo", title: "Projeto transforma escolas públicas do AM em espaços de produção de energia e aprendizado", date: "2026-08-07", medium: "Portal", href: "https://marioadolfo.com/projeto-transforma-escolas-publicas-do-am-em-espacos-de-producao-de-energia-e-aprendizado/" },
  { vehicle: "TV Band Amazonas · Amazonas Quero Mudar", title: "Lançamento do projeto Escolas do Futuro", date: "2026-08-17", medium: "TV", href: "https://www.youtube.com/live/IxvOLXfft4g" },
  { vehicle: "Rádio CBN · Estação CBN", title: "Entrevista sobre o projeto Escolas do Futuro", date: "2026-08-05", medium: "Rádio", href: "https://www.youtube.com/live/lfQ5V52w1uc" },
  { vehicle: "Rádio Rios · Jornal Rios de Notícias", title: "Entrevista sobre a ampliação do projeto", date: "2026-12-02", medium: "Rádio", href: "https://www.youtube.com/live/1v_Dkvd59B0" },
];

/* ----------------------------- Seção 15: referências ----------------------------- */
export const ODS = [
  { n: 4, label: "Educação de qualidade", color: "#C5192D" },
  { n: 7, label: "Energia limpa e acessível", color: "#FCC30B" },
  { n: 11, label: "Cidades e comunidades sustentáveis", color: "#F99D26" },
  { n: 12, label: "Consumo e produção responsáveis", color: "#BF8B2E" },
  { n: 13, label: "Ação climática", color: "#407F46" },
];

/** Os 17 ODS; os de ODS (acima) são os ligados ao projeto. */
export const ODS_ALL = [
  "Erradicação da pobreza", "Fome zero e agricultura sustentável", "Saúde e bem-estar", "Educação de qualidade", "Igualdade de gênero", "Água potável e saneamento",
  "Energia limpa e acessível", "Trabalho decente e crescimento econômico", "Indústria, inovação e infraestrutura", "Redução das desigualdades", "Cidades e comunidades sustentáveis", "Consumo e produção responsáveis",
  "Ação contra a mudança global do clima", "Vida na água", "Vida terrestre", "Paz, justiça e instituições eficazes", "Parcerias e meios de implementação",
];

export const REFS = [
  { name: "UNESCO — EDS 2030", use: "Formação docente e aprendizagem prática", href: "https://www.unesco.org/en/articles/education-sustainable-development-roadmap" },
  { name: "UNESCO — Greening Education Partnership", use: "Sustentabilidade na infraestrutura e rotina escolar", href: "https://www.unesco.org/en/articles/green-school-quality-standard-greening-every-learning-environment" },
  { name: "Agenda 2030", use: "Conexão entre educação, energia e circularidade", href: "https://brasil.un.org/pt-br/sdgs" },
  { name: "PNUMA — Food Waste Index", use: "Prevenção e mensuração do desperdício", href: "https://www.unep.org/resources/publication/food-waste-index-report-2024" },
];

/* ----------------------------- Seção 16/17: expansão e visão ----------------------------- */
/** Logo em public/brand/parceiros/. Sem arquivo, o nome aparece escrito. */
export const PARTNERS: { name: string; logo?: string }[] = [
  { name: "Eneva", logo: "/brand/parceiros/eneva.webp" },
  { name: "Nova Era", logo: "/brand/parceiros/nova-era.webp" },
  { name: "Vetanco", logo: "/brand/parceiros/vetanco.webp" },
  { name: "Incopostes", logo: "/brand/parceiros/incopostes.webp" },
];

export const EXPANSION_2027: { name: string; schools?: number }[] = [
  { name: "Eneva", schools: 25 },
  { name: "Google", schools: 9 },
  { name: "TAG", schools: 14 },
  { name: "Siemens", schools: 6 },
  { name: "Nova Era", schools: 1 },
  { name: "INNOVA", schools: 1 },
  { name: "TKE", schools: 1 },
];
export const EXPANSION_BLOCKS = [
  { title: "Implantação", text: "Instalação de tecnologias ambientais nas escolas selecionadas.", icon: "wrench" },
  { title: "Formação", text: "Capacitação de educadores, gestores e equipes das cozinhas escolares.", icon: "book" },
  { title: "Monitoramento", text: "Acompanhamento das comunidades escolares e registro de indicadores.", icon: "chart" },
] as const;

export const VISION_2030 = {
  biodigesters: { goal: 200, current: 9 },
  tons: 500,
  people: 90000,
};

export const PARTNER_VALUES = [
  { title: "Infraestrutura ambiental", text: "Biodigestores instalados em escolas públicas, com tecnologia validada e operação por adultos capacitados.", icon: "factory" },
  { title: "Formação e aprendizagem", text: "Educadores, gestores e equipes das cozinhas preparados para integrar a tecnologia à rotina.", icon: "book" },
  { title: "Acompanhamento e evidências de impacto", text: "Visitas técnicas, registro de resíduos e indicadores com data de atualização.", icon: "chart" },
] as const;

export const INTERESTS = [
  "Quero ser parceiro / patrocinador",
  "Solicitar apresentação institucional",
  "Levar o projeto para minha rede de ensino",
  "Imprensa e comunicação",
  "Outro assunto",
] as const;
