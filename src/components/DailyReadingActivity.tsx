import React, { useEffect, useState } from 'react';
import { ACTIVITY_THEMES, DAILY_READING_QUESTIONS } from '../data/activities';
import { evaluateDailyReadingAnswer, FeedbackResult } from '../game/engine';
import { speakPortuguese, stopSpeech } from '../utils/speech';
import { ActivityShell } from './ActivityShell';
import { ActivityIllustration, IconCheckCircle, IconInfoCircle } from './Illustrations';
import { OptionAudioButton } from './OptionAudioButton';

interface DailyReadingActivityProps {
  audioEnabled: boolean;
  onComplete: () => void;
  onAnnounce: (message: string) => void;
}

export const DailyReadingActivity: React.FC<DailyReadingActivityProps> = ({
  audioEnabled,
  onComplete,
  onAnnounce,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingOptionIdx, setSpeakingOptionIdx] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const theme = ACTIVITY_THEMES['leitura-cotidiano'];
  const question = DAILY_READING_QUESTIONS[currentIndex];
  const isSolved = feedback?.status === 'correct';
  const isLast = currentIndex === DAILY_READING_QUESTIONS.length - 1;

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    if (!audioEnabled) {
      stopSpeech();
      setIsSpeaking(false);
      setSpeakingOptionIdx(null);
      setSpeechNotice(null);
    }
  }, [audioEnabled]);

  const handleListen = () => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setSpeakingOptionIdx(null);
    const result = speakPortuguese(
      question.spokenText,
      audioEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta, mas você pode ler e responder normalmente.'
      );
    }
  };

  const handleSpeakOption = (optionText: string, idx: number) => {
    if (!audioEnabled) return;
    setSpeechNotice(null);
    setIsSpeaking(false);
    const result = speakPortuguese(
      optionText,
      audioEnabled,
      () => setSpeakingOptionIdx(idx),
      () => setSpeakingOptionIdx((prev) => (prev === idx ? null : prev))
    );
    if (result === 'unsupported') {
      setSpeechNotice(
        'Este navegador não oferece leitura em voz alta, mas você pode ler e responder normalmente.'
      );
    }
  };

  const handleChoose = (optionIdx: number) => {
    if (isSolved) return;
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingOptionIdx(null);
    setSelectedIndex(optionIdx);
    const result = evaluateDailyReadingAnswer(question, optionIdx);
    setFeedback(result);
  };

  const handleAdvance = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingOptionIdx(null);
    if (isLast) {
      onAnnounce('Atividade Leitura do cotidiano concluída.');
      onComplete();
      return;
    }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setSelectedIndex(null);
    setFeedback(null);
    setHintVisible(false);
    setSpeechNotice(null);
    onAnnounce(
      `Avançou para a questão ${nextIndex + 1} de ${DAILY_READING_QUESTIONS.length}.`
    );
  };

  const optionLetters = ['A', 'B', 'C'];

  return (
    <ActivityShell
      activityId="leitura-cotidiano"
      audioEnabled={audioEnabled}
      currentIndex={currentIndex}
      totalQuestions={DAILY_READING_QUESTIONS.length}
      instruction={question.question}
      listenLabel="Ouvir texto"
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
        <div className="flex flex-col gap-2.5" role="group" aria-label="Opções de resposta">
          {question.options.map((optionText, idx) => {
            const isSelected = selectedIndex === idx;
            const isCorrectChoice = isSelected && feedback?.status === 'correct';
            const isWrongChoice = isSelected && feedback?.status === 'incorrect';

            return (
              <div key={`${question.id}-opt-${idx}`} className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => handleChoose(idx)}
                  disabled={isSolved && !isCorrectChoice}
                  aria-pressed={isSelected}
                  className={`flex min-h-[54px] flex-1 items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-colors sm:gap-4 sm:px-4 ${
                    isCorrectChoice
                      ? 'border-[#235D52] bg-[#E6F2EE] text-[#1A4840]'
                      : isWrongChoice
                        ? 'border-[#C7644E] bg-[#FBEFEA] text-[#A3422E]'
                        : `border-[#DDD8CD] bg-[#FFFDF8] text-[#263238] ${theme.hoverBorder} ${theme.hoverBg} disabled:opacity-50`
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-[0.88rem] font-bold ${
                        isCorrectChoice
                          ? 'border-[#235D52] bg-[#235D52] text-[#FFFDF8]'
                          : isWrongChoice
                            ? 'border-[#A3422E] bg-[#A3422E] text-[#FFFDF8]'
                            : 'border-[#E7BFB4] bg-[#FBEFEA] text-[#A3422E]'
                      }`}
                    >
                      {optionLetters[idx]}
                    </span>
                    <span className="text-[1rem] font-semibold leading-snug sm:text-[1.02rem]">
                      {optionText}
                    </span>
                  </div>

                  {isCorrectChoice && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[0.84rem] font-bold text-[#1A4840]">
                      <IconCheckCircle className="h-4 w-4" />
                      <span>Correta</span>
                    </span>
                  )}
                  {isWrongChoice && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[0.84rem] font-bold text-[#A3422E]">
                      <IconInfoCircle className="h-4 w-4" />
                      <span>Tente outra</span>
                    </span>
                  )}
                </button>
                <OptionAudioButton
                  activityId="leitura-cotidiano"
                  baseAriaLabel={`Ouvir alternativa ${optionLetters[idx]}: ${optionText}`}
                  audioEnabled={audioEnabled}
                  isSpeaking={speakingOptionIdx === idx}
                  onSpeak={() => handleSpeakOption(optionText, idx)}
                />
              </div>
            );
          })}
        </div>
      }
    >
      {/* Coral-framed everyday document with preserved high-contrast light reading area */}
      <div className={`overflow-hidden rounded-xl border ${theme.softBorder} bg-[#FFFDF8]`}>
        <div
          className={`flex items-center justify-between border-b px-4 py-2.5 sm:px-5 ${theme.softBg} ${theme.softBorder}`}
        >
          <p className={`text-[0.84rem] font-bold ${theme.strongText}`}>
            {question.contextLabel}
          </p>
        </div>

        <div
          className={`p-4 sm:p-5 ${
            question.documentStyle === 'note'
              ? 'lined-note bg-[#FBF4E1]/45'
              : question.documentStyle === 'list'
                ? 'lined-note bg-[#FFFDF8]'
                : 'bg-[#FFFDF8]'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <h2 className="text-[1.12rem] font-bold tracking-tight text-[#263238]">
                {question.documentTitle}
              </h2>

              {question.documentStyle === 'list' ? (
                <ul className="mt-2.5 space-y-1.5 text-[1rem] leading-relaxed text-[#263238]">
                  {question.documentLines.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7644E]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-2.5 space-y-1.5 text-[1rem] leading-relaxed text-[#263238]">
                  {question.documentLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>

            <ActivityIllustration
              id={question.illustration}
              alt={question.illustrationAlt}
              className="h-20 w-24 shrink-0 self-center sm:self-start"
            />
          </div>
        </div>
      </div>
    </ActivityShell>
  );
};
