export type ActivityId = 'som-e-letra' | 'monte-a-palavra' | 'leitura-cotidiano';

export type IllustrationId =
  | 'card-sound'
  | 'card-syllables'
  | 'card-reading'
  | 'house'
  | 'ball'
  | 'pot'
  | 'table'
  | 'coffee'
  | 'window'
  | 'shoe'
  | 'health-sign'
  | 'grocery-list'
  | 'door-note'
  | 'bus-sign';

export interface ActivityMeta {
  id: ActivityId;
  title: string;
  shortDescription: string;
  instructionSummary: string;
  illustration: IllustrationId;
  illustrationAlt: string;
  questionCount: number;
}

export interface ActivityThemeTokens {
  colorName: 'azul' | 'verde' | 'coral';
  softBg: string;
  softBorder: string;
  markerBg: string;
  strongText: string;
  buttonBg: string;
  buttonHover: string;
  progressFill: string;
  progressTrack: string;
  selectedBg: string;
  selectedBorder: string;
  selectedText: string;
  hoverBorder: string;
  hoverBg: string;
}

export const ACTIVITY_THEMES: Record<ActivityId, ActivityThemeTokens> = {
  'som-e-letra': {
    colorName: 'azul',
    softBg: 'bg-[#EAF2F8]',
    softBorder: 'border-[#B7CFE3]',
    markerBg: 'bg-[#255B8A]',
    strongText: 'text-[#1C476D]',
    buttonBg: 'bg-[#255B8A]',
    buttonHover: 'hover:bg-[#1C476D] active:bg-[#163A59]',
    progressFill: 'bg-[#255B8A]',
    progressTrack: 'bg-[#DCE8F2]',
    selectedBg: 'bg-[#EAF2F8]',
    selectedBorder: 'border-[#255B8A]',
    selectedText: 'text-[#1C476D]',
    hoverBorder: 'hover:border-[#255B8A]',
    hoverBg: 'hover:bg-[#EAF2F8]',
  },
  'monte-a-palavra': {
    colorName: 'verde',
    softBg: 'bg-[#E6F2EE]',
    softBorder: 'border-[#B0D4C8]',
    markerBg: 'bg-[#235D52]',
    strongText: 'text-[#1A4840]',
    buttonBg: 'bg-[#235D52]',
    buttonHover: 'hover:bg-[#1A4840] active:bg-[#153A33]',
    progressFill: 'bg-[#235D52]',
    progressTrack: 'bg-[#D6EAE3]',
    selectedBg: 'bg-[#E6F2EE]',
    selectedBorder: 'border-[#235D52]',
    selectedText: 'text-[#1A4840]',
    hoverBorder: 'hover:border-[#235D52]',
    hoverBg: 'hover:bg-[#E6F2EE]',
  },
  'leitura-cotidiano': {
    colorName: 'coral',
    softBg: 'bg-[#FBEFEA]',
    softBorder: 'border-[#E7BFB4]',
    markerBg: 'bg-[#C7644E]',
    strongText: 'text-[#A3422E]',
    buttonBg: 'bg-[#A3422E]',
    buttonHover: 'hover:bg-[#883423] active:bg-[#71291B]',
    progressFill: 'bg-[#C7644E]',
    progressTrack: 'bg-[#F3DDD6]',
    selectedBg: 'bg-[#FBEFEA]',
    selectedBorder: 'border-[#C7644E]',
    selectedText: 'text-[#A3422E]',
    hoverBorder: 'hover:border-[#C7644E]',
    hoverBg: 'hover:bg-[#FBEFEA]',
  },
};

export interface SoundLetterQuestion {
  id: string;
  word: string;
  syllableGuide: string;
  soundExplanation: string;
  spokenText: string;
  correctLetter: string;
  options: [string, string, string];
  hint: string;
  illustration: IllustrationId;
  illustrationAlt: string;
}

export interface BuildWordQuestion {
  id: string;
  targetWord: string;
  spokenText: string;
  correctSyllables: string[];
  shuffledSyllables: string[];
  hint: string;
  illustration: IllustrationId;
  illustrationAlt: string;
}

export interface DailyReadingQuestion {
  id: string;
  contextLabel: string;
  documentStyle: 'sign' | 'list' | 'note' | 'transit';
  documentTitle: string;
  documentLines: string[];
  spokenText: string;
  question: string;
  options: [string, string, string];
  correctIndex: number;
  hint: string;
  illustration: IllustrationId;
  illustrationAlt: string;
}

export const ACTIVITIES_META: ActivityMeta[] = [
  {
    id: 'som-e-letra',
    title: 'Som e letra',
    shortDescription: 'Ouça ou leia uma palavra do dia a dia e escolha com qual letra ela começa.',
    instructionSummary: 'Observe a imagem, leia ou ouça a palavra e selecione a letra inicial.',
    illustration: 'card-sound',
    illustrationAlt: 'Ilustração de ondas sonoras ligadas à letra A em um caderno aberto.',
    questionCount: 4,
  },
  {
    id: 'monte-a-palavra',
    title: 'Monte a palavra',
    shortDescription: 'Junte as sílabas na ordem certa para formar palavras conhecidas.',
    instructionSummary: 'Selecione as sílabas na ordem correta para formar a palavra da imagem.',
    illustration: 'card-syllables',
    illustrationAlt: 'Ilustração de duas fichas de sílabas CA e SA se encaixando.',
    questionCount: 4,
  },
  {
    id: 'leitura-cotidiano',
    title: 'Leitura do cotidiano',
    shortDescription: 'Leia placas, listas e recados curtos para encontrar informações úteis.',
    instructionSummary: 'Leia o texto curto com atenção e escolha a resposta certa para a pergunta.',
    illustration: 'card-reading',
    illustrationAlt: 'Ilustração de uma placa de aviso e uma lista de recados do dia a dia.',
    questionCount: 4,
  },
];

export const SOUND_LETTER_QUESTIONS: SoundLetterQuestion[] = [
  {
    id: 'sl-casa',
    word: 'CASA',
    syllableGuide: 'CA · SA',
    soundExplanation:
      'A palavra CASA (CA · SA) começa com a letra C, que forma o som inicial firme de CA.',
    spokenText: 'Casa. Qual letra representa o som inicial da palavra casa?',
    correctLetter: 'C',
    options: ['C', 'M', 'P'],
    hint: 'Fale devagar o nome do lugar onde moramos e observe qual som aparece bem no começo da palavra.',
    illustration: 'house',
    illustrationAlt: 'Desenho simples e colorido de uma casa com telhado, porta e janela.',
  },
  {
    id: 'sl-bola',
    word: 'BOLA',
    syllableGuide: 'BO · LA',
    soundExplanation:
      'A palavra BOLA (BO · LA) começa com a letra B, que forma o som inicial de BO quando os lábios se juntam.',
    spokenText: 'Bola. Qual letra representa o som inicial da palavra bola?',
    correctLetter: 'B',
    options: ['D', 'B', 'T'],
    hint: 'Diga devagar o nome do objeto da imagem e repare no primeiro som que sai quando os lábios se juntam.',
    illustration: 'ball',
    illustrationAlt: 'Desenho simples e colorido de uma bola com gomos.',
  },
  {
    id: 'sl-panela',
    word: 'PANELA',
    syllableGuide: 'PA · NE · LA',
    soundExplanation:
      'A palavra PANELA (PA · NE · LA) começa com a letra P, que forma o som inicial curto de PA.',
    spokenText: 'Panela. Qual letra representa o som inicial da palavra panela?',
    correctLetter: 'P',
    options: ['F', 'V', 'P'],
    hint: 'Pronuncie devagar o nome do utensílio usado para cozinhar e perceba o som curto que abre a palavra.',
    illustration: 'pot',
    illustrationAlt: 'Desenho simples e colorido de uma panela com tampa e duas alças.',
  },
  {
    id: 'sl-mesa',
    word: 'MESA',
    syllableGuide: 'ME · SA',
    soundExplanation:
      'A palavra MESA (ME · SA) começa com a letra M, que forma o som inicial suave de ME.',
    spokenText: 'Mesa. Qual letra representa o som inicial da palavra mesa?',
    correctLetter: 'M',
    options: ['L', 'M', 'N'],
    hint: 'Diga devagar o nome do móvel da imagem e observe o som suave que aparece bem no início.',
    illustration: 'table',
    illustrationAlt: 'Desenho simples e colorido de uma mesa retangular com quatro pés.',
  },
];

export const BUILD_WORD_QUESTIONS: BuildWordQuestion[] = [
  {
    id: 'bw-casa',
    targetWord: 'CASA',
    spokenText: 'Casa. Monte a palavra casa usando as sílabas.',
    correctSyllables: ['CA', 'SA'],
    shuffledSyllables: ['SA', 'CA'],
    hint: 'Fale devagar o nome do que aparece na imagem, em duas partes, e perceba qual som vem primeiro e qual termina a palavra.',
    illustration: 'house',
    illustrationAlt: 'Desenho simples de uma casa com telhado, porta e janela.',
  },
  {
    id: 'bw-cafe',
    targetWord: 'CAFÉ',
    spokenText: 'Café. Monte a palavra café usando as sílabas.',
    correctSyllables: ['CA', 'FÉ'],
    shuffledSyllables: ['FÉ', 'CA'],
    hint: 'Pronuncie o nome da bebida da imagem em duas partes e repare qual pedaço tem o som mais forte no final.',
    illustration: 'coffee',
    illustrationAlt: 'Desenho simples de uma xícara de café quente com pires.',
  },
  {
    id: 'bw-janela',
    targetWord: 'JANELA',
    spokenText: 'Janela. Monte a palavra janela usando as sílabas.',
    correctSyllables: ['JA', 'NE', 'LA'],
    shuffledSyllables: ['LA', 'JA', 'NE'],
    hint: 'Fale devagar o nome do objeto da imagem em três partes pausadas e acompanhe a ordem dos sons do começo até o fim.',
    illustration: 'window',
    illustrationAlt: 'Desenho simples de uma janela aberta com folhas laterais.',
  },
  {
    id: 'bw-sapato',
    targetWord: 'SAPATO',
    spokenText: 'Sapato. Monte a palavra sapato usando as sílabas.',
    correctSyllables: ['SA', 'PA', 'TO'],
    shuffledSyllables: ['TO', 'PA', 'SA'],
    hint: 'Diga o nome do calçado da imagem em três partes e compare cada som que você fala com as sílabas disponíveis.',
    illustration: 'shoe',
    illustrationAlt: 'Desenho simples de um sapato de uso diário com cadarço.',
  },
];

export const DAILY_READING_QUESTIONS: DailyReadingQuestion[] = [
  {
    id: 'dr-posto',
    contextLabel: 'Placa de atendimento',
    documentStyle: 'sign',
    documentTitle: 'POSTO DE SAÚDE',
    documentLines: [
      'Atendimento: segunda a sexta-feira',
      'Horário: das 7h às 17h',
      'Traga documento com foto e cartão do SUS.',
    ],
    spokenText:
      'Placa de atendimento: Posto de Saúde. Atendimento de segunda a sexta-feira. Horário: das 7 horas às 17 horas. Traga documento com foto e cartão do SUS. Pergunta: Em qual horário o posto de saúde funciona?',
    question: 'Em qual horário o posto de saúde funciona?',
    options: ['Das 7h às 17h', 'Das 8h às 12h', 'Somente aos sábados'],
    correctIndex: 0,
    hint: 'Procure no texto a linha que informa os horários de atendimento.',
    illustration: 'health-sign',
    illustrationAlt: 'Desenho simples de uma placa de posto de saúde com símbolo de cruz.',
  },
  {
    id: 'dr-feira',
    contextLabel: 'Lista de compras',
    documentStyle: 'list',
    documentTitle: 'Lista da feira',
    documentLines: [
      '2 kg de arroz',
      '1 kg de feijão',
      '6 bananas',
      '1 dúzia de ovos',
      '1 maço de couve',
    ],
    spokenText:
      'Lista da feira: 2 quilos de arroz, 1 quilo de feijão, 6 bananas, 1 dúzia de ovos, 1 maço de couve. Pergunta: Quantas bananas estão na lista de compras?',
    question: 'Quantas bananas estão na lista de compras?',
    options: ['2 bananas', '6 bananas', '12 bananas'],
    correctIndex: 1,
    hint: 'Releia a lista até encontrar a fruta pedida na pergunta e observe a quantidade ao lado dela.',
    illustration: 'grocery-list',
    illustrationAlt: 'Desenho simples de uma folha de lista de compras com itens marcados.',
  },
  {
    id: 'dr-recado',
    contextLabel: 'Recado de casa',
    documentStyle: 'note',
    documentTitle: 'Recado para Ana',
    documentLines: [
      'Fui à padaria comprar pão e leite.',
      'Volto às 18h.',
      'A chave reserva ficou com a vizinha Dona Rosa.',
      '— Carlos',
    ],
    spokenText:
      'Recado para Ana: Fui à padaria comprar pão e leite. Volto às 18 horas. A chave reserva ficou com a vizinha Dona Rosa. Assinado, Carlos. Pergunta: Com quem ficou a chave reserva?',
    question: 'Com quem ficou a chave reserva?',
    options: ['Na padaria', 'Com a vizinha Dona Rosa', 'Com Carlos'],
    correctIndex: 1,
    hint: 'Releia o trecho do recado que menciona a chave para descobrir com quem ela ficou.',
    illustration: 'door-note',
    illustrationAlt: 'Desenho simples de um bilhete de papel com uma pequena chave ao lado.',
  },
  {
    id: 'dr-onibus',
    contextLabel: 'Aviso de transporte',
    documentStyle: 'transit',
    documentTitle: 'LINHA 304 — CENTRO / TERMINAL SUL',
    documentLines: [
      'Saídas a cada 20 minutos.',
      'Primeiro ônibus: 5h30',
      'Último ônibus: 23h',
    ],
    spokenText:
      'Aviso de transporte: Linha 304, Centro e Terminal Sul. Saídas a cada 20 minutos. Primeiro ônibus às 5 e meia. Último ônibus às 23 horas. Pergunta: Qual é o horário do último ônibus?',
    question: 'Qual é o horário do último ônibus?',
    options: ['5h30', '20h', '23h'],
    correctIndex: 2,
    hint: 'Procure no final do aviso a linha que informa o último horário de saída.',
    illustration: 'bus-sign',
    illustrationAlt: 'Desenho simples de uma placa de parada de ônibus.',
  },
];

export function getActivityMeta(id: ActivityId): ActivityMeta {
  const found = ACTIVITIES_META.find((item) => item.id === id);
  if (!found) {
    return ACTIVITIES_META[0];
  }
  return found;
}
