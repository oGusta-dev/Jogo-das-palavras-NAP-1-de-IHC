import React, { useEffect, useState } from 'react';
import { ACTIVITY_THEMES, SOUND_LETTER_QUESTIONS } from '../data/activities';
import {
  evaluateSoundLetterAnswer,
  FeedbackResult,
  getSpokenLetterName,
} from '../game/engine';
import { speakPortuguese, stopSpeech } from '../utils/speech';
import { ActivityShell } from './ActivityShell';
import { ActivityIllustration, IconCheckCircle, IconInfoCircle } from './Illustrations';
import { OptionAudioButton } from './OptionAudioButton';

interface SoundLetterActivityProps {
  audioEnabled: boolean;
  onComplete: () => void;
  onAnnounce: (message: string) => void;
}

export const SoundLetterActivity: React.FC<SoundLetterActivityProps> = ({
  audioEnabled,
  onComplete,
  onAnnounce,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingLetter, setSpeakingLetter] = useState<string | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const theme = ACTIVITY_THEMES['som-e-letra'];
  const question = SOUND_LETTER_QUESTIONS[currentIndex];
  const isSolved = feedback?.status === 'correct';
  const isLast = currentIndex === SOUND_LETTER_QUESTIONS.length - 1;

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  // Immediately stop narration and clear speaking indicator when user turns audio off
  useEffect(() => {
    if (!audioEnabled) {
      stopSpeech();
      setIsSpeaking(false);
      setSpeakingLetter(null);
      setSpeechNotice(null);
    }
  }, [audioEnabled]);

  const handleListen = () => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setSpeakingLetter(null);
    const result = speakPortuguese(
      question.spokenText,
      audioEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta. Desligue o áudio no cabeçalho para usar a alternativa visual com a palavra escrita.'
      );
    }
  };

  const handleSpeakLetter = (letter: string) => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setIsSpeaking(false);
    const result = speakPortuguese(
      getSpokenLetterName(letter),
      audioEnabled,
      () => setSpeakingLetter(letter),
      () => setSpeakingLetter((prev) => (prev === letter ? null : prev))
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta. Desligue o áudio no cabeçalho para usar a alternativa visual com a palavra escrita.'
      );
    }
  };

  const handleChoose = (letter: string) => {
    if (isSolved) return;
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingLetter(null);
    setSelectedLetter(letter);
    const result = evaluateSoundLetterAnswer(question, letter, audioEnabled);
    setFeedback(result);
  };

  const handleAdvance = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingLetter(null);
    if (isLast) {
      onAnnounce('Atividade Som e letra concluída.');
      onComplete();
      return;
    }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setSelectedLetter(null);
    setFeedback(null);
    setHintVisible(false);
    setSpeechNotice(null);
    onAnnounce(
      `Avançou para a questão ${nextIndex + 1} de ${SOUND_LETTER_QUESTIONS.length}.`
    );
  };

  const instructionText = audioEnabled
    ? 'Qual letra representa o som inicial da palavra que você ouviu?'
    : 'Com qual letra começa esta palavra?';

  return (
    <ActivityShell
      activityId="som-e-letra"
      audioEnabled={audioEnabled}
      currentIndex={currentIndex}
      totalQuestions={SOUND_LETTER_QUESTIONS.length}
      instruction={instructionText}
      listenLabel="Ouvir palavra"
      onListen={handleListen}
      isSpeaking={isSpeaking}
      speechNotice={speechNotice}
      hintText={question.hint}
      hintVisible={hintVisible}
      onToggleHint={() => setHintVisible((prev) => !prev)}
      feedback={feedback}
      onAdvance={handleAdvance}
      isLastQuestion={isLast}
      answersSection={
        <div
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5"
          role="group"
          aria-label="Escolha a letra inicial"
        >
          {question.options.map((letter) => {
            const isSelected = selectedLetter === letter;
            const isCorrectChoice = isSelected && feedback?.status === 'correct';
            const isWrongChoice = isSelected && feedback?.status === 'incorrect';

            return (
              <div key={letter} className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => handleChoose(letter)}
                  disabled={isSolved && !isCorrectChoice}
                  aria-label={`Letra ${letter}`}
                  aria-pressed={isSelected}
                  className={`flex min-h-[58px] flex-1 flex-row items-center justify-center gap-2.5 rounded-2xl border-2 px-4 py-3 transition-colors sm:min-h-[76px] sm:flex-col sm:gap-1 sm:py-3.5 ${
                    isCorrectChoice
                      ? 'border-[#255B8A] bg-[#EAF2F8] text-[#1C476D]'
                      : isWrongChoice
                        ? 'border-[#C7644E] bg-[#FBEFEA] text-[#A3422E]'
                        : `border-[#DDD8CD] bg-[#FFFDF8] text-[#263238] ${theme.hoverBorder} ${theme.hoverBg} disabled:opacity-50`
                  }`}
                >
                  <span className="text-[1.6rem] font-bold leading-none sm:text-[1.75rem]">
                    {letter}
                  </span>
                  {isCorrectChoice && (
                    <span className="inline-flex items-center gap-1 text-[0.82rem] font-semibold text-[#1C476D]">
                      <IconCheckCircle className="h-4 w-4 shrink-0" />
                      <span>Correta</span>
                    </span>
                  )}
                  {isWrongChoice && (
                    <span className="inline-flex items-center gap-1 text-[0.82rem] font-semibold text-[#A3422E]">
                      <IconInfoCircle className="h-4 w-4 shrink-0" />
                      <span>Tente outra</span>
                    </span>
                  )}
                </button>
                <OptionAudioButton
                  activityId="som-e-letra"
                  baseAriaLabel={`Ouvir letra ${letter}`}
                  audioEnabled={audioEnabled}
                  isSpeaking={speakingLetter === letter}
                  onSpeak={() => handleSpeakLetter(letter)}
                />
              </div>
            );
          })}
        </div>
      }
    >
      {/* Blue-tinted stimulus area: hides written word while audio is ON until answered correctly */}
      <div className={`rounded-xl border p-4 sm:p-6 ${theme.softBg} ${theme.softBorder}`}>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <div className="rounded-xl border border-[#DDD8CD] bg-[#FFFDF8] p-2.5 sm:p-3">
            <ActivityIllustration
              id={question.illustration}
              alt={question.illustrationAlt}
              className="h-20 w-28 shrink-0 sm:h-24 sm:w-32"
            />
          </div>

          <div className="text-center sm:text-left">
            {isSolved ? (
              <>
                <p className={`text-[0.84rem] font-semibold ${theme.strongText}`}>
                  Palavra revelada
                </p>
                <p
                  className="mt-1 text-[2rem] font-bold tracking-[0.14em] text-[#263238] sm:text-[2.35rem]"
                  aria-label={`Palavra: ${question.word}`}
                >
                  <span className="rounded-md bg-[#FFFDF8] px-1.5 text-[#1C476D] underline decoration-[#255B8A] decoration-2 underline-offset-4">
                    {question.word[0]}
                  </span>
                  <span>{question.word.slice(1)}</span>
                </p>
                <p className="mt-1.5 text-[0.92rem] text-[#263238]">
                  Separação em sílabas:{' '}
                  <strong className={`font-bold tracking-wide ${theme.strongText}`}>
                    {question.syllableGuide}
                  </strong>
                </p>
              </>
            ) : audioEnabled ? (
              <div className="max-w-sm">
                <p className={`text-[0.88rem] font-bold ${theme.strongText}`}>
                  Escute o som inicial
                </p>
                <p className="mt-1 text-[0.94rem] leading-relaxed text-[#263238]">
                  Use o botão <strong>Ouvir palavra</strong> abaixo e observe a imagem para
                  identificar com qual letra a palavra começa.
                </p>
              </div>
            ) : (
              <>
                <p className={`text-[0.84rem] font-bold ${theme.strongText}`}>
                  Alternativa visual (sem áudio)
                </p>
                <p
                  className="mt-1 text-[2rem] font-bold tracking-[0.14em] text-[#263238] sm:text-[2.35rem]"
                  aria-label={`Palavra: ${question.word}`}
                >
                  {question.word}
                </p>
                <p className="mt-1 text-[0.88rem] text-[#4D5B62]">
                  Observe a imagem e a primeira letra da palavra escrita acima.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </ActivityShell>
  );
};
