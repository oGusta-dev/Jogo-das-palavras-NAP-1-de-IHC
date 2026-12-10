import React, { useEffect, useState } from 'react';
import { ACTIVITY_THEMES, BUILD_WORD_QUESTIONS } from '../data/activities';
import {
  appendSyllableIndex,
  evaluateBuildWordAnswer,
  FeedbackResult,
  getSpokenSyllableText,
  removeSyllablePosition,
} from '../game/engine';
import { speakPortuguese, stopSpeech } from '../utils/speech';
import { ActivityShell } from './ActivityShell';
import { ActivityIllustration, IconCheckCircle, IconClear } from './Illustrations';
import { OptionAudioButton } from './OptionAudioButton';

interface BuildWordActivityProps {
  audioEnabled: boolean;
  onComplete: () => void;
  onAnnounce: (message: string) => void;
}

export const BuildWordActivity: React.FC<BuildWordActivityProps> = ({
  audioEnabled,
  onComplete,
  onAnnounce,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingSyllableIdx, setSpeakingSyllableIdx] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const theme = ACTIVITY_THEMES['monte-a-palavra'];
  const question = BUILD_WORD_QUESTIONS[currentIndex];
  const isSolved = feedback?.status === 'correct';
  const isLast = currentIndex === BUILD_WORD_QUESTIONS.length - 1;
  const totalSlots = question.correctSyllables.length;

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    if (!audioEnabled) {
      stopSpeech();
      setIsSpeaking(false);
      setSpeakingSyllableIdx(null);
      setSpeechNotice(null);
    }
  }, [audioEnabled]);

  const handleListen = () => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setSpeakingSyllableIdx(null);
    const result = speakPortuguese(
      question.spokenText,
      audioEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta, mas você pode montar todas as palavras pela imagem.'
      );
    }
  };

  const handleSpeakSyllable = (syllable: string, idx: number) => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setIsSpeaking(false);
    const result = speakPortuguese(
      getSpokenSyllableText(syllable),
      audioEnabled,
      () => setSpeakingSyllableIdx(idx),
      () => setSpeakingSyllableIdx((prev) => (prev === idx ? null : prev))
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta, mas você pode montar todas as palavras pela imagem.'
      );
    }
  };

  const handlePickSyllable = (syllableIdx: number) => {
    if (isSolved) return;
    const next = appendSyllableIndex(selectedIndices, syllableIdx, totalSlots);
    setSelectedIndices(next);
    if (feedback?.status === 'incorrect') {
      setFeedback(null);
    }
  };

  const handleRemoveSlot = (slotPosition: number) => {
    if (isSolved) return;
    setSelectedIndices((prev) => removeSyllablePosition(prev, slotPosition));
    if (feedback?.status === 'incorrect') {
      setFeedback(null);
    }
  };

  const handleClear = () => {
    if (isSolved) return;
    setSelectedIndices([]);
    setFeedback(null);
    onAnnounce('Sílabas removidas. Você pode montar a palavra novamente.');
  };

  const handleCheckWord = () => {
    if (isSolved) return;
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingSyllableIdx(null);
    const result = evaluateBuildWordAnswer(question, selectedIndices);
    setFeedback(result);
  };

  const handleAdvance = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingSyllableIdx(null);
    if (isLast) {
      onAnnounce('Atividade Monte a palavra concluída.');
      onComplete();
      return;
    }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setSelectedIndices([]);
    setFeedback(null);
    setHintVisible(false);
    setSpeechNotice(null);
    onAnnounce(
      `Avançou para a questão ${nextIndex + 1} de ${BUILD_WORD_QUESTIONS.length}.`
    );
  };

  return (
    <ActivityShell
      activityId="monte-a-palavra"
      audioEnabled={audioEnabled}
      currentIndex={currentIndex}
      totalQuestions={BUILD_WORD_QUESTIONS.length}
      instruction="Selecione as sílabas na ordem certa para formar a palavra:"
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
        <div className="space-y-4">
          {/* Syllable selection buttons with separate option audio buttons */}
          <div
            role="group"
            aria-label="Sílabas disponíveis"
            className={`grid grid-cols-1 gap-2.5 sm:gap-3.5 ${
              question.shuffledSyllables.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            }`}
          >
            {question.shuffledSyllables.map((syllable, idx) => {
              const isUsed = selectedIndices.includes(idx);
              return (
                <div key={`${question.id}-syl-${idx}`} className="flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => handlePickSyllable(idx)}
                    disabled={isUsed || isSolved}
                    aria-label={`Selecionar sílaba ${syllable}`}
                    aria-pressed={isUsed}
                    className={`flex min-h-[60px] flex-1 flex-col items-center justify-center rounded-2xl border-2 px-4 py-3 text-[1.32rem] font-bold tracking-wider transition-colors sm:min-h-[66px] ${
                      isUsed
                        ? 'cursor-not-allowed border-dashed border-[#B0D4C8] bg-[#E6F2EE]/55 text-[#4D5B62]/65'
                        : `border-[#DDD8CD] bg-[#FFFDF8] text-[#263238] ${theme.hoverBorder} ${theme.hoverBg}`
                    }`}
                  >
                    <span>{syllable}</span>
                    {isUsed && (
                      <span className="mt-0.5 text-[0.72rem] font-medium tracking-normal text-[#4D5B62]">
                        Escolhida
                      </span>
                    )}
                  </button>
                  <OptionAudioButton
                    activityId="monte-a-palavra"
                    baseAriaLabel={`Ouvir sílaba ${syllable}`}
                    audioEnabled={audioEnabled}
                    isSpeaking={speakingSyllableIdx === idx}
                    onSpeak={() => handleSpeakSyllable(syllable, idx)}
                  />
                </div>
              );
            })}
          </div>

          {/* Clear + Check word action buttons (shown while assembling) */}
          {!isSolved && (
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="button"
                onClick={handleClear}
                disabled={selectedIndices.length === 0}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#DDD8CD] bg-[#FFFDF8] px-5 py-2.5 text-[0.95rem] font-semibold text-[#263238] transition-colors hover:border-[#C7644E] hover:bg-[#FBEFEA] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <IconClear className="h-5 w-5 shrink-0" />
                <span>Limpar</span>
              </button>

              <button
                type="button"
                onClick={handleCheckWord}
                disabled={selectedIndices.length === 0}
                className={`inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-[0.96rem] font-semibold text-[#FFFDF8] transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${theme.buttonBg} ${theme.buttonHover}`}
              >
                <IconCheckCircle className="h-5 w-5 shrink-0" />
                <span>Conferir palavra</span>
              </button>
            </div>
          )}
        </div>
      }
    >
      <div
        className={`flex flex-col items-center gap-4 rounded-xl border p-4 sm:flex-row sm:justify-center sm:gap-8 sm:p-5 ${theme.softBg} ${theme.softBorder}`}
      >
        <div className="rounded-xl border border-[#DDD8CD] bg-[#FFFDF8] p-3">
          <ActivityIllustration
            id={question.illustration}
            alt={question.illustrationAlt}
            className="h-24 w-32 shrink-0"
          />
        </div>

        {/* Word slots showing assembled syllables in order */}
        <div className="text-center sm:text-left">
          <p className={`text-[0.84rem] font-semibold ${theme.strongText}`}>
            Palavra montada ({selectedIndices.length} de {totalSlots} sílabas)
          </p>
          <div
            className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start"
            role="group"
            aria-label="Espaços da palavra montada"
          >
            {Array.from({ length: totalSlots }).map((_, slotIdx) => {
              const pickedIdx = selectedIndices[slotIdx];
              const syllableText =
                pickedIdx !== undefined ? question.shuffledSyllables[pickedIdx] : null;

              return (
                <React.Fragment key={`${question.id}-slot-${slotIdx}`}>
                  {slotIdx > 0 && (
                    <span className="text-[1.05rem] font-bold text-[#4D5B62]" aria-hidden="true">
                      +
                    </span>
                  )}
                  {syllableText ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveSlot(slotIdx)}
                      disabled={isSolved}
                      aria-label={`Remover sílaba ${syllableText} da posição ${slotIdx + 1}`}
                      title={isSolved ? undefined : 'Clique para retirar esta sílaba'}
                      className={`inline-flex min-h-[54px] min-w-[76px] items-center justify-center rounded-xl border-2 px-3.5 py-2 text-[1.28rem] font-bold tracking-wider transition-colors ${
                        isSolved
                          ? 'border-[#235D52] bg-[#FFFDF8] text-[#1A4840]'
                          : 'border-[#235D52] bg-[#FFFDF8] text-[#263238] hover:border-[#C7644E] hover:bg-[#FBEFEA]'
                      }`}
                    >
                      {syllableText}
                    </button>
                  ) : (
                    <div
                      aria-label={`Espaço ${slotIdx + 1} vazio`}
                      className="inline-flex min-h-[54px] min-w-[76px] items-center justify-center rounded-xl border-2 border-dashed border-[#8DB7AA] bg-[#FFFDF8]/85 px-3.5 py-2 text-[0.92rem] font-medium text-[#4D5B62] tabular-nums"
                    >
                      {slotIdx + 1}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          {!isSolved && selectedIndices.length > 0 && (
            <p className="mt-2 text-[0.8rem] text-[#4D5B62]">
              Toque em uma sílaba acima para retirá-la.
            </p>
          )}
        </div>
      </div>
    </ActivityShell>
  );
};
