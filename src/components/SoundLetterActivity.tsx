import React, { useEffect, useState } from 'react';
import { ACTIVITY_THEMES, SOUND_LETTER_QUESTIONS } from '../data/activities';
import { evaluateSoundLetterAnswer, FeedbackResult } from '../game/engine';
import { speakPortuguese, stopSpeech } from '../utils/speech';
import { ActivityShell } from './ActivityShell';
import { ActivityIllustration, IconCheckCircle, IconInfoCircle } from './Illustrations';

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
    } else {
      setSpeechNotice(null);
    }
  }, [audioEnabled]);

  const handleListen = () => {
    setSpeechNotice(null);
    const result = speakPortuguese(
      question.spokenText,
      audioEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (result === 'muted') {
      setSpeechNotice(
        'O áudio está desligado. Você pode continuar pela imagem e pela leitura em partes, ou clicar em "Ativar áudio" no cabeçalho.'
      );
    } else if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta. Use a imagem e a leitura em partes para responder normalmente.'
      );
    }
  };

  const handleChoose = (letter: string) => {
    if (isSolved) return;
    stopSpeech();
    setIsSpeaking(false);
    setSelectedLetter(letter);
    const result = evaluateSoundLetterAnswer(question, letter);
    setFeedback(result);
  };

  const handleAdvance = () => {
    stopSpeech();
    setIsSpeaking(false);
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

  return (
    <ActivityShell
      activityId="som-e-letra"
      audioEnabled={audioEnabled}
      currentIndex={currentIndex}
      totalQuestions={SOUND_LETTER_QUESTIONS.length}
      instruction="Com qual letra começa esta palavra?"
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
        <div className="grid grid-cols-3 gap-3 sm:gap-4" role="group" aria-label="Escolha a letra inicial">
          {question.options.map((letter) => {
            const isSelected = selectedLetter === letter;
            const isCorrectChoice = isSelected && feedback?.status === 'correct';
            const isWrongChoice = isSelected && feedback?.status === 'incorrect';

            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleChoose(letter)}
                disabled={isSolved && !isCorrectChoice}
                aria-label={`Letra ${letter}`}
                aria-pressed={isSelected}
                className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-4 py-3.5 transition-colors ${
                  isCorrectChoice
                    ? 'border-[#255B8A] bg-[#EAF2F8] text-[#1C476D]'
                    : isWrongChoice
                      ? 'border-[#C7644E] bg-[#FBEFEA] text-[#A3422E]'
                      : `border-[#DDD8CD] bg-[#FFFDF8] text-[#263238] ${theme.hoverBorder} ${theme.hoverBg} disabled:opacity-50`
                }`}
              >
                <span className="text-[1.75rem] font-bold leading-none">{letter}</span>
                {isCorrectChoice && (
                  <span className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-[#1C476D]">
                    <IconCheckCircle className="h-3.5 w-3.5" />
                    <span>Correta</span>
                  </span>
                )}
                {isWrongChoice && (
                  <span className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-[#A3422E]">
                    <IconInfoCircle className="h-3.5 w-3.5" />
                    <span>Tente outra</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      }
    >
      {/* Blue-tinted stimulus area with clear visual alternative (illustration + word + syllable reading cue) */}
      <div
        className={`rounded-xl border p-5 sm:p-6 ${theme.softBg} ${theme.softBorder}`}
      >
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
          <div className="rounded-xl border border-[#DDD8CD] bg-[#FFFDF8] p-3">
            <ActivityIllustration
              id={question.illustration}
              alt={question.illustrationAlt}
              className="h-24 w-32 shrink-0"
            />
          </div>

          <div className="text-center sm:text-left">
            <p className={`text-[0.84rem] font-semibold ${theme.strongText}`}>
              Observe a imagem e a palavra
            </p>
            <p
              className="mt-1 text-[2.15rem] font-bold tracking-[0.14em] text-[#263238] sm:text-[2.45rem]"
              aria-label={`Palavra: ${question.word}`}
            >
              {isSolved ? (
                <>
                  <span className="rounded-md bg-[#FFFDF8] px-1.5 text-[#1C476D] underline decoration-[#255B8A] decoration-2 underline-offset-4">
                    {question.word[0]}
                  </span>
                  <span>{question.word.slice(1)}</span>
                </>
              ) : (
                question.word
              )}
            </p>
            <p className="mt-1.5 text-[0.92rem] text-[#4D5B62]">
              Leitura em partes:{' '}
              <strong className="font-bold tracking-wide text-[#263238]">
                {question.syllableGuide}
              </strong>
            </p>
          </div>
        </div>

        {!audioEnabled && (
          <p className="mt-4 border-t border-[#B7CFE3]/70 pt-3 text-center text-[0.86rem] text-[#1C476D] sm:text-left">
            Modo sem áudio ativo: use a ilustração, a palavra escrita e a leitura em partes acima
            para identificar a letra inicial.
          </p>
        )}
      </div>
    </ActivityShell>
  );
};
