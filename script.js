'use strict';

/* ==========================================================================
   Palavra em Jogo — Lógica, dados e interações (JavaScript puro)
   Organização do arquivo:
   1. Configurações e dados das atividades
   2. Ilustrações e ícones em SVG
   3. Estado atual da aplicação
   4. Leitura em voz alta (Web Speech API)
   5. Funções auxiliares de texto, progresso e acessibilidade
   6. Montagem das telas (cabeçalho, início, minijogos e conclusão)
   7. Eventos e ações da pessoa usuária
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIGURAÇÕES E DADOS DAS ATIVIDADES
   -------------------------------------------------------------------------- */

// Tamanhos de texto disponíveis em pixels (padrão: 18 px)
const TAMANHOS_TEXTO = [16, 18, 20, 22, 24];
const TAMANHO_TEXTO_PADRAO = 18;

// Chaves usadas para lembrar as preferências de texto e áudio no navegador
const CHAVE_TEXTO = 'palavra-em-jogo:text-size';
const CHAVE_AUDIO = 'palavra-em-jogo:audio-enabled';

// Nomes naturais das letras em português do Brasil para leitura em voz alta
const NOMES_LETRAS_PTBR = {
  A: 'a',
  B: 'bê',
  C: 'cê',
  D: 'dê',
  E: 'é',
  F: 'éfe',
  G: 'gê',
  H: 'agá',
  I: 'i',
  J: 'jóta',
  K: 'cá',
  L: 'éle',
  M: 'ême',
  N: 'êne',
  O: 'ó',
  P: 'pê',
  Q: 'quê',
  R: 'érre',
  S: 'ésse',
  T: 'tê',
  U: 'u',
  V: 'vê',
  W: 'dáblio',
  X: 'xis',
  Y: 'ípsilon',
  Z: 'zê',
};

// Informações principais e cor de destaque de cada minijogo
const ATIVIDADES = [
  {
    id: 'som-e-letra',
    titulo: 'Som e letra',
    classeTema: 'tema-azul',
    descricaoCurta:
      'Ouça ou leia uma palavra do dia a dia e escolha com qual letra ela começa.',
    ilustracao: 'card-sound',
    descricaoImagem: 'Ilustração de ondas sonoras ligadas à letra A em um caderno aberto.',
    quantidadeQuestoes: 4,
  },
  {
    id: 'monte-a-palavra',
    titulo: 'Monte a palavra',
    classeTema: 'tema-verde',
    descricaoCurta: 'Junte as sílabas na ordem certa para formar palavras conhecidas.',
    ilustracao: 'card-syllables',
    descricaoImagem: 'Ilustração de duas fichas de sílabas CA e SA se encaixando.',
    quantidadeQuestoes: 4,
  },
  {
    id: 'leitura-cotidiano',
    titulo: 'Leitura do cotidiano',
    classeTema: 'tema-coral',
    descricaoCurta: 'Leia placas, listas e recados curtos para encontrar informações úteis.',
    ilustracao: 'card-reading',
    descricaoImagem: 'Ilustração de uma placa de aviso e uma lista de recados do dia a dia.',
    quantidadeQuestoes: 4,
  },
];

// Questões do Minijogo 1: Som e letra (as dicas orientam sem revelar a resposta)
const QUESTOES_SOM_LETRA = [
  {
    id: 'sl-casa',
    palavra: 'CASA',
    silabas: 'CA · SA',
    explicacaoSom:
      'A palavra CASA (CA · SA) começa com a letra C, que forma o som inicial firme de CA.',
    textoFalado: 'Casa. Qual letra representa o som inicial da palavra casa?',
    letraCorreta: 'C',
    opcoes: ['C', 'M', 'P'],
    dica: 'Fale devagar o nome do lugar onde moramos e observe qual som aparece bem no começo da palavra.',
    ilustracao: 'house',
    descricaoImagem: 'Desenho simples e colorido de uma casa com telhado, porta e janela.',
  },
  {
    id: 'sl-bola',
    palavra: 'BOLA',
    silabas: 'BO · LA',
    explicacaoSom:
      'A palavra BOLA (BO · LA) começa com a letra B, que forma o som inicial de BO quando os lábios se juntam.',
    textoFalado: 'Bola. Qual letra representa o som inicial da palavra bola?',
    letraCorreta: 'B',
    opcoes: ['D', 'B', 'T'],
    dica: 'Diga devagar o nome do objeto da imagem e repare no primeiro som que sai quando os lábios se juntam.',
    ilustracao: 'ball',
    descricaoImagem: 'Desenho simples e colorido de uma bola com gomos.',
  },
  {
    id: 'sl-panela',
    palavra: 'PANELA',
    silabas: 'PA · NE · LA',
    explicacaoSom:
      'A palavra PANELA (PA · NE · LA) começa com a letra P, que forma o som inicial curto de PA.',
    textoFalado: 'Panela. Qual letra representa o som inicial da palavra panela?',
    letraCorreta: 'P',
    opcoes: ['F', 'V', 'P'],
    dica: 'Pronuncie devagar o nome do utensílio usado para cozinhar e perceba o som curto que abre a palavra.',
    ilustracao: 'pot',
    descricaoImagem: 'Desenho simples e colorido de uma panela com tampa e duas alças.',
  },
  {
    id: 'sl-mesa',
    palavra: 'MESA',
    silabas: 'ME · SA',
    explicacaoSom:
      'A palavra MESA (ME · SA) começa com a letra M, que forma o som inicial suave de ME.',
    textoFalado: 'Mesa. Qual letra representa o som inicial da palavra mesa?',
    letraCorreta: 'M',
    opcoes: ['L', 'M', 'N'],
    dica: 'Diga devagar o nome do móvel da imagem e observe o som suave que aparece bem no início.',
    ilustracao: 'table',
    descricaoImagem: 'Desenho simples e colorido de uma mesa retangular com quatro pés.',
  },
];

// Questões do Minijogo 2: Monte a palavra
const QUESTOES_MONTE_PALAVRA = [
  {
    id: 'bw-casa',
    palavraAlvo: 'CASA',
    textoFalado: 'Casa. Monte a palavra casa usando as sílabas.',
    silabasCorretas: ['CA', 'SA'],
    silabasEmbaralhadas: ['SA', 'CA'],
    dica: 'Fale devagar o nome do que aparece na imagem, em duas partes, e perceba qual som vem primeiro e qual termina a palavra.',
    ilustracao: 'house',
    descricaoImagem: 'Desenho simples de uma casa com telhado, porta e janela.',
  },
  {
    id: 'bw-cafe',
    palavraAlvo: 'CAFÉ',
    textoFalado: 'Café. Monte a palavra café usando as sílabas.',
    silabasCorretas: ['CA', 'FÉ'],
    silabasEmbaralhadas: ['FÉ', 'CA'],
    dica: 'Pronuncie o nome da bebida da imagem em duas partes e repare qual pedaço tem o som mais forte no final.',
    ilustracao: 'coffee',
    descricaoImagem: 'Desenho simples de uma xícara de café quente com pires.',
  },
  {
    id: 'bw-janela',
    palavraAlvo: 'JANELA',
    textoFalado: 'Janela. Monte a palavra janela usando as sílabas.',
    silabasCorretas: ['JA', 'NE', 'LA'],
    silabasEmbaralhadas: ['LA', 'JA', 'NE'],
    dica: 'Fale devagar o nome do objeto da imagem em três partes pausadas e acompanhe a ordem dos sons do começo até o fim.',
    ilustracao: 'window',
    descricaoImagem: 'Desenho simples de uma janela aberta com folhas laterais.',
  },
  {
    id: 'bw-sapato',
    palavraAlvo: 'SAPATO',
    textoFalado: 'Sapato. Monte a palavra sapato usando as sílabas.',
    silabasCorretas: ['SA', 'PA', 'TO'],
    silabasEmbaralhadas: ['TO', 'PA', 'SA'],
    dica: 'Diga o nome do calçado da imagem em três partes e compare cada som que você fala com as sílabas disponíveis.',
    ilustracao: 'shoe',
    descricaoImagem: 'Desenho simples de um sapato de uso diário com cadarço.',
  },
];

// Questões do Minijogo 3: Leitura do cotidiano
const QUESTOES_LEITURA = [
  {
    id: 'dr-posto',
    contexto: 'Placa de atendimento',
    estiloDocumento: 'placa',
    tituloDocumento: 'POSTO DE SAÚDE',
    linhasDocumento: [
      'Atendimento: segunda a sexta-feira',
      'Horário: das 7h às 17h',
      'Traga documento com foto e cartão do SUS.',
    ],
    textoFalado:
      'Placa de atendimento: Posto de Saúde. Atendimento de segunda a sexta-feira. Horário: das 7 horas às 17 horas. Traga documento com foto e cartão do SUS. Pergunta: Em qual horário o posto de saúde funciona?',
    pergunta: 'Em qual horário o posto de saúde funciona?',
    opcoes: ['Das 7h às 17h', 'Das 8h às 12h', 'Somente aos sábados'],
    indiceCorreto: 0,
    dica: 'Procure no texto a linha que informa os horários de atendimento.',
    ilustracao: 'health-sign',
    descricaoImagem: 'Desenho simples de uma placa de posto de saúde com símbolo de cruz.',
  },
  {
    id: 'dr-feira',
    contexto: 'Lista de compras',
    estiloDocumento: 'lista',
    tituloDocumento: 'Lista da feira',
    linhasDocumento: [
      '2 kg de arroz',
      '1 kg de feijão',
      '6 bananas',
      '1 dúzia de ovos',
      '1 maço de couve',
    ],
    textoFalado:
      'Lista da feira: 2 quilos de arroz, 1 quilo de feijão, 6 bananas, 1 dúzia de ovos, 1 maço de couve. Pergunta: Quantas bananas estão na lista de compras?',
    pergunta: 'Quantas bananas estão na lista de compras?',
    opcoes: ['2 bananas', '6 bananas', '12 bananas'],
    indiceCorreto: 1,
    dica: 'Releia a lista até encontrar a fruta pedida na pergunta e observe a quantidade ao lado dela.',
    ilustracao: 'grocery-list',
    descricaoImagem: 'Desenho simples de uma folha de lista de compras com itens marcados.',
  },
  {
    id: 'dr-recado',
    contexto: 'Recado de casa',
    estiloDocumento: 'recado',
    tituloDocumento: 'Recado para Ana',
    linhasDocumento: [
      'Fui à padaria comprar pão e leite.',
      'Volto às 18h.',
      'A chave reserva ficou com a vizinha Dona Rosa.',
      '— Carlos',
    ],
    textoFalado:
      'Recado para Ana: Fui à padaria comprar pão e leite. Volto às 18 horas. A chave reserva ficou com a vizinha Dona Rosa. Assinado, Carlos. Pergunta: Com quem ficou a chave reserva?',
    pergunta: 'Com quem ficou a chave reserva?',
    opcoes: ['Na padaria', 'Com a vizinha Dona Rosa', 'Com Carlos'],
    indiceCorreto: 1,
    dica: 'Releia o trecho do recado que menciona a chave para descobrir com quem ela ficou.',
    ilustracao: 'door-note',
    descricaoImagem: 'Desenho simples de um bilhete de papel com uma pequena chave ao lado.',
  },
  {
    id: 'dr-onibus',
    contexto: 'Aviso de transporte',
    estiloDocumento: 'aviso',
    tituloDocumento: 'LINHA 304 — CENTRO / TERMINAL SUL',
    linhasDocumento: [
      'Saídas a cada 20 minutos.',
      'Primeiro ônibus: 5h30',
      'Último ônibus: 23h',
    ],
    textoFalado:
      'Aviso de transporte: Linha 304, Centro e Terminal Sul. Saídas a cada 20 minutos. Primeiro ônibus às 5 e meia. Último ônibus às 23 horas. Pergunta: Qual é o horário do último ônibus?',
    pergunta: 'Qual é o horário do último ônibus?',
    opcoes: ['5h30', '20h', '23h'],
    indiceCorreto: 2,
    dica: 'Procure no final do aviso a linha que informa o último horário de saída.',
    ilustracao: 'bus-sign',
    descricaoImagem: 'Desenho simples de uma placa de parada de ônibus.',
  },
];

/* --------------------------------------------------------------------------
   2. ILUSTRAÇÕES E ÍCONES EM SVG
   Todos os desenhos seguem a mesma paleta e espessura de traço de caderno.
   -------------------------------------------------------------------------- */

const CORES_SVG = {
  traco: '#263238',
  azul: '#255B8A',
  azulClaro: '#D8E7F5',
  verde: '#235D52',
  verdeClaro: '#D6EAE3',
  coral: '#C7644E',
  coralClaro: '#F6DDD5',
  ocre: '#D5A746',
  ocreClaro: '#F8E9C1',
  papelSombra: '#EFE9DB',
  cartao: '#FFFDF8',
};

// Gera os ícones pequenos de interface (setas, som, lâmpada, estrela, etc.)
function criarIcone(nome, classeExtra) {
  const classe = classeExtra ? ` class="${classeExtra}"` : '';
  const base =
    'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  switch (nome) {
    case 'seta-esquerda':
      return `<svg ${base}${classe}><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>`;
    case 'seta-direita':
      return `<svg ${base}${classe}><path d="M5 12H19"/><path d="M12 5L19 12L12 19"/></svg>`;
    case 'som-ligado':
      return `<svg ${base}${classe}><path d="M11 5L6 9H2V15H6L11 19V5Z"/><path d="M15.5 8.5C17 10 17 14 15.5 15.5"/><path d="M18.5 5.5C21.5 8.5 21.5 15.5 18.5 18.5"/></svg>`;
    case 'som-desligado':
      return `<svg ${base}${classe}><path d="M11 5L6 9H2V15H6L11 19V5Z"/><path d="M22 9L16 15"/><path d="M16 9L22 15"/></svg>`;
    case 'dica':
      return `<svg ${base}${classe}><path d="M9 18H15"/><path d="M10 22H14"/><path d="M12 2C8.7 2 6 4.7 6 8C6 10.2 7.2 12.1 9 13.2V15H15V13.2C16.8 12.1 18 10.2 18 8C18 4.7 15.3 2 12 2Z"/></svg>`;
    case 'estrela':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F8E9C1" stroke="#D5A746" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${classe}><path d="M12 3L14.8 8.7L21 9.6L16.5 14L17.6 20.2L12 17.2L6.4 20.2L7.5 14L3 9.6L9.2 8.7L12 3Z"/></svg>`;
    case 'acerto':
      return `<svg ${base}${classe}><circle cx="12" cy="12" r="9.5"/><path d="M8.5 12.5L11 15L16 9.5"/></svg>`;
    case 'aviso':
      return `<svg ${base}${classe}><circle cx="12" cy="12" r="9.5"/><path d="M12 8V12.5"/><circle cx="12" cy="16" r="0.8" fill="currentColor" stroke="none"/></svg>`;
    case 'repetir':
      return `<svg ${base}${classe}><path d="M3 12A9 9 0 1 0 6 5.3L3 8"/><path d="M3 3V8H8"/></svg>`;
    case 'limpar':
      return `<svg ${base}${classe}><path d="M20 5H9L2 12L9 19H20A2 2 0 0 0 22 17V7A2 2 0 0 0 20 5Z"/><path d="M12 9L17 14"/><path d="M17 9L12 14"/></svg>`;
    default:
      return '';
  }
}

// Marca do caderno usada no cabeçalho da tela inicial
function criarMarcaCaderno() {
  const c = CORES_SVG;
  return `
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="marca-icone" aria-hidden="true">
      <rect x="6" y="5" width="28" height="30" rx="5" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
      <path d="M12 5V35" stroke="${c.verde}" stroke-width="2" stroke-linecap="round" />
      <path d="M17 13H28" stroke="${c.azul}" stroke-width="2.2" stroke-linecap="round" />
      <path d="M17 20H27" stroke="${c.verde}" stroke-width="2.2" stroke-linecap="round" />
      <path d="M17 27H25" stroke="${c.coral}" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="9" cy="13" r="1.2" fill="${c.ocre}" />
      <circle cx="9" cy="20" r="1.2" fill="${c.ocre}" />
      <circle cx="9" cy="27" r="1.2" fill="${c.ocre}" />
    </svg>
  `;
}

// Mini-ícone colorido de cada atividade no cabeçalho e na conclusão
function criarMiniIconeAtividade(idAtividade) {
  const c = CORES_SVG;
  let conteudo = '';

  if (idAtividade === 'som-e-letra') {
    conteudo = `
      <g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="11" height="16" rx="2.5" fill="${c.azulClaro}" stroke="${c.azul}" stroke-width="1.8" />
        <path d="M6.2 15L8.5 8.8L10.8 15M7 13.2H10" stroke="${c.azul}" stroke-width="1.8" />
        <path d="M17 9.5C18.5 10.7 18.5 13.3 17 14.5" stroke="${c.azul}" stroke-width="1.8" />
        <path d="M19.5 7C22 9.5 22 14.5 19.5 17" stroke="${c.ocre}" stroke-width="1.8" />
      </g>
    `;
  } else if (idAtividade === 'monte-a-palavra') {
    conteudo = `
      <g stroke-linecap="round" stroke-linejoin="round">
        <rect x="2.5" y="6.5" width="8.5" height="11" rx="2" fill="${c.verdeClaro}" stroke="${c.verde}" stroke-width="1.8" />
        <rect x="13" y="6.5" width="8.5" height="11" rx="2" fill="${c.ocreClaro}" stroke="${c.verde}" stroke-width="1.8" />
        <path d="M11 12H13" stroke="${c.verde}" stroke-width="2" />
      </g>
    `;
  } else {
    conteudo = `
      <g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2.5" fill="${c.coralClaro}" stroke="${c.coral}" stroke-width="1.8" />
        <path d="M7 9.5H17" stroke="${c.coral}" stroke-width="1.8" />
        <path d="M7 13.5H15" stroke="${c.traco}" stroke-width="1.8" />
        <path d="M7 16.5H12" stroke="${c.ocre}" stroke-width="1.8" />
      </g>
    `;
  }

  return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icone-mini" aria-hidden="true">${conteudo}</svg>`;
}

// Selo dourado exibido ao finalizar uma atividade
function criarSeloRecompensa() {
  const c = CORES_SVG;
  return `
    <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Selo dourado de recompensa pela conclusão da atividade" class="selo-recompensa-svg">
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M35 60L28 84L40 77L46 85L48 64" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
        <path d="M61 60L68 84L56 77L50 85L48 64" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
        <circle cx="48" cy="40" r="25" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2.2" />
        <circle cx="48" cy="40" r="19" fill="${c.cartao}" stroke="${c.ocre}" stroke-width="2.2" />
        <path d="M48 26L51.8 34.2L60.8 35.3L54.1 41.5L55.9 50.4L48 46L40.1 50.4L41.9 41.5L35.2 35.3L44.2 34.2L48 26Z" fill="${c.ocre}" stroke="${c.traco}" stroke-width="1.8" />
      </g>
    </svg>
  `;
}

// Desenhos das atividades e objetos do cotidiano com descrição acessível
function criarIlustracao(id, descricao, classeCss) {
  const c = CORES_SVG;
  const idTitulo = `titulo-ilustracao-${id}`;
  let desenho = '';

  switch (id) {
    case 'card-sound':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="18" y="16" width="48" height="64" rx="9" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2.2" />
          <rect x="23" y="21" width="38" height="10" rx="4" fill="${c.azulClaro}" />
          <path d="M33 63L42 36L51 63" stroke="${c.azul}" stroke-width="2.6" />
          <path d="M36.5 55H47.5" stroke="${c.azul}" stroke-width="2.6" />
          <path d="M77 39C82 43 82 53 77 57" stroke="${c.azul}" stroke-width="2.2" />
          <path d="M86 31C95 39 95 57 86 65" stroke="${c.azul}" stroke-width="2.2" />
          <path d="M95 23C107 35 107 61 95 73" stroke="${c.ocre}" stroke-width="2.2" />
        </g>`;
      break;
    case 'card-syllables':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="10" y="24" width="46" height="48" rx="9" fill="${c.verdeClaro}" stroke="${c.traco}" stroke-width="2.2" />
          <path d="M29 42C26.5 39.5 21 41 21 48C21 55 26.5 56.5 29 54" stroke="${c.verde}" stroke-width="2.4" />
          <path d="M35 55L40.5 41L46 55M37 51H44" stroke="${c.verde}" stroke-width="2.4" />
          <path d="M58 48H64" stroke="${c.verde}" stroke-width="2.6" />
          <rect x="66" y="24" width="46" height="48" rx="9" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2.2" />
          <path d="M84 43C82.5 41 77 41 77 44.5C77 48 85 48 85 52C85 55.5 78.5 56 76.5 53.5" stroke="${c.traco}" stroke-width="2.2" />
          <path d="M91 55L96.5 41L102 55M93 51H100" stroke="${c.traco}" stroke-width="2.2" />
        </g>`;
      break;
    case 'card-reading':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="16" y="16" width="88" height="64" rx="9" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2.2" />
          <rect x="17" y="17" width="86" height="16" rx="8" fill="${c.coralClaro}" />
          <path d="M16 33H104" stroke="${c.traco}" stroke-width="2" />
          <path d="M28 25H68" stroke="${c.coral}" stroke-width="2.4" />
          <circle cx="91" cy="25" r="3" fill="${c.coral}" />
          <path d="M28 46H90" stroke="${c.traco}" stroke-width="2.2" />
          <path d="M28 57H80" stroke="${c.traco}" stroke-width="2.2" />
          <path d="M28 68H60" stroke="${c.ocre}" stroke-width="2.4" />
        </g>`;
      break;
    case 'house':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="16" y="76" width="88" height="4" rx="2" fill="${c.papelSombra}" />
          <path d="M30 44V76H90V44" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M22 47L60 18L98 47Z" fill="${c.coralClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M77 25V34" stroke="${c.traco}" stroke-width="2" />
          <rect x="52" y="53" width="16" height="23" rx="2" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
          <circle cx="64" cy="65" r="1.4" fill="${c.traco}" />
          <rect x="36" y="52" width="11" height="11" rx="1.5" fill="${c.azulClaro}" stroke="${c.traco}" stroke-width="2" />
          <rect x="73" y="52" width="11" height="11" rx="1.5" fill="${c.azulClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M20 76H100" stroke="${c.traco}" stroke-width="2" />
        </g>`;
      break;
    case 'ball':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="60" cy="80" rx="28" ry="4" fill="${c.papelSombra}" />
          <circle cx="60" cy="48" r="28" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M60 36L69 43L66 54H54L51 43L60 36Z" fill="${c.azulClaro}" stroke="${c.azul}" stroke-width="2" />
          <path d="M60 20V36" stroke="${c.traco}" stroke-width="2" />
          <path d="M84 36L69 43" stroke="${c.traco}" stroke-width="2" />
          <path d="M36 36L51 43" stroke="${c.traco}" stroke-width="2" />
          <path d="M75 71L66 54" stroke="${c.traco}" stroke-width="2" />
          <path d="M45 71L54 54" stroke="${c.traco}" stroke-width="2" />
          <circle cx="60" cy="46" r="3" fill="${c.ocre}" />
        </g>`;
      break;
    case 'pot':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <path d="M46 24C46 20 50 18 50 14" stroke="${c.ocre}" stroke-width="2" />
          <path d="M60 22C60 18 64 16 64 12" stroke="${c.ocre}" stroke-width="2" />
          <path d="M74 24C74 20 78 18 78 14" stroke="${c.ocre}" stroke-width="2" />
          <path d="M32 39C34 32 45 29 60 29C75 29 86 32 88 39H32Z" fill="${c.azulClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M55 29V26C55 24.5 56.5 24 60 24C63.5 24 65 24.5 65 26V29" stroke="${c.traco}" stroke-width="2" />
          <path d="M34 39H86V68C86 73 82 76 77 76H43C38 76 34 73 34 68V39Z" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M34 46H25C23 46 22 48 22 50C22 52 23 54 25 54H34" stroke="${c.coral}" stroke-width="2.2" />
          <path d="M86 46H95C97 46 98 48 98 50C98 52 97 54 95 54H86" stroke="${c.coral}" stroke-width="2.2" />
          <path d="M44 50H76" stroke="${c.azulClaro}" stroke-width="2.2" />
        </g>`;
      break;
    case 'table':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="20" y="75" width="80" height="4" rx="2" fill="${c.papelSombra}" />
          <rect x="18" y="34" width="84" height="10" rx="3" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
          <rect x="27" y="44" width="66" height="7" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M27 51V75" stroke="${c.traco}" stroke-width="2.4" />
          <path d="M93 51V75" stroke="${c.traco}" stroke-width="2.4" />
          <path d="M38 51V69" stroke="${c.traco}" stroke-width="2" />
          <path d="M82 51V69" stroke="${c.traco}" stroke-width="2" />
          <rect x="66" y="23" width="12" height="11" rx="2" fill="${c.azulClaro}" stroke="${c.azul}" stroke-width="2" />
          <path d="M78 26H81C82.5 26 82.5 31 81 31H78" stroke="${c.azul}" stroke-width="1.8" />
        </g>`;
      break;
    case 'coffee':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <path d="M48 28C48 23 52 22 52 17" stroke="${c.ocre}" stroke-width="2" />
          <path d="M60 26C60 21 64 20 64 15" stroke="${c.coral}" stroke-width="2" />
          <path d="M34 36H78V58C78 67 70 73 56 73C42 73 34 67 34 58V36Z" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M38 42H74" stroke="${c.coralClaro}" stroke-width="3" />
          <path d="M78 42H85C90 42 92 45 92 49C92 54 89 57 84 57H78" stroke="${c.traco}" stroke-width="2" />
          <path d="M24 75H88" stroke="${c.verde}" stroke-width="2.4" />
          <path d="M32 79H80" stroke="${c.traco}" stroke-width="2" />
        </g>`;
      break;
    case 'window':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="28" y="18" width="64" height="58" rx="4" fill="${c.azulClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M60 18V76" stroke="${c.traco}" stroke-width="2" />
          <path d="M28 47H92" stroke="${c.traco}" stroke-width="2" />
          <circle cx="76" cy="32" r="6" fill="${c.ocreClaro}" stroke="${c.ocre}" stroke-width="2" />
          <path d="M34 64C42 59 50 61 56 64" stroke="${c.verde}" stroke-width="2.2" />
          <rect x="22" y="76" width="76" height="6" rx="2" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
        </g>`;
      break;
    case 'shoe':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="20" y="73" width="80" height="4" rx="2" fill="${c.papelSombra}" />
          <path d="M28 65V42L44 36L56 48C64 50 76 51 86 54C91 56 94 60 94 65V69H28V65Z" fill="${c.verdeClaro}" stroke="${c.traco}" stroke-width="2" />
          <rect x="26" y="67" width="70" height="6" rx="3" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <path d="M51 44L56 41" stroke="${c.traco}" stroke-width="2" />
          <path d="M56 48L61 45" stroke="${c.traco}" stroke-width="2" />
          <path d="M62 51L66 48" stroke="${c.traco}" stroke-width="2" />
          <path d="M28 54H39V67" stroke="${c.verde}" stroke-width="2.2" />
        </g>`;
      break;
    case 'health-sign':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="20" y="18" width="80" height="54" rx="8" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <rect x="30" y="28" width="24" height="24" rx="5" fill="${c.coralClaro}" stroke="${c.coral}" stroke-width="2" />
          <path d="M42 33V47M35 40H49" stroke="${c.coral}" stroke-width="2.4" />
          <path d="M62 34H90" stroke="${c.traco}" stroke-width="2" />
          <path d="M62 43H84" stroke="${c.traco}" stroke-width="2" />
          <path d="M32 61H88" stroke="${c.ocre}" stroke-width="2" />
          <path d="M60 72V84" stroke="${c.traco}" stroke-width="2" />
        </g>`;
      break;
    case 'grocery-list':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <rect x="30" y="14" width="60" height="68" rx="6" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <rect x="47" y="10" width="26" height="8" rx="3" fill="${c.coralClaro}" stroke="${c.coral}" stroke-width="2" />
          <path d="M40 33L43 36L48 30" stroke="${c.verde}" stroke-width="2" />
          <path d="M54 33H80" stroke="${c.traco}" stroke-width="2" />
          <path d="M40 47L43 50L48 44" stroke="${c.verde}" stroke-width="2" />
          <path d="M54 47H76" stroke="${c.traco}" stroke-width="2" />
          <circle cx="44" cy="61" r="3" fill="${c.ocreClaro}" stroke="${c.ocre}" stroke-width="2" />
          <path d="M54 61H78" stroke="${c.traco}" stroke-width="2" />
        </g>`;
      break;
    case 'door-note':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <path d="M24 20H76V72H24V20Z" fill="${c.ocreClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M45 16H55" stroke="${c.coral}" stroke-width="3" />
          <path d="M34 34H66" stroke="${c.traco}" stroke-width="2" />
          <path d="M34 44H62" stroke="${c.traco}" stroke-width="2" />
          <path d="M34 54H54" stroke="${c.traco}" stroke-width="2" />
          <circle cx="88" cy="40" r="8" fill="${c.coralClaro}" stroke="${c.coral}" stroke-width="2" />
          <circle cx="88" cy="40" r="2.5" fill="${c.coral}" />
          <path d="M88 48V72" stroke="${c.coral}" stroke-width="2" />
          <path d="M88 61H95" stroke="${c.coral}" stroke-width="2" />
          <path d="M88 68H93" stroke="${c.coral}" stroke-width="2" />
        </g>`;
      break;
    case 'bus-sign':
      desenho = `
        <g stroke-linecap="round" stroke-linejoin="round">
          <path d="M40 76V84" stroke="${c.traco}" stroke-width="2.4" />
          <rect x="22" y="18" width="76" height="58" rx="8" fill="${c.cartao}" stroke="${c.traco}" stroke-width="2" />
          <rect x="34" y="28" width="52" height="28" rx="5" fill="${c.coralClaro}" stroke="${c.traco}" stroke-width="2" />
          <path d="M34 42H86" stroke="${c.traco}" stroke-width="2" />
          <path d="M60 28V42" stroke="${c.traco}" stroke-width="2" />
          <circle cx="44" cy="49" r="2.2" fill="${c.ocre}" />
          <circle cx="76" cy="49" r="2.2" fill="${c.ocre}" />
          <circle cx="44" cy="58" r="3" fill="${c.traco}" />
          <circle cx="76" cy="58" r="3" fill="${c.traco}" />
          <path d="M38 67H82" stroke="${c.coral}" stroke-width="2.2" />
        </g>`;
      break;
    default:
      desenho = '';
  }

  return `
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${idTitulo}" class="${classeCss}">
      <title id="${idTitulo}">${escaparHtml(descricao)}</title>
      ${desenho}
    </svg>
  `;
}

/* --------------------------------------------------------------------------
   3. ESTADO ATUAL DA APLICAÇÃO
   Guarda a tela aberta, a questão atual, as respostas e preferências.
   -------------------------------------------------------------------------- */

const estado = {
  tela: 'inicio', // 'inicio' | 'atividade' | 'conclusao'
  atividadeAtual: null, // 'som-e-letra' | 'monte-a-palavra' | 'leitura-cotidiano'
  indiceQuestao: 0,
  letraEscolhida: null,
  silabasSelecionadas: [],
  alternativaEscolhida: null,
  retorno: null, // { status: 'correto' | 'incorreto', titulo, mensagem, podeAvancar, sugerirDica }
  dicaVisivel: false,
  falandoPrincipal: false,
  opcaoFalando: null, // identificador da opção que está sendo lida no momento
  avisoLeitura: null,
  atividadesConcluidas: [],
  tamanhoTexto: carregarTamanhoTexto(),
  audioAtivo: carregarPreferenciaAudio(),
};

// Referências aos elementos fixos da página (index.html)
const elAnuncio = document.getElementById('anuncio-acessivel');
const elCabecalhoEsquerda = document.getElementById('cabecalho-esquerda');
const elConteudoPrincipal = document.getElementById('conteudo-principal');
const elBtnDiminuirTexto = document.getElementById('btn-diminuir-texto');
const elBtnAumentarTexto = document.getElementById('btn-aumentar-texto');
const elRotuloTexto = document.getElementById('rotulo-tamanho-texto');
const elBtnAlternarAudio = document.getElementById('btn-alternar-audio');
const elIconeAudioGlobal = document.getElementById('icone-audio-global');
const elTextoAudioGlobal = document.getElementById('texto-audio-global');

/* --------------------------------------------------------------------------
   4. LEITURA EM VOZ ALTA (WEB SPEECH API)
   Usa apenas o recurso nativo do navegador, sem bibliotecas nem APIs externas.
   -------------------------------------------------------------------------- */

function navegadorSuportaVoz() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

// Interrompe qualquer leitura imediatamente
function pararLeitura() {
  if (navegadorSuportaVoz()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignora erros pontuais ao cancelar fala em navegadores antigos
    }
  }
}

// Lê um texto em português do Brasil somente quando o áudio global está ligado
function falarEmPortugues(texto, aoIniciar, aoTerminar) {
  if (!estado.audioAtivo) {
    return 'desligado';
  }
  if (!navegadorSuportaVoz()) {
    return 'sem-suporte';
  }

  try {
    window.speechSynthesis.cancel();
    const fala = new window.SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR';
    fala.rate = 0.88;
    fala.pitch = 1.0;

    // Procura uma voz em português brasileiro se o dispositivo tiver instalada
    const vozes = window.speechSynthesis.getVoices();
    const vozPtBr =
      vozes.find((v) => v.lang.toLowerCase() === 'pt-br') ||
      vozes.find((v) => v.lang.toLowerCase().startsWith('pt'));
    if (vozPtBr) {
      fala.voice = vozPtBr;
    }

    if (aoIniciar) {
      fala.onstart = aoIniciar;
    }
    if (aoTerminar) {
      fala.onend = aoTerminar;
      fala.onerror = aoTerminar;
    }

    window.speechSynthesis.speak(fala);
    return 'falando';
  } catch {
    if (aoTerminar) {
      aoTerminar();
    }
    return 'sem-suporte';
  }
}

/* --------------------------------------------------------------------------
   5. FUNÇÕES AUXILIARES DE TEXTO, PROGRESSO E ACESSIBILIDADE
   -------------------------------------------------------------------------- */

// Evita interpretação indesejada de caracteres especiais ao montar HTML
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function carregarTamanhoTexto() {
  try {
    const salvo = Number(window.localStorage.getItem(CHAVE_TEXTO));
    if (TAMANHOS_TEXTO.includes(salvo)) {
      return salvo;
    }
  } catch {
    // Ignora bloqueios de armazenamento do navegador
  }
  return TAMANHO_TEXTO_PADRAO;
}

function carregarPreferenciaAudio() {
  try {
    const salvo = window.localStorage.getItem(CHAVE_AUDIO);
    if (salvo === 'false') return false;
    if (salvo === 'true') return true;
  } catch {
    // Ignora bloqueios de armazenamento do navegador
  }
  return true;
}

function obterRotuloTamanhoTexto(tamanhoPx) {
  const nomes = {
    16: 'Menor',
    18: 'Texto',
    20: 'Grande',
    22: 'Maior',
    24: 'Extra',
  };
  return nomes[tamanhoPx] || 'Texto';
}

// Envia uma mensagem curta para leitores de tela (aria-live)
function anunciarParaLeitorDeTela(mensagem) {
  if (!elAnuncio) return;
  elAnuncio.textContent = '';
  window.setTimeout(() => {
    elAnuncio.textContent = mensagem;
  }, 30);
}

function obterMetadadosAtividade(idAtividade) {
  return ATIVIDADES.find((item) => item.id === idAtividade) || ATIVIDADES[0];
}

function obterListaQuestoes(idAtividade) {
  if (idAtividade === 'som-e-letra') return QUESTOES_SOM_LETRA;
  if (idAtividade === 'monte-a-palavra') return QUESTOES_MONTE_PALAVRA;
  return QUESTOES_LEITURA;
}

// Converte uma letra isolada (ex.: "C") no nome falado natural ("cê")
function obterNomeLetraFalada(letra) {
  const chave = letra.trim().toUpperCase();
  return NOMES_LETRAS_PTBR[chave] || chave.toLocaleLowerCase('pt-BR');
}

// Converte a sílaba para minúsculas para evitar que o navegador soletre siglas
function obterSilabaFalada(silaba) {
  return silaba.trim().toLocaleLowerCase('pt-BR');
}

// Monta o nome acessível dos botões de alto-falante das opções
function obterRotuloBotaoAudioOpcao(rotuloBase) {
  if (estado.audioAtivo) {
    return rotuloBase;
  }
  return `${rotuloBase} (áudio desligado; ative o áudio no cabeçalho para ouvir)`;
}

function calcularProgressoPercentual(indice, total, questaoResolvida) {
  const concluidas = indice + (questaoResolvida ? 1 : 0);
  return Math.round((Math.min(total, Math.max(0, concluidas)) / total) * 100);
}

// Aplica o tamanho do texto na página e atualiza o estado dos botões do cabeçalho
function aplicarPreferenciasAcessibilidade() {
  document.documentElement.style.setProperty('--tamanho-fonte-base', `${estado.tamanhoTexto}px`);

  try {
    window.localStorage.setItem(CHAVE_TEXTO, String(estado.tamanhoTexto));
    window.localStorage.setItem(CHAVE_AUDIO, String(estado.audioAtivo));
  } catch {
    // Ignora bloqueios de armazenamento
  }

  const noMinimo = estado.tamanhoTexto <= TAMANHOS_TEXTO[0];
  const noMaximo = estado.tamanhoTexto >= TAMANHOS_TEXTO[TAMANHOS_TEXTO.length - 1];

  elBtnDiminuirTexto.disabled = noMinimo;
  elBtnAumentarTexto.disabled = noMaximo;
  elRotuloTexto.textContent = obterRotuloTamanhoTexto(estado.tamanhoTexto);

  const acaoAudio = estado.audioAtivo ? 'Desligar áudio' : 'Ativar áudio';
  elBtnAlternarAudio.setAttribute('aria-pressed', String(estado.audioAtivo));
  elBtnAlternarAudio.setAttribute('aria-label', acaoAudio);
  elBtnAlternarAudio.classList.toggle('audio-ativo', estado.audioAtivo);
  elIconeAudioGlobal.innerHTML = criarIcone(
    estado.audioAtivo ? 'som-desligado' : 'som-ligado',
    'icone-sm'
  );
  elTextoAudioGlobal.textContent = acaoAudio;
}

/* --------------------------------------------------------------------------
   6. MONTAGEM DAS TELAS
   Funções que constroem o HTML de cada tela a partir do estado atual.
   -------------------------------------------------------------------------- */

// Atualiza apenas o lado esquerdo do cabeçalho (marca ou botão Voltar + atividade)
function renderizarCabecalhoEsquerda() {
  if (estado.tela === 'inicio' || !estado.atividadeAtual) {
    elCabecalhoEsquerda.className = 'cabecalho-esquerda';
    elCabecalhoEsquerda.innerHTML = `
      <div class="marca">
        ${criarMarcaCaderno()}
        <span class="marca-nome">Palavra em Jogo</span>
      </div>
    `;
    return;
  }

  const meta = obterMetadadosAtividade(estado.atividadeAtual);
  elCabecalhoEsquerda.className = `cabecalho-esquerda ${meta.classeTema}`;
  elCabecalhoEsquerda.innerHTML = `
    <button type="button" class="btn-voltar-menu" data-acao="voltar-inicio">
      ${criarIcone('seta-esquerda', 'icone-sm')}
      <span>Voltar ao menu</span>
    </button>
    <span class="divisor-cabecalho" aria-hidden="true"></span>
    <div class="titulo-atividade-cabecalho">
      ${criarMiniIconeAtividade(meta.id)}
      <span>${escaparHtml(meta.titulo)}</span>
    </div>
  `;
}

// Tela 1: Menu inicial com os três cartões de atividades
function renderizarTelaInicial() {
  const cartoesHtml = ATIVIDADES.map((atividade, indice) => {
    const concluida = estado.atividadesConcluidas.includes(atividade.id);
    const rotuloBotao = concluida ? 'Praticar novamente' : 'Começar';

    return `
      <article class="cartao-atividade ${atividade.classeTema}">
        <div class="quadro-ilustracao-inicio">
          ${criarIlustracao(atividade.ilustracao, atividade.descricaoImagem, 'ilustracao-cartao')}
        </div>

        <div class="metadados-atividade">
          <span class="numero-atividade">Atividade ${indice + 1}</span>
          <span aria-hidden="true">·</span>
          <span>${atividade.quantidadeQuestoes} questões</span>
          ${
            concluida
              ? `<span aria-hidden="true">·</span>
                 <span class="selo-concluida">
                   ${criarIcone('estrela', 'icone-sm')}
                   <span>Concluída</span>
                 </span>`
              : ''
          }
        </div>

        <h2 class="titulo-cartao">${escaparHtml(atividade.titulo)}</h2>
        <p class="descricao-cartao">${escaparHtml(atividade.descricaoCurta)}</p>

        <button
          type="button"
          class="btn-primario-tema"
          data-acao="abrir-atividade"
          data-atividade="${atividade.id}"
          aria-label="Começar atividade ${escaparHtml(atividade.titulo)}"
        >
          <span>${rotuloBotao}</span>
          ${criarIcone('seta-direita', 'icone-sm')}
        </button>
      </article>
    `;
  }).join('');

  elConteudoPrincipal.innerHTML = `
    <div class="container-inicio">
      <section aria-labelledby="titulo-inicio" class="introducao-inicio">
        <p class="etiqueta-topo">Caderno de leitura e escrita · Português do Brasil</p>
        <h1 id="titulo-inicio" class="titulo-principal">
          Pratique leitura e escrita com calma, no seu próprio ritmo.
        </h1>
        <p class="subtitulo-inicio">
          Escolha uma das três atividades abaixo para relacionar sons e letras, montar palavras com
          sílabas ou ler placas, listas e recados do dia a dia.
        </p>
      </section>

      <hr class="divisoria" />

      <section aria-label="Atividades disponíveis">
        <div class="grade-atividades">${cartoesHtml}</div>
      </section>

      <section aria-label="Como funciona" class="bloco-orientacao">
        <p>
          <strong class="destaque-ocre">Como praticar:</strong> todas as atividades funcionam com
          ou sem áudio. Você pode pedir dicas sempre que quiser, tentar quantas vezes precisar e
          navegar usando as teclas <strong>Tab</strong> e <strong>Enter</strong>.
        </p>
      </section>
    </div>
  `;
}

// Botão separado com ícone de alto-falante usado ao lado de cada opção
function criarHtmlBotaoAudioOpcao(chaveOpcao, rotuloBase, textoParaFalar) {
  const rotuloAcessivel = obterRotuloBotaoAudioOpcao(rotuloBase);
  const falandoAgora = estado.opcaoFalando === chaveOpcao;
  const desativado = !estado.audioAtivo;
  const icone = estado.audioAtivo ? 'som-ligado' : 'som-desligado';

  return `
    <button
      type="button"
      class="btn-ouvir-opcao ${falandoAgora ? 'falando' : ''}"
      data-acao="ouvir-opcao"
      data-chave-opcao="${escaparHtml(chaveOpcao)}"
      data-texto-fala="${escaparHtml(textoParaFalar)}"
      ${desativado ? 'disabled aria-describedby="status-audio-desligado"' : ''}
      aria-label="${escaparHtml(rotuloAcessivel)}"
      title="${escaparHtml(rotuloAcessivel)}"
    >
      ${criarIcone(icone, 'icone-md')}
    </button>
  `;
}

// Estrutura compartilhada por todos os minijogos (progresso, cartão, dica e retorno)
function montarCascaAtividade({
  meta,
  totalQuestoes,
  instrucao,
  rotuloOuvir,
  dica,
  estimuloHtml,
  respostasHtml,
}) {
  const resolvida = estado.retorno && estado.retorno.status === 'correto';
  const ehUltima = estado.indiceQuestao === totalQuestoes - 1;
  const percentual = calcularProgressoPercentual(estado.indiceQuestao, totalQuestoes, resolvida);
  const textoProgresso = `Questão ${estado.indiceQuestao + 1} de ${totalQuestoes}`;

  const blocoAudioPrincipal = estado.audioAtivo
    ? `
      <button type="button" class="btn-ouvir-principal" data-acao="ouvir-principal">
        <span class="icone-tema">${criarIcone('som-ligado', 'icone-sm')}</span>
        <span id="rotulo-ouvir-principal">${estado.falandoPrincipal ? 'Lendo...' : escaparHtml(rotuloOuvir)}</span>
      </button>
    `
    : `
      <p id="status-audio-desligado" role="status" class="status-audio-desligado">
        ${criarIcone('som-desligado', 'icone-sm')}
        <span>Áudio desligado. Use o botão no cabeçalho para ativá-lo.</span>
      </p>
    `;

  const blocoAvisoLeitura =
    estado.audioAtivo && estado.avisoLeitura
      ? `<p role="status" class="aviso-leitura">${escaparHtml(estado.avisoLeitura)}</p>`
      : '';

  const blocoDica = estado.dicaVisivel
    ? `
      <div role="note" aria-label="Dica da questão" class="caixa-dica">
        <span class="icone-ocre">${criarIcone('dica', 'icone-md')}</span>
        <div>
          <p class="titulo-dica">Dica</p>
          <p class="texto-dica">${escaparHtml(dica)}</p>
        </div>
      </div>
    `
    : '';

  let blocoRetorno = `
    <div class="retorno-aguardando">
      Escolha sua resposta acima para ver o retorno aqui. Você pode tentar quantas vezes quiser.
    </div>
  `;

  if (estado.retorno) {
    const correto = estado.retorno.status === 'correto';
    blocoRetorno = `
      <div class="caixa-retorno ${correto ? '' : 'incorreto'}">
        <div class="retorno-flex">
          <span class="${correto ? 'icone-retorno-correto' : 'icone-retorno-erro'}">
            ${criarIcone(correto ? 'acerto' : 'aviso', 'icone-lg')}
          </span>
          <div class="retorno-corpo">
            <div class="retorno-topo">
              <p class="retorno-titulo">${escaparHtml(estado.retorno.titulo)}</p>
              ${
                correto
                  ? `<span class="ponto-conquistado">
                       ${criarIcone('estrela', 'icone-sm')}
                       <span>Ponto conquistado</span>
                     </span>`
                  : ''
              }
            </div>
            <p class="retorno-mensagem">${escaparHtml(estado.retorno.mensagem)}</p>
            ${
              estado.retorno.sugerirDica && !estado.dicaVisivel
                ? `<button type="button" class="btn-ver-dica-retorno" data-acao="alternar-dica">
                     <span class="icone-ocre">${criarIcone('dica', 'icone-sm')}</span>
                     <span>Ver uma dica para tentar novamente</span>
                   </button>`
                : ''
            }
            ${
              estado.retorno.podeAvancar
                ? `<div class="area-avancar">
                     <button type="button" class="btn-primario-tema btn-avancar" data-acao="avancar-questao">
                       <span>${ehUltima ? 'Concluir atividade' : 'Próxima questão'}</span>
                       ${criarIcone('seta-direita', 'icone-md')}
                     </button>
                   </div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="container-atividade ${meta.classeTema}">
      <div class="area-progresso">
        <div class="cabecalho-progresso">
          <span class="texto-progresso">${textoProgresso}</span>
          <span class="percentual-progresso">${percentual}% concluído</span>
        </div>
        <div
          role="progressbar"
          aria-label="Progresso da atividade"
          aria-valuenow="${percentual}"
          aria-valuemin="0"
          aria-valuemax="100"
          class="barra-progresso-trilha"
        >
          <div class="barra-progresso-preenchimento" style="width: ${Math.max(6, percentual)}%"></div>
        </div>
      </div>

      <section aria-labelledby="instrucao-questao" class="cartao-caderno">
        <h1 id="instrucao-questao" class="instrucao-questao">${escaparHtml(instrucao)}</h1>
        <div class="area-estimulo">${estimuloHtml}</div>

        <div class="acoes-secundarias">
          ${blocoAudioPrincipal}
          <button
            type="button"
            class="btn-dica ${estado.dicaVisivel ? 'ativa' : ''}"
            data-acao="alternar-dica"
            aria-expanded="${estado.dicaVisivel}"
          >
            <span class="icone-ocre">${criarIcone('dica', 'icone-sm')}</span>
            <span>${estado.dicaVisivel ? 'Ocultar dica' : 'Pedir dica'}</span>
          </button>
        </div>

        ${blocoAvisoLeitura}
        ${blocoDica}
      </section>

      <section aria-label="Opções de resposta" class="secao-respostas">
        ${respostasHtml}
      </section>

      <section
        aria-label="Retorno da resposta"
        aria-live="polite"
        aria-atomic="true"
        class="secao-retorno"
      >
        ${blocoRetorno}
      </section>
    </div>
  `;
}

// Minijogo 1: Som e letra
function renderizarSomELetra() {
  const meta = obterMetadadosAtividade('som-e-letra');
  const questao = QUESTOES_SOM_LETRA[estado.indiceQuestao];
  const resolvida = estado.retorno && estado.retorno.status === 'correto';

  const instrucao = estado.audioAtivo
    ? 'Qual letra representa o som inicial da palavra que você ouviu?'
    : 'Com qual letra começa esta palavra?';

  // Com áudio ligado, esconde a palavra escrita antes da resposta correta.
  // Depois de acertar, revela a palavra e sua divisão em sílabas.
  // Com áudio desligado, mostra a palavra escrita como alternativa visual.
  let conteudoLateral = '';
  if (resolvida) {
    conteudoLateral = `
      <p class="rotulo-estimulo">Palavra revelada</p>
      <p class="palavra-grande" aria-label="Palavra: ${escaparHtml(questao.palavra)}">
        <span class="letra-destacada">${escaparHtml(questao.palavra[0])}</span><span>${escaparHtml(questao.palavra.slice(1))}</span>
      </p>
      <p class="guia-silabas">
        Separação em sílabas: <strong>${escaparHtml(questao.silabas)}</strong>
      </p>
    `;
  } else if (estado.audioAtivo) {
    conteudoLateral = `
      <p class="rotulo-estimulo">Escute o som inicial</p>
      <p class="texto-apoio-estimulo">
        Use o botão <strong>Ouvir palavra</strong> abaixo e observe a imagem para identificar com
        qual letra a palavra começa.
      </p>
    `;
  } else {
    conteudoLateral = `
      <p class="rotulo-estimulo">Alternativa visual (sem áudio)</p>
      <p class="palavra-grande" aria-label="Palavra: ${escaparHtml(questao.palavra)}">
        ${escaparHtml(questao.palavra)}
      </p>
      <p class="texto-apoio-suave">
        Observe a imagem e a primeira letra da palavra escrita acima.
      </p>
    `;
  }

  const estimuloHtml = `
    <div class="quadro-estimulo-suave">
      <div class="estimulo-flex">
        <div class="moldura-ilustracao">
          ${criarIlustracao(questao.ilustracao, questao.descricaoImagem, 'ilustracao-estimulo')}
        </div>
        <div class="estimulo-texto">${conteudoLateral}</div>
      </div>
    </div>
  `;

  const opcoesHtml = questao.opcoes
    .map((letra) => {
      const selecionada = estado.letraEscolhida === letra;
      const ehCorreta = selecionada && estado.retorno && estado.retorno.status === 'correto';
      const ehIncorreta = selecionada && estado.retorno && estado.retorno.status === 'incorreto';
      const desativada = resolvida && !ehCorreta;

      return `
        <div class="par-opcao">
          <button
            type="button"
            class="btn-opcao-letra ${ehCorreta ? 'correta' : ''} ${ehIncorreta ? 'incorreta' : ''}"
            data-acao="escolher-letra"
            data-letra="${escaparHtml(letra)}"
            ${desativada ? 'disabled' : ''}
            aria-label="Letra ${escaparHtml(letra)}"
            aria-pressed="${selecionada}"
          >
            <span class="texto-letra">${escaparHtml(letra)}</span>
            ${
              ehCorreta
                ? `<span class="selo-status-opcao">${criarIcone('acerto', 'icone-sm')}<span>Correta</span></span>`
                : ''
            }
            ${
              ehIncorreta
                ? `<span class="selo-status-opcao">${criarIcone('aviso', 'icone-sm')}<span>Tente outra</span></span>`
                : ''
            }
          </button>
          ${criarHtmlBotaoAudioOpcao(
            `letra-${letra}`,
            `Ouvir letra ${letra}`,
            obterNomeLetraFalada(letra)
          )}
        </div>
      `;
    })
    .join('');

  elConteudoPrincipal.innerHTML = montarCascaAtividade({
    meta,
    totalQuestoes: QUESTOES_SOM_LETRA.length,
    instrucao,
    rotuloOuvir: 'Ouvir palavra',
    dica: questao.dica,
    estimuloHtml,
    respostasHtml: `
      <div class="grade-opcoes-letras" role="group" aria-label="Escolha a letra inicial">
        ${opcoesHtml}
      </div>
    `,
  });
}

// Minijogo 2: Monte a palavra
function renderizarMonteAPalavra() {
  const meta = obterMetadadosAtividade('monte-a-palavra');
  const questao = QUESTOES_MONTE_PALAVRA[estado.indiceQuestao];
  const resolvida = estado.retorno && estado.retorno.status === 'correto';
  const totalEspacos = questao.silabasCorretas.length;

  // Monta os espaços da palavra que a pessoa está construindo
  const espacosHtml = Array.from({ length: totalEspacos })
    .map((_, pos) => {
      const separador = pos > 0 ? '<span class="sinal-mais" aria-hidden="true">+</span>' : '';
      const indiceSilaba = estado.silabasSelecionadas[pos];
      const textoSilaba =
        indiceSilaba !== undefined ? questao.silabasEmbaralhadas[indiceSilaba] : null;

      if (textoSilaba) {
        return `
          ${separador}
          <button
            type="button"
            class="btn-silaba-montada"
            data-acao="remover-espaco"
            data-posicao="${pos}"
            ${resolvida ? 'disabled' : ''}
            aria-label="Remover sílaba ${escaparHtml(textoSilaba)} da posição ${pos + 1}"
            ${resolvida ? '' : 'title="Clique para retirar esta sílaba"'}
          >
            ${escaparHtml(textoSilaba)}
          </button>
        `;
      }

      return `
        ${separador}
        <div class="espaco-vazio" aria-label="Espaço ${pos + 1} vazio">${pos + 1}</div>
      `;
    })
    .join('');

  const estimuloHtml = `
    <div class="quadro-estimulo-suave">
      <div class="estimulo-flex">
        <div class="moldura-ilustracao">
          ${criarIlustracao(questao.ilustracao, questao.descricaoImagem, 'ilustracao-estimulo')}
        </div>
        <div class="estimulo-texto">
          <p class="rotulo-estimulo">
            Palavra montada (${estado.silabasSelecionadas.length} de ${totalEspacos} sílabas)
          </p>
          <div class="espacos-palavra" role="group" aria-label="Espaços da palavra montada">
            ${espacosHtml}
          </div>
          ${
            !resolvida && estado.silabasSelecionadas.length > 0
              ? '<p class="instrucao-retirar">Toque em uma sílaba acima para retirá-la.</p>'
              : ''
          }
        </div>
      </div>
    </div>
  `;

  const classeColunas = questao.silabasEmbaralhadas.length === 2 ? 'colunas-2' : 'colunas-3';
  const silabasHtml = questao.silabasEmbaralhadas
    .map((silaba, idx) => {
      const usada = estado.silabasSelecionadas.includes(idx);
      return `
        <div class="par-opcao">
          <button
            type="button"
            class="btn-opcao-silaba ${usada ? 'usada' : ''}"
            data-acao="escolher-silaba"
            data-indice-silaba="${idx}"
            ${usada || resolvida ? 'disabled' : ''}
            aria-label="Selecionar sílaba ${escaparHtml(silaba)}"
            aria-pressed="${usada}"
          >
            <span>${escaparHtml(silaba)}</span>
            ${usada ? '<span class="etiqueta-escolhida">Escolhida</span>' : ''}
          </button>
          ${criarHtmlBotaoAudioOpcao(
            `silaba-${idx}`,
            `Ouvir sílaba ${silaba}`,
            obterSilabaFalada(silaba)
          )}
        </div>
      `;
    })
    .join('');

  const botoesAcaoHtml = !resolvida
    ? `
      <div class="acoes-montagem">
        <button
          type="button"
          class="btn-secundario"
          data-acao="limpar-silabas"
          ${estado.silabasSelecionadas.length === 0 ? 'disabled' : ''}
        >
          ${criarIcone('limpar', 'icone-md')}
          <span>Limpar</span>
        </button>

        <button
          type="button"
          class="btn-primario-tema btn-conferir"
          data-acao="conferir-palavra"
          ${estado.silabasSelecionadas.length === 0 ? 'disabled' : ''}
        >
          ${criarIcone('acerto', 'icone-md')}
          <span>Conferir palavra</span>
        </button>
      </div>
    `
    : '';

  elConteudoPrincipal.innerHTML = montarCascaAtividade({
    meta,
    totalQuestoes: QUESTOES_MONTE_PALAVRA.length,
    instrucao: 'Selecione as sílabas na ordem certa para formar a palavra:',
    rotuloOuvir: 'Ouvir palavra',
    dica: questao.dica,
    estimuloHtml,
    respostasHtml: `
      <div class="grade-opcoes-silabas ${classeColunas}" role="group" aria-label="Sílabas disponíveis">
        ${silabasHtml}
      </div>
      ${botoesAcaoHtml}
    `,
  });
}

// Minijogo 3: Leitura do cotidiano
function renderizarLeituraCotidiano() {
  const meta = obterMetadadosAtividade('leitura-cotidiano');
  const questao = QUESTOES_LEITURA[estado.indiceQuestao];
  const resolvida = estado.retorno && estado.retorno.status === 'correto';
  const letrasAlternativas = ['A', 'B', 'C'];

  const classeEstiloDoc =
    questao.estiloDocumento === 'recado'
      ? 'estilo-recado'
      : questao.estiloDocumento === 'lista'
        ? 'estilo-lista'
        : '';

  const linhasHtml =
    questao.estiloDocumento === 'lista'
      ? `<ul class="documento-lista">
           ${questao.linhasDocumento
             .map(
               (linha) =>
                 `<li><span class="ponto-lista" aria-hidden="true"></span><span>${escaparHtml(linha)}</span></li>`
             )
             .join('')}
         </ul>`
      : `<div class="documento-linhas">
           ${questao.linhasDocumento.map((linha) => `<p>${escaparHtml(linha)}</p>`).join('')}
         </div>`;

  const estimuloHtml = `
    <div class="documento-cotidiano">
      <div class="documento-cabecalho">${escaparHtml(questao.contexto)}</div>
      <div class="documento-corpo ${classeEstiloDoc}">
        <div class="documento-conteudo-flex">
          <div class="documento-texto">
            <h2 class="documento-titulo">${escaparHtml(questao.tituloDocumento)}</h2>
            ${linhasHtml}
          </div>
          ${criarIlustracao(questao.ilustracao, questao.descricaoImagem, 'ilustracao-documento')}
        </div>
      </div>
    </div>
  `;

  const alternativasHtml = questao.opcoes
    .map((textoOpcao, idx) => {
      const selecionada = estado.alternativaEscolhida === idx;
      const ehCorreta = selecionada && estado.retorno && estado.retorno.status === 'correto';
      const ehIncorreta = selecionada && estado.retorno && estado.retorno.status === 'incorreto';
      const desativada = resolvida && !ehCorreta;
      const letraAlt = letrasAlternativas[idx];

      return `
        <div class="par-opcao">
          <button
            type="button"
            class="btn-alternativa ${ehCorreta ? 'correta' : ''} ${ehIncorreta ? 'incorreta' : ''}"
            data-acao="escolher-alternativa"
            data-indice-opcao="${idx}"
            ${desativada ? 'disabled' : ''}
            aria-pressed="${selecionada}"
          >
            <div class="alternativa-conteudo">
              <span class="marcador-alternativa" aria-hidden="true">${letraAlt}</span>
              <span class="texto-alternativa">${escaparHtml(textoOpcao)}</span>
            </div>
            ${
              ehCorreta
                ? `<span class="selo-status-opcao">${criarIcone('acerto', 'icone-sm')}<span>Correta</span></span>`
                : ''
            }
            ${
              ehIncorreta
                ? `<span class="selo-status-opcao">${criarIcone('aviso', 'icone-sm')}<span>Tente outra</span></span>`
                : ''
            }
          </button>
          ${criarHtmlBotaoAudioOpcao(
            `alt-${idx}`,
            `Ouvir alternativa ${letraAlt}: ${textoOpcao}`,
            textoOpcao
          )}
        </div>
      `;
    })
    .join('');

  elConteudoPrincipal.innerHTML = montarCascaAtividade({
    meta,
    totalQuestoes: QUESTOES_LEITURA.length,
    instrucao: questao.pergunta,
    rotuloOuvir: 'Ouvir texto',
    dica: questao.dica,
    estimuloHtml,
    respostasHtml: `
      <div class="lista-alternativas" role="group" aria-label="Opções de resposta">
        ${alternativasHtml}
      </div>
    `,
  });
}

// Tela de conclusão com selo de recompensa e opções para continuar praticando
function renderizarTelaConclusao() {
  const atual = obterMetadadosAtividade(estado.atividadeAtual);
  const outras = ATIVIDADES.filter((item) => item.id !== atual.id);

  const outrasHtml = outras
    .map(
      (outra) => `
        <button
          type="button"
          class="btn-outra-atividade ${outra.classeTema}"
          data-acao="abrir-atividade"
          data-atividade="${outra.id}"
        >
          <div class="outra-atividade-info">
            ${criarMiniIconeAtividade(outra.id)}
            <div>
              <p class="outra-atividade-titulo">${escaparHtml(outra.titulo)}</p>
              <p class="outra-atividade-qtd">${outra.quantidadeQuestoes} questões</p>
            </div>
          </div>
          <span class="seta-tema">${criarIcone('seta-direita', 'icone-md')}</span>
        </button>
      `
    )
    .join('');

  elConteudoPrincipal.innerHTML = `
    <div class="container-conclusao ${atual.classeTema}">
      <section aria-labelledby="titulo-conclusao" class="cartao-caderno cartao-conclusao">
        <div class="faixa-recompensa">
          ${criarSeloRecompensa()}
          <div>
            <div class="etiqueta-recompensa">
              ${criarIcone('estrela', 'icone-sm')}
              <span>Atividade concluída · Recompensa desbloqueada</span>
            </div>
            <h1 id="titulo-conclusao" class="titulo-conclusao">
              Parabéns! Você finalizou “${escaparHtml(atual.titulo)}”.
            </h1>
            <p class="texto-conclusao">
              Você completou todas as ${atual.quantidadeQuestoes} questões com atenção. Cada prática
              fortalece a leitura e a escrita no cotidiano.
            </p>
          </div>
        </div>

        <div class="acoes-conclusao">
          <button
            type="button"
            class="btn-primario-tema"
            data-acao="abrir-atividade"
            data-atividade="${atual.id}"
          >
            ${criarIcone('repetir', 'icone-md')}
            <span>Repetir atividade</span>
          </button>

          <button type="button" class="btn-voltar-grande" data-acao="voltar-inicio">
            ${criarIcone('seta-esquerda', 'icone-md')}
            <span>Voltar ao menu</span>
          </button>
        </div>

        <div class="outras-atividades">
          <h2 class="titulo-outras">Escolher outra atividade</h2>
          <div class="grade-outras">${outrasHtml}</div>
        </div>
      </section>
    </div>
  `;
}

// Atualiza toda a interface de acordo com a tela atual
function renderizarAplicacao() {
  aplicarPreferenciasAcessibilidade();
  renderizarCabecalhoEsquerda();

  if (estado.tela === 'inicio') {
    renderizarTelaInicial();
  } else if (estado.tela === 'conclusao') {
    renderizarTelaConclusao();
  } else if (estado.atividadeAtual === 'som-e-letra') {
    renderizarSomELetra();
  } else if (estado.atividadeAtual === 'monte-a-palavra') {
    renderizarMonteAPalavra();
  } else {
    renderizarLeituraCotidiano();
  }
}

/* --------------------------------------------------------------------------
   7. EVENTOS E AÇÕES DA PESSOA USUÁRIA
   Centraliza cliques nos botões de acessibilidade, navegação e minijogos.
   -------------------------------------------------------------------------- */

function limparEstadoDaQuestao() {
  pararLeitura();
  estado.letraEscolhida = null;
  estado.silabasSelecionadas = [];
  estado.alternativaEscolhida = null;
  estado.retorno = null;
  estado.dicaVisivel = false;
  estado.falandoPrincipal = false;
  estado.opcaoFalando = null;
  estado.avisoLeitura = null;
}

function abrirAtividade(idAtividade) {
  estado.tela = 'atividade';
  estado.atividadeAtual = idAtividade;
  estado.indiceQuestao = 0;
  limparEstadoDaQuestao();
  renderizarAplicacao();

  const meta = obterMetadadosAtividade(idAtividade);
  anunciarParaLeitorDeTela(`Atividade aberta: ${meta.titulo}.`);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function voltarAoMenu() {
  pararLeitura();
  estado.tela = 'inicio';
  estado.atividadeAtual = null;
  estado.falandoPrincipal = false;
  estado.opcaoFalando = null;
  estado.avisoLeitura = null;
  renderizarAplicacao();

  anunciarParaLeitorDeTela('Voltou para a tela inicial do Palavra em Jogo.');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function alterarTamanhoTexto(direcao) {
  const indiceAtual = TAMANHOS_TEXTO.indexOf(estado.tamanhoTexto);
  const indiceSeguro = indiceAtual === -1 ? 1 : indiceAtual;
  const proximoIndice =
    direcao === 'aumentar'
      ? Math.min(TAMANHOS_TEXTO.length - 1, indiceSeguro + 1)
      : Math.max(0, indiceSeguro - 1);

  const novoTamanho = TAMANHOS_TEXTO[proximoIndice];
  if (novoTamanho === estado.tamanhoTexto) return;

  estado.tamanhoTexto = novoTamanho;
  aplicarPreferenciasAcessibilidade();
  anunciarParaLeitorDeTela(
    direcao === 'aumentar'
      ? `Tamanho do texto aumentado para ${novoTamanho} pixels.`
      : `Tamanho do texto diminuído para ${novoTamanho} pixels.`
  );
}

function alternarAudioGlobal() {
  estado.audioAtivo = !estado.audioAtivo;

  if (!estado.audioAtivo) {
    pararLeitura();
    estado.falandoPrincipal = false;
    estado.opcaoFalando = null;
    estado.avisoLeitura = null;
  }

  anunciarParaLeitorDeTela(
    estado.audioAtivo
      ? 'Áudio ativado. Você pode ouvir palavras, opções e textos nas atividades.'
      : 'Áudio desligado. Todas as atividades continuam disponíveis visualmente.'
  );

  renderizarAplicacao();
}

// Atualiza o destaque visual de "falando" sem perder o foco do teclado
function atualizarIndicadorFalaNaTela() {
  const elRotuloPrincipal = document.getElementById('rotulo-ouvir-principal');
  if (elRotuloPrincipal) {
    const rotuloPadrao =
      estado.atividadeAtual === 'leitura-cotidiano' ? 'Ouvir texto' : 'Ouvir palavra';
    elRotuloPrincipal.textContent = estado.falandoPrincipal ? 'Lendo...' : rotuloPadrao;
  }

  const botoesOpcao = elConteudoPrincipal.querySelectorAll('.btn-ouvir-opcao');
  botoesOpcao.forEach((botao) => {
    const chave = botao.getAttribute('data-chave-opcao');
    botao.classList.toggle('falando', estado.opcaoFalando === chave);
  });
}

function ouvirEnunciadoPrincipal() {
  if (!estado.audioAtivo || estado.tela !== 'atividade') return;

  const questao = obterListaQuestoes(estado.atividadeAtual)[estado.indiceQuestao];
  estado.avisoLeitura = null;
  estado.opcaoFalando = null;

  const resultado = falarEmPortugues(
    questao.textoFalado,
    () => {
      estado.falandoPrincipal = true;
      atualizarIndicadorFalaNaTela();
    },
    () => {
      estado.falandoPrincipal = false;
      atualizarIndicadorFalaNaTela();
    }
  );

  if (resultado === 'sem-suporte') {
    estado.avisoLeitura =
      estado.atividadeAtual === 'som-e-letra'
        ? 'Este navegador não oferece leitura em voz alta. Desligue o áudio no cabeçalho para usar a alternativa visual com a palavra escrita.'
        : 'Este navegador não oferece leitura em voz alta, mas você pode ler e responder normalmente.';
    renderizarAplicacao();
  }
}

// Lê apenas a letra, sílaba ou alternativa clicada, sem selecionar a resposta
function ouvirOpcaoIndividual(chaveOpcao, textoParaFalar) {
  if (!estado.audioAtivo) return;

  estado.avisoLeitura = null;
  estado.falandoPrincipal = false;

  const resultado = falarEmPortugues(
    textoParaFalar,
    () => {
      estado.opcaoFalando = chaveOpcao;
      atualizarIndicadorFalaNaTela();
    },
    () => {
      if (estado.opcaoFalando === chaveOpcao) {
        estado.opcaoFalando = null;
        atualizarIndicadorFalaNaTela();
      }
    }
  );

  if (resultado === 'sem-suporte') {
    estado.avisoLeitura =
      'Este navegador não oferece leitura em voz alta, mas você pode continuar lendo e respondendo normalmente.';
    renderizarAplicacao();
  }
}

function escolherLetra(letra) {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  pararLeitura();
  estado.falandoPrincipal = false;
  estado.opcaoFalando = null;
  estado.letraEscolhida = letra;

  const questao = QUESTOES_SOM_LETRA[estado.indiceQuestao];
  if (letra.toUpperCase() === questao.letraCorreta.toUpperCase()) {
    estado.retorno = {
      status: 'correto',
      titulo: 'Muito bem!',
      mensagem: questao.explicacaoSom,
      podeAvancar: true,
      sugerirDica: false,
    };
  } else if (estado.audioAtivo) {
    estado.retorno = {
      status: 'incorreto',
      titulo: 'Quase lá. Vamos tentar outra vez?',
      mensagem: `Você escolheu a letra ${letra}, mas a palavra ouvida começa com outro som. Ouça novamente ou peça uma dica.`,
      podeAvancar: false,
      sugerirDica: true,
    };
  } else {
    estado.retorno = {
      status: 'incorreto',
      titulo: 'Quase lá. Vamos tentar outra vez?',
      mensagem: `Você escolheu a letra ${letra}, mas a palavra ${questao.palavra} começa com outra letra. Observe o início da palavra ou peça uma dica.`,
      podeAvancar: false,
      sugerirDica: true,
    };
  }

  renderizarAplicacao();
}

function escolherSilaba(indiceSilaba) {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  const questao = QUESTOES_MONTE_PALAVRA[estado.indiceQuestao];
  const maximo = questao.silabasCorretas.length;

  if (
    estado.silabasSelecionadas.includes(indiceSilaba) ||
    estado.silabasSelecionadas.length >= maximo
  ) {
    return;
  }

  estado.silabasSelecionadas.push(indiceSilaba);
  if (estado.retorno && estado.retorno.status === 'incorreto') {
    estado.retorno = null;
  }
  renderizarAplicacao();
}

function removerSilabaDaPosicao(posicao) {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  estado.silabasSelecionadas = estado.silabasSelecionadas.filter((_, idx) => idx !== posicao);
  if (estado.retorno && estado.retorno.status === 'incorreto') {
    estado.retorno = null;
  }
  renderizarAplicacao();
}

function limparSilabas() {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  estado.silabasSelecionadas = [];
  estado.retorno = null;
  anunciarParaLeitorDeTela('Sílabas removidas. Você pode montar a palavra novamente.');
  renderizarAplicacao();
}

function conferirPalavraMontada() {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  pararLeitura();
  estado.falandoPrincipal = false;
  estado.opcaoFalando = null;

  const questao = QUESTOES_MONTE_PALAVRA[estado.indiceQuestao];
  if (estado.silabasSelecionadas.length < questao.silabasCorretas.length) {
    estado.retorno = {
      status: 'incorreto',
      titulo: 'Ainda faltam sílabas.',
      mensagem: `Selecione todas as ${questao.silabasCorretas.length} sílabas antes de conferir a palavra.`,
      podeAvancar: false,
      sugerirDica: false,
    };
    renderizarAplicacao();
    return;
  }

  const palavraFormada = estado.silabasSelecionadas
    .map((idx) => questao.silabasEmbaralhadas[idx] || '')
    .join('');

  if (palavraFormada === questao.palavraAlvo) {
    estado.retorno = {
      status: 'correto',
      titulo: 'Palavra montada com sucesso!',
      mensagem: `${questao.silabasCorretas.join(' + ')} forma ${questao.palavraAlvo}.`,
      podeAvancar: true,
      sugerirDica: false,
    };
  } else {
    estado.retorno = {
      status: 'incorreto',
      titulo: 'Ainda não formou a palavra.',
      mensagem: `As sílabas nessa ordem formam "${palavraFormada}". Use o botão Limpar para tentar outra ordem ou veja a dica.`,
      podeAvancar: false,
      sugerirDica: true,
    };
  }

  renderizarAplicacao();
}

function escolherAlternativaLeitura(indiceOpcao) {
  if (estado.retorno && estado.retorno.status === 'correto') return;

  pararLeitura();
  estado.falandoPrincipal = false;
  estado.opcaoFalando = null;
  estado.alternativaEscolhida = indiceOpcao;

  const questao = QUESTOES_LEITURA[estado.indiceQuestao];
  const textoEscolhido = questao.opcoes[indiceOpcao] || '';

  if (indiceOpcao === questao.indiceCorreto) {
    estado.retorno = {
      status: 'correto',
      titulo: 'Resposta correta!',
      mensagem: `Isso mesmo: "${textoEscolhido}". Você encontrou a informação no texto.`,
      podeAvancar: true,
      sugerirDica: false,
    };
  } else {
    estado.retorno = {
      status: 'incorreto',
      titulo: 'Ainda não é essa resposta.',
      mensagem: 'Releia o texto com calma e tente novamente. Se preferir, abra a dica abaixo.',
      podeAvancar: false,
      sugerirDica: true,
    };
  }

  renderizarAplicacao();
}

function avancarQuestao() {
  const lista = obterListaQuestoes(estado.atividadeAtual);
  const ehUltima = estado.indiceQuestao === lista.length - 1;

  if (ehUltima) {
    pararLeitura();
    if (!estado.atividadesConcluidas.includes(estado.atividadeAtual)) {
      estado.atividadesConcluidas.push(estado.atividadeAtual);
    }
    const meta = obterMetadadosAtividade(estado.atividadeAtual);
    estado.tela = 'conclusao';
    anunciarParaLeitorDeTela(`Atividade ${meta.titulo} concluída.`);
    renderizarAplicacao();
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  estado.indiceQuestao += 1;
  limparEstadoDaQuestao();
  anunciarParaLeitorDeTela(
    `Avançou para a questão ${estado.indiceQuestao + 1} de ${lista.length}.`
  );
  renderizarAplicacao();
}

// Delegação de cliques: um único ouvinte trata os botões criados dinamicamente
function tratarCliqueDinamico(evento) {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao || botao.disabled) return;

  const acao = botao.getAttribute('data-acao');

  switch (acao) {
    case 'abrir-atividade':
      abrirAtividade(botao.getAttribute('data-atividade'));
      break;
    case 'voltar-inicio':
      voltarAoMenu();
      break;
    case 'ouvir-principal':
      ouvirEnunciadoPrincipal();
      break;
    case 'ouvir-opcao':
      ouvirOpcaoIndividual(
        botao.getAttribute('data-chave-opcao'),
        botao.getAttribute('data-texto-fala')
      );
      break;
    case 'alternar-dica':
      estado.dicaVisivel = !estado.dicaVisivel;
      renderizarAplicacao();
      break;
    case 'escolher-letra':
      escolherLetra(botao.getAttribute('data-letra'));
      break;
    case 'escolher-silaba':
      escolherSilaba(Number(botao.getAttribute('data-indice-silaba')));
      break;
    case 'remover-espaco':
      removerSilabaDaPosicao(Number(botao.getAttribute('data-posicao')));
      break;
    case 'limpar-silabas':
      limparSilabas();
      break;
    case 'conferir-palavra':
      conferirPalavraMontada();
      break;
    case 'escolher-alternativa':
      escolherAlternativaLeitura(Number(botao.getAttribute('data-indice-opcao')));
      break;
    case 'avancar-questao':
      avancarQuestao();
      break;
    default:
      break;
  }
}

// Permite abrir direto uma atividade pela URL (ex.: ?activity=som-e-letra ou ?autostart=1)
function verificarParametroInicialUrl() {
  const params = new URLSearchParams(window.location.search);
  const atividadeUrl = params.get('activity');
  const idsValidos = ['som-e-letra', 'monte-a-palavra', 'leitura-cotidiano'];

  if (idsValidos.includes(atividadeUrl)) {
    estado.tela = 'atividade';
    estado.atividadeAtual = atividadeUrl;
  } else if (params.get('autostart') === '1') {
    estado.tela = 'atividade';
    estado.atividadeAtual = 'som-e-letra';
  }
}

// Liga os eventos fixos do cabeçalho e inicia a aplicação
function iniciarAplicacao() {
  elBtnDiminuirTexto.addEventListener('click', () => alterarTamanhoTexto('diminuir'));
  elBtnAumentarTexto.addEventListener('click', () => alterarTamanhoTexto('aumentar'));
  elBtnAlternarAudio.addEventListener('click', alternarAudioGlobal);

  elCabecalhoEsquerda.addEventListener('click', tratarCliqueDinamico);
  elConteudoPrincipal.addEventListener('click', tratarCliqueDinamico);

  window.addEventListener('beforeunload', pararLeitura);

  verificarParametroInicialUrl();
  renderizarAplicacao();
}

iniciarAplicacao();
