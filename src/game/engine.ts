import {
  ActivityId,
  BuildWordQuestion,
  DailyReadingQuestion,
  SoundLetterQuestion,
} from '../data/activities';

export type FeedbackStatus = 'idle' | 'correct' | 'incorrect';

export interface FeedbackResult {
  status: FeedbackStatus;
  title: string;
  message: string;
  canAdvance: boolean;
  suggestHint: boolean;
}

export const TEXT_SCALE_STEPS = [16, 18, 20, 22, 24] as const;
export type TextScalePx = (typeof TEXT_SCALE_STEPS)[number];

export const DEFAULT_TEXT_SCALE: TextScalePx = 18;

export function stepTextScale(current: TextScalePx, direction: 'up' | 'down'): TextScalePx {
  const index = TEXT_SCALE_STEPS.indexOf(current);
  const safeIndex = index === -1 ? 1 : index;
  if (direction === 'up') {
    return TEXT_SCALE_STEPS[Math.min(TEXT_SCALE_STEPS.length - 1, safeIndex + 1)];
  }
  return TEXT_SCALE_STEPS[Math.max(0, safeIndex - 1)];
}

export function getTextScaleLabel(sizePx: TextScalePx): string {
  switch (sizePx) {
    case 16:
      return 'Menor';
    case 18:
      return 'Padrão';
    case 20:
      return 'Grande';
    case 22:
      return 'Maior';
    case 24:
      return 'Extra';
  }
}

export function getAudioToggleLabel(audioEnabled: boolean): string {
  return audioEnabled ? 'Desligar áudio' : 'Ativar áudio';
}

const PORTUGUESE_LETTER_NAMES: Record<string, string> = {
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

export function getSpokenLetterName(letter: string): string {
  const key = letter.trim().toUpperCase();
  return PORTUGUESE_LETTER_NAMES[key] ?? key.toLocaleLowerCase('pt-BR');
}

export function getSpokenSyllableText(syllable: string): string {
  return syllable.trim().toLocaleLowerCase('pt-BR');
}

export function getOptionAudioAriaLabel(baseLabel: string, audioEnabled: boolean): string {
  if (audioEnabled) {
    return baseLabel;
  }
  return `${baseLabel} (áudio desligado; ative o áudio no cabeçalho para ouvir)`;
}

export function evaluateSoundLetterAnswer(
  question: SoundLetterQuestion,
  chosenLetter: string,
  audioEnabled = true
): FeedbackResult {
  if (chosenLetter.toUpperCase() === question.correctLetter.toUpperCase()) {
    return {
      status: 'correct',
      title: 'Muito bem!',
      message: question.soundExplanation,
      canAdvance: true,
      suggestHint: false,
    };
  }

  if (audioEnabled) {
    return {
      status: 'incorrect',
      title: 'Quase lá. Vamos tentar outra vez?',
      message: `Você escolheu a letra ${chosenLetter}, mas a palavra ouvida começa com outro som. Ouça novamente ou peça uma dica.`,
      canAdvance: false,
      suggestHint: true,
    };
  }

  return {
    status: 'incorrect',
    title: 'Quase lá. Vamos tentar outra vez?',
    message: `Você escolheu a letra ${chosenLetter}, mas a palavra ${question.word} começa com outra letra. Observe o início da palavra ou peça uma dica.`,
    canAdvance: false,
    suggestHint: true,
  };
}

export function appendSyllableIndex(
  selectedIndices: number[],
  index: number,
  maxLength: number
): number[] {
  if (selectedIndices.includes(index) || selectedIndices.length >= maxLength) {
    return selectedIndices;
  }
  return [...selectedIndices, index];
}

export function removeSyllablePosition(selectedIndices: number[], slotPosition: number): number[] {
  if (slotPosition < 0 || slotPosition >= selectedIndices.length) {
    return selectedIndices;
  }
  return selectedIndices.filter((_, idx) => idx !== slotPosition);
}

export function assembleWordFromIndices(
  shuffledSyllables: string[],
  selectedIndices: number[]
): string {
  return selectedIndices.map((idx) => shuffledSyllables[idx] ?? '').join('');
}

export function evaluateBuildWordAnswer(
  question: BuildWordQuestion,
  selectedIndices: number[]
): FeedbackResult {
  if (selectedIndices.length < question.correctSyllables.length) {
    return {
      status: 'incorrect',
      title: 'Ainda faltam sílabas.',
      message: `Selecione todas as ${question.correctSyllables.length} sílabas antes de conferir a palavra.`,
      canAdvance: false,
      suggestHint: false,
    };
  }

  const formedWord = assembleWordFromIndices(question.shuffledSyllables, selectedIndices);
  const formula = question.correctSyllables.join(' + ');

  if (formedWord === question.targetWord) {
    return {
      status: 'correct',
      title: 'Palavra montada com sucesso!',
      message: `${formula} forma ${question.targetWord}.`,
      canAdvance: true,
      suggestHint: false,
    };
  }

  return {
    status: 'incorrect',
    title: 'Ainda não formou a palavra.',
    message: `As sílabas nessa ordem formam "${formedWord}". Use o botão Limpar para tentar outra ordem ou veja a dica.`,
    canAdvance: false,
    suggestHint: true,
  };
}

export function evaluateDailyReadingAnswer(
  question: DailyReadingQuestion,
  selectedIndex: number
): FeedbackResult {
  const chosenText = question.options[selectedIndex] ?? '';
  if (selectedIndex === question.correctIndex) {
    return {
      status: 'correct',
      title: 'Resposta correta!',
      message: `Isso mesmo: "${chosenText}". Você encontrou a informação no texto.`,
      canAdvance: true,
      suggestHint: false,
    };
  }

  return {
    status: 'incorrect',
    title: 'Ainda não é essa resposta.',
    message: `Releia o texto com calma e tente novamente. Se preferir, abra a dica abaixo.`,
    canAdvance: false,
    suggestHint: true,
  };
}

export function formatProgressLabel(currentIndex: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(safeTotal, Math.max(1, currentIndex + 1));
  return `Questão ${safeCurrent} de ${safeTotal}`;
}

export function getProgressPercent(
  currentIndex: number,
  total: number,
  currentAnsweredCorrectly: boolean
): number {
  const safeTotal = Math.max(1, total);
  const completedCount = currentIndex + (currentAnsweredCorrectly ? 1 : 0);
  return Math.round((Math.min(safeTotal, Math.max(0, completedCount)) / safeTotal) * 100);
}

export function getOtherActivities(current: ActivityId): ActivityId[] {
  const all: ActivityId[] = ['som-e-letra', 'monte-a-palavra', 'leitura-cotidiano'];
  return all.filter((id) => id !== current);
}

export function parseInitialActivityFromSearch(search: string): ActivityId | null {
  const params = new URLSearchParams(search);
  const explicit = params.get('activity');
  if (
    explicit === 'som-e-letra' ||
    explicit === 'monte-a-palavra' ||
    explicit === 'leitura-cotidiano'
  ) {
    return explicit;
  }
  if (params.get('autostart') === '1') {
    return 'som-e-letra';
  }
  return null;
}
