import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTIVITY_THEMES,
  BUILD_WORD_QUESTIONS,
  DAILY_READING_QUESTIONS,
  SOUND_LETTER_QUESTIONS,
} from '../data/activities';
import {
  appendSyllableIndex,
  assembleWordFromIndices,
  evaluateBuildWordAnswer,
  evaluateDailyReadingAnswer,
  evaluateSoundLetterAnswer,
  formatProgressLabel,
  getAudioToggleLabel,
  getOptionAudioAriaLabel,
  getOtherActivities,
  getProgressPercent,
  getSpokenLetterName,
  getSpokenSyllableText,
  parseInitialActivityFromSearch,
  removeSyllablePosition,
  stepTextScale,
} from './engine';

test('each minigame has at least 3 Brazilian Portuguese examples and distinct color themes', () => {
  assert.ok(SOUND_LETTER_QUESTIONS.length >= 3);
  assert.ok(BUILD_WORD_QUESTIONS.length >= 3);
  assert.ok(DAILY_READING_QUESTIONS.length >= 3);
  assert.equal(ACTIVITY_THEMES['som-e-letra'].colorName, 'azul');
  assert.equal(ACTIVITY_THEMES['monte-a-palavra'].colorName, 'verde');
  assert.equal(ACTIVITY_THEMES['leitura-cotidiano'].colorName, 'coral');
  for (const q of SOUND_LETTER_QUESTIONS) {
    assert.ok(q.syllableGuide.length > 0);
  }
});

test('audio toggle label and option audio helpers format accessible labels and pt-BR speech cleanly', () => {
  assert.equal(getAudioToggleLabel(true), 'Desligar áudio');
  assert.equal(getAudioToggleLabel(false), 'Ativar áudio');
  assert.equal(getSpokenLetterName('C'), 'cê');
  assert.equal(getSpokenLetterName('M'), 'ême');
  assert.equal(getSpokenLetterName('P'), 'pê');
  assert.equal(getSpokenSyllableText('FÉ'), 'fé');
  assert.equal(getSpokenSyllableText('SA'), 'sa');
  assert.equal(getOptionAudioAriaLabel('Ouvir letra C', true), 'Ouvir letra C');
  assert.match(
    getOptionAudioAriaLabel('Ouvir letra C', false),
    /áudio desligado; ative o áudio no cabeçalho/
  );
});

test('hints across all three minigames guide reasoning without spoiling the answer', () => {
  const hasWholeWord = (text: string, token: string) =>
    new RegExp(`(?<![\\p{L}\\p{N}])${token}(?![\\p{L}\\p{N}])`, 'u').test(text);

  for (const q of SOUND_LETTER_QUESTIONS) {
    const upperHint = q.hint.toUpperCase();
    assert.equal(upperHint.includes(q.word), false, `Som e letra hint leaked word ${q.word}`);
    assert.equal(
      hasWholeWord(upperHint, q.correctLetter),
      false,
      `Som e letra hint named letter ${q.correctLetter}`
    );
  }

  for (const q of BUILD_WORD_QUESTIONS) {
    const upperHint = q.hint.toUpperCase();
    assert.equal(
      upperHint.includes(q.targetWord),
      false,
      `Monte a palavra hint leaked target word ${q.targetWord}`
    );
    for (const syl of q.correctSyllables) {
      assert.equal(
        hasWholeWord(upperHint, syl),
        false,
        `Monte a palavra hint leaked syllable ${syl}`
      );
    }
  }

  for (const q of DAILY_READING_QUESTIONS) {
    const correctOption = q.options[q.correctIndex].toLowerCase();
    assert.equal(
      q.hint.toLowerCase().includes(correctOption),
      false,
      `Leitura hint leaked answer "${correctOption}"`
    );
  }
});

test('Som e letra hides written word on wrong answer with audio on, and explains sound-letter link on success', () => {
  const casa = SOUND_LETTER_QUESTIONS[0];
  const right = evaluateSoundLetterAnswer(casa, 'C', true);
  assert.equal(right.status, 'correct');
  assert.equal(right.canAdvance, true);
  assert.equal(right.suggestHint, false);
  assert.match(right.message, /CASA/);
  assert.match(right.message, /CA · SA/);

  const wrongWithAudio = evaluateSoundLetterAnswer(casa, 'M', true);
  assert.equal(wrongWithAudio.status, 'incorrect');
  assert.equal(wrongWithAudio.canAdvance, false);
  assert.equal(wrongWithAudio.suggestHint, true);
  assert.equal(wrongWithAudio.message.includes(casa.word), false);

  const wrongSilent = evaluateSoundLetterAnswer(casa, 'M', false);
  assert.equal(wrongSilent.status, 'incorrect');
  assert.match(wrongSilent.message, /CASA/);

  for (const q of SOUND_LETTER_QUESTIONS) {
    assert.equal(q.hint.toUpperCase().includes(q.word), false);
    assert.ok(q.soundExplanation.length > 0);
  }
});

test('Monte a palavra syllable selection, removal, and CASA evaluation', () => {
  const casa = BUILD_WORD_QUESTIONS[0]; // shuffled: ['SA', 'CA']
  let selected: number[] = [];

  // Select wrong order first: SA then CA
  selected = appendSyllableIndex(selected, 0, 2);
  selected = appendSyllableIndex(selected, 0, 2); // duplicate ignored
  assert.deepEqual(selected, [0]);

  selected = appendSyllableIndex(selected, 1, 2);
  assert.equal(assembleWordFromIndices(casa.shuffledSyllables, selected), 'SACA');

  const wrong = evaluateBuildWordAnswer(casa, selected);
  assert.equal(wrong.status, 'incorrect');
  assert.equal(wrong.canAdvance, false);
  assert.equal(wrong.suggestHint, true);

  // Remove first slot and rebuild correctly: CA (index 1) + SA (index 0)
  selected = removeSyllablePosition(selected, 0);
  assert.deepEqual(selected, [1]);
  selected = appendSyllableIndex(selected, 0, 2);
  assert.equal(assembleWordFromIndices(casa.shuffledSyllables, selected), 'CASA');

  const right = evaluateBuildWordAnswer(casa, selected);
  assert.equal(right.status, 'correct');
  assert.equal(right.canAdvance, true);
  assert.match(right.message, /CA \+ SA forma CASA/);
});

test('Monte a palavra rejects incomplete submission without advancing', () => {
  const janela = BUILD_WORD_QUESTIONS[2]; // 3 syllables
  const incomplete = evaluateBuildWordAnswer(janela, [1]);
  assert.equal(incomplete.status, 'incorrect');
  assert.equal(incomplete.canAdvance, false);
});

test('Leitura do cotidiano evaluates correct and incorrect choices', () => {
  const posto = DAILY_READING_QUESTIONS[0];
  const wrong = evaluateDailyReadingAnswer(posto, 2);
  assert.equal(wrong.status, 'incorrect');
  assert.equal(wrong.canAdvance, false);
  assert.equal(wrong.suggestHint, true);

  const right = evaluateDailyReadingAnswer(posto, 0);
  assert.equal(right.status, 'correct');
  assert.equal(right.canAdvance, true);
});

test('text scale stepping stays within accessible bounds', () => {
  assert.equal(stepTextScale(18, 'up'), 20);
  assert.equal(stepTextScale(24, 'up'), 24);
  assert.equal(stepTextScale(18, 'down'), 16);
  assert.equal(stepTextScale(16, 'down'), 16);
});

test('progress label, percentage, other activities, and query parsing', () => {
  assert.equal(formatProgressLabel(1, 4), 'Questão 2 de 4');
  assert.equal(getProgressPercent(0, 4, false), 0);
  assert.equal(getProgressPercent(0, 4, true), 25);
  assert.equal(getProgressPercent(3, 4, true), 100);
  assert.deepEqual(getOtherActivities('som-e-letra'), ['monte-a-palavra', 'leitura-cotidiano']);
  assert.equal(parseInitialActivityFromSearch('?autostart=1'), 'som-e-letra');
  assert.equal(parseInitialActivityFromSearch('?activity=monte-a-palavra'), 'monte-a-palavra');
  assert.equal(parseInitialActivityFromSearch(''), null);
});
