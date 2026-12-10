import React from 'react';
import { ACTIVITY_THEMES, ActivityId } from '../data/activities';
import { getOptionAudioAriaLabel } from '../game/engine';
import { IconVolumeOff, IconVolumeOn } from './Illustrations';

interface OptionAudioButtonProps {
  activityId: ActivityId;
  baseAriaLabel: string;
  audioEnabled: boolean;
  isSpeaking: boolean;
  onSpeak: () => void;
  describedById?: string;
}

export const OptionAudioButton: React.FC<OptionAudioButtonProps> = ({
  activityId,
  baseAriaLabel,
  audioEnabled,
  isSpeaking,
  onSpeak,
  describedById = 'status-audio-desligado',
}) => {
  const theme = ACTIVITY_THEMES[activityId];
  const accessibleLabel = getOptionAudioAriaLabel(baseAriaLabel, audioEnabled);

  return (
    <button
      type="button"
      onClick={onSpeak}
      disabled={!audioEnabled}
      aria-label={accessibleLabel}
      aria-describedby={!audioEnabled ? describedById : undefined}
      title={accessibleLabel}
      className={`inline-flex min-h-[54px] min-w-[52px] shrink-0 items-center justify-center rounded-2xl border-2 px-3 transition-colors ${
        !audioEnabled
          ? 'cursor-not-allowed border-[#DDD8CD] bg-[#F2EDE1]/70 text-[#4D5B62]/55'
          : isSpeaking
            ? `${theme.selectedBorder} ${theme.selectedBg} ${theme.selectedText}`
            : `border-[#DDD8CD] bg-[#FFFDF8] ${theme.strongText} ${theme.hoverBorder} ${theme.hoverBg}`
      }`}
    >
      {audioEnabled ? (
        <IconVolumeOn className="h-5 w-5 shrink-0" />
      ) : (
        <IconVolumeOff className="h-5 w-5 shrink-0" />
      )}
    </button>
  );
};
