import React from 'react';
import { ACTIVITY_THEMES, ActivityId } from '../data/activities';
import {
  DEFAULT_TEXT_SCALE,
  getAudioToggleLabel,
  getTextScaleLabel,
  TEXT_SCALE_STEPS,
  TextScalePx,
} from '../game/engine';
import {
  ActivityMiniIcon,
  BrandMark,
  IconArrowLeft,
  IconVolumeOff,
  IconVolumeOn,
} from './Illustrations';

interface AppHeaderProps {
  activeActivityId: ActivityId | null;
  activeTitle: string | null;
  onGoHome: () => void;
  textSize: TextScalePx;
  onIncreaseText: () => void;
  onDecreaseText: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeActivityId,
  activeTitle,
  onGoHome,
  textSize,
  onIncreaseText,
  onDecreaseText,
  audioEnabled,
  onToggleAudio,
}) => {
  const isMinText = textSize <= TEXT_SCALE_STEPS[0];
  const isMaxText = textSize >= TEXT_SCALE_STEPS[TEXT_SCALE_STEPS.length - 1];
  const activeTheme = activeActivityId ? ACTIVITY_THEMES[activeActivityId] : null;
  const audioActionLabel = getAudioToggleLabel(audioEnabled);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#DDD8CD] bg-[#FFFDF8]/95 backdrop-blur-xs">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#235D52] focus:px-4 focus:py-2 focus:text-[#FFFDF8] focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3.5">
        {/* Left zone: Brand on Home, or Back to Menu + Activity Title with themed icon */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          {activeTitle && activeTheme && activeActivityId ? (
            <>
              <button
                type="button"
                onClick={onGoHome}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border border-[#DDD8CD] bg-[#F8F5ED] px-3 py-1.5 text-[0.86rem] font-semibold text-[#263238] transition-colors whitespace-nowrap ${activeTheme.hoverBorder} ${activeTheme.hoverBg}`}
              >
                <IconArrowLeft className="h-4 w-4 shrink-0" />
                <span>Voltar ao menu</span>
              </button>
              <span className="hidden h-5 w-px bg-[#DDD8CD] sm:inline-block" aria-hidden="true" />
              <div className="flex min-w-0 items-center gap-2">
                <ActivityMiniIcon activityId={activeActivityId} className="h-5 w-5 shrink-0" />
                <p className={`truncate text-[0.96rem] font-bold tracking-tight ${activeTheme.strongText}`}>
                  {activeTitle}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
              <span className="text-[1.08rem] font-bold tracking-tight text-[#263238] whitespace-nowrap sm:text-[1.15rem]">
                Palavra em Jogo
              </span>
            </div>
          )}
        </div>

        {/* Right zone: Single persistent Accessibility Controls region */}
        <div
          role="region"
          aria-label="Opções de acessibilidade"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          <div className="inline-flex items-center rounded-xl border border-[#DDD8CD] bg-[#F8F5ED] p-0.5">
            <button
              type="button"
              onClick={onDecreaseText}
              disabled={isMinText}
              aria-label="Diminuir tamanho do texto"
              title="Diminuir tamanho do texto"
              className="inline-flex min-h-[38px] min-w-[42px] items-center justify-center rounded-lg px-2 text-[0.88rem] font-bold text-[#263238] transition-colors hover:bg-[#FFFDF8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              A−
            </button>
            <span
              className="px-1.5 text-[0.78rem] font-medium text-[#4D5B62] tabular-nums whitespace-nowrap"
              aria-live="polite"
            >
              {textSize === DEFAULT_TEXT_SCALE ? 'Texto' : getTextScaleLabel(textSize)}
            </span>
            <button
              type="button"
              onClick={onIncreaseText}
              disabled={isMaxText}
              aria-label="Aumentar tamanho do texto"
              title="Aumentar tamanho do texto"
              className="inline-flex min-h-[38px] min-w-[42px] items-center justify-center rounded-lg px-2 text-[0.88rem] font-bold text-[#263238] transition-colors hover:bg-[#FFFDF8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            aria-label={audioActionLabel}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-[0.86rem] font-semibold transition-colors whitespace-nowrap ${
              audioEnabled
                ? 'border-[#235D52] bg-[#E6F2EE] text-[#1A4840] hover:bg-[#D6EAE3]'
                : 'border-[#DDD8CD] bg-[#F8F5ED] text-[#263238] hover:border-[#235D52] hover:bg-[#E6F2EE]'
            }`}
          >
            {audioEnabled ? (
              <IconVolumeOff className="h-4 w-4 shrink-0" />
            ) : (
              <IconVolumeOn className="h-4 w-4 shrink-0" />
            )}
            <span>{audioActionLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
