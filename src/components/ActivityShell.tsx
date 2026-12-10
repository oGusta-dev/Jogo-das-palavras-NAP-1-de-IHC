import React from 'react';
import { ACTIVITY_THEMES, ActivityId } from '../data/activities';
import { FeedbackResult, formatProgressLabel, getProgressPercent } from '../game/engine';
import {
  IconArrowRight,
  IconCheckCircle,
  IconHint,
  IconInfoCircle,
  IconStar,
  IconVolumeOff,
  IconVolumeOn,
} from './Illustrations';

interface ActivityShellProps {
  activityId: ActivityId;
  audioEnabled: boolean;
  currentIndex: number;
  totalQuestions: number;
  instruction: string;
  listenLabel: string;
  onListen: () => void;
  isSpeaking: boolean;
  speechNotice: string | null;
  hintText: string;
  hintVisible: boolean;
  onToggleHint: () => void;
  feedback: FeedbackResult | null;
  onAdvance: () => void;
  isLastQuestion: boolean;
  children: React.ReactNode;
  answersSection: React.ReactNode;
}

export const ActivityShell: React.FC<ActivityShellProps> = ({
  activityId,
  audioEnabled,
  currentIndex,
  totalQuestions,
  instruction,
  listenLabel,
  onListen,
  isSpeaking,
  speechNotice,
  hintText,
  hintVisible,
  onToggleHint,
  feedback,
  onAdvance,
  isLastQuestion,
  children,
  answersSection,
}) => {
  const theme = ACTIVITY_THEMES[activityId];
  const isSolved = feedback?.status === 'correct';
  const progressText = formatProgressLabel(currentIndex, totalQuestions);
  const progressPercent = getProgressPercent(currentIndex, totalQuestions, isSolved);

  return (
    <main
      id="conteudo-principal"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-3.5 sm:px-6 sm:py-6"
    >
      {/* Progress bar row in the activity's signature color */}
      <div className="mb-3 sm:mb-4">
        <div className="mb-1.5 flex items-center justify-between gap-4 text-[0.88rem]">
          <span className={`font-bold tabular-nums ${theme.strongText}`}>{progressText}</span>
          <span className="text-[#4D5B62] tabular-nums">{progressPercent}% concluído</span>
        </div>
        <div
          role="progressbar"
          aria-label="Progresso da atividade"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className={`h-2.5 w-full overflow-hidden rounded-full ${theme.progressTrack}`}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
            style={{ width: `${Math.max(6, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Central focal area: high-contrast reading card with secondary support actions */}
      <section
        aria-labelledby="instrucao-questao"
        className="notebook-card rounded-2xl p-4 sm:p-6"
      >
        <h1
          id="instrucao-questao"
          className="text-[1.12rem] font-bold leading-snug text-[#263238] sm:text-[1.24rem]"
        >
          {instruction}
        </h1>

        {/* Main word / illustration / everyday text */}
        <div className="mt-3.5 sm:mt-4">{children}</div>

        {/* Secondary actions directly near the prompt: Listen (when audio ON) or Status message (when audio OFF) + Hint */}
        <div className="mt-4 flex flex-col gap-2.5 border-t border-[#ECE7DC] pt-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
          {audioEnabled ? (
            <button
              type="button"
              onClick={onListen}
              className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#DDD8CD] bg-[#F8F5ED] px-4 py-2.5 text-[0.9rem] font-semibold text-[#263238] transition-colors sm:w-auto ${theme.hoverBorder} ${theme.hoverBg}`}
            >
              <IconVolumeOn className={`h-4 w-4 shrink-0 ${theme.strongText}`} />
              <span>{isSpeaking ? 'Lendo...' : listenLabel}</span>
            </button>
          ) : (
            <p
              id="status-audio-desligado"
              role="status"
              className="flex items-start gap-2 text-[0.88rem] leading-snug text-[#4D5B62]"
            >
              <IconVolumeOff className="mt-0.5 h-4 w-4 shrink-0 text-[#4D5B62]" />
              <span>Áudio desligado. Use o botão no cabeçalho para ativá-lo.</span>
            </p>
          )}

          <button
            type="button"
            onClick={onToggleHint}
            aria-expanded={hintVisible}
            className={`inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-[0.9rem] font-semibold transition-colors sm:w-auto ${
              hintVisible
                ? 'border-[#D5A746] bg-[#FBF4E1] text-[#263238]'
                : 'border-[#DFBE74] bg-[#FBF4E1]/55 text-[#263238] hover:border-[#D5A746] hover:bg-[#FBF4E1]'
            }`}
          >
            <IconHint className="h-4 w-4 shrink-0 text-[#7A5812]" />
            <span>{hintVisible ? 'Ocultar dica' : 'Pedir dica'}</span>
          </button>
        </div>

        {/* Optional polite notice if speech is unsupported */}
        {audioEnabled && speechNotice && (
          <p
            role="status"
            className="mt-3 rounded-xl border border-[#DDD8CD] bg-[#F8F5ED] px-4 py-2 text-[0.86rem] text-[#4D5B62]"
          >
            {speechNotice}
          </p>
        )}

        {/* Yellow-ochre hint box */}
        {hintVisible && (
          <div
            role="note"
            aria-label="Dica da questão"
            className="mt-3.5 flex items-start gap-3 rounded-xl border border-[#D5A746] bg-[#FBF4E1] px-4 py-3 text-[0.92rem] text-[#263238]"
          >
            <IconHint className="mt-0.5 h-5 w-5 shrink-0 text-[#7A5812]" />
            <div>
              <p className="font-bold text-[#7A5812]">Dica</p>
              <p className="mt-0.5 leading-relaxed text-[#263238]">{hintText}</p>
            </div>
          </div>
        )}
      </section>

      {/* Answer buttons area directly below */}
      <section aria-label="Opções de resposta" className="mt-4">
        {answersSection}
      </section>

      {/* Dedicated reserved feedback and advance zone */}
      <section
        aria-label="Retorno da resposta"
        aria-live="polite"
        aria-atomic="true"
        className="mt-4 min-h-[100px]"
      >
        {feedback ? (
          <div
            className={`rounded-2xl border p-4 sm:p-5 ${
              feedback.status === 'correct'
                ? 'border-[#235D52] bg-[#E6F2EE]'
                : 'border-[#C7644E] bg-[#FBEFEA]'
            }`}
          >
            <div className="flex items-start gap-3">
              {feedback.status === 'correct' ? (
                <IconCheckCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#235D52]" />
              ) : (
                <IconInfoCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#A3422E]" />
              )}
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`text-[1.02rem] font-bold ${
                      feedback.status === 'correct' ? 'text-[#1A4840]' : 'text-[#A3422E]'
                    }`}
                  >
                    {feedback.title}
                  </p>
                  {feedback.status === 'correct' && (
                    <span className="inline-flex items-center gap-1 text-[0.84rem] font-bold text-[#7A5812]">
                      <IconStar className="h-4 w-4 shrink-0" />
                      <span>Ponto conquistado</span>
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[0.94rem] leading-relaxed text-[#263238]">
                  {feedback.message}
                </p>

                {/* Offer hint quick button on incorrect answer if hint is still closed */}
                {feedback.suggestHint && !hintVisible && (
                  <button
                    type="button"
                    onClick={onToggleHint}
                    className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#D5A746] bg-[#FBF4E1] px-4 py-2 text-[0.88rem] font-semibold text-[#263238] transition-colors hover:bg-[#F8E9C1]"
                  >
                    <IconHint className="h-4 w-4 shrink-0 text-[#7A5812]" />
                    <span>Ver uma dica para tentar novamente</span>
                  </button>
                )}

                {/* Advance button appears only after correct answer is registered */}
                {feedback.canAdvance && (
                  <div className="mt-3.5">
                    <button
                      type="button"
                      onClick={onAdvance}
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-[0.98rem] font-semibold text-[#FFFDF8] transition-colors sm:w-auto ${theme.buttonBg} ${theme.buttonHover}`}
                    >
                      <span>{isLastQuestion ? 'Concluir atividade' : 'Próxima questão'}</span>
                      <IconArrowRight className="h-5 w-5 shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#DDD8CD] bg-[#FFFDF8]/70 px-5 py-3.5 text-[0.9rem] text-[#4D5B62]">
            Escolha sua resposta acima para ver o retorno aqui. Você pode tentar quantas vezes
            quiser.
          </div>
        )}
      </section>
    </main>
  );
};
