import React from 'react';
import { ACTIVITY_THEMES, ActivityId, getActivityMeta } from '../data/activities';
import { getOtherActivities } from '../game/engine';
import {
  ActivityMiniIcon,
  IconArrowLeft,
  IconArrowRight,
  IconRotate,
  IconStar,
  RewardSealIllustration,
} from './Illustrations';

interface CompletionScreenProps {
  activityId: ActivityId;
  onRepeat: () => void;
  onSelectActivity: (id: ActivityId) => void;
  onGoHome: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  activityId,
  onRepeat,
  onSelectActivity,
  onGoHome,
}) => {
  const current = getActivityMeta(activityId);
  const currentTheme = ACTIVITY_THEMES[activityId];
  const others = getOtherActivities(activityId).map((id) => getActivityMeta(id));

  return (
    <main
      id="conteudo-principal"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6"
    >
      <section
        aria-labelledby="titulo-conclusao"
        className="notebook-card rounded-2xl p-6 sm:p-9"
      >
        {/* Yellow-ochre visual reward banner */}
        <div className="flex flex-col items-center gap-4 rounded-xl border border-[#DFBE74] bg-[#FBF4E1] p-5 text-center sm:flex-row sm:text-left">
          <RewardSealIllustration className="h-24 w-24 shrink-0" />
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-[#7A5812]">
              <IconStar className="h-4 w-4 shrink-0" />
              <span>Atividade concluída · Recompensa desbloqueada</span>
            </div>
            <h1
              id="titulo-conclusao"
              className="mt-1.5 text-[1.6rem] font-bold leading-snug text-[#263238] sm:text-[1.9rem]"
            >
              Parabéns! Você finalizou “{current.title}”.
            </h1>
            <p className="mt-2 text-[0.96rem] leading-relaxed text-[#263238]">
              Você completou todas as {current.questionCount} questões com atenção. Cada prática
              fortalece a leitura e a escrita no cotidiano.
            </p>
          </div>
        </div>

        {/* Primary actions: Repeat & Back to menu */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRepeat}
            className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-[0.98rem] font-semibold text-[#FFFDF8] transition-colors ${currentTheme.buttonBg} ${currentTheme.buttonHover}`}
          >
            <IconRotate className="h-5 w-5 shrink-0" />
            <span>Repetir atividade</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#DDD8CD] bg-[#F8F5ED] px-6 py-3 text-[0.98rem] font-semibold text-[#263238] transition-colors hover:border-[#263238] hover:bg-[#EFE9DB]"
          >
            <IconArrowLeft className="h-5 w-5 shrink-0" />
            <span>Voltar ao menu</span>
          </button>
        </div>

        {/* Choose another activity */}
        <div className="mt-7 border-t border-[#DDD8CD] pt-6">
          <h2 className="text-[1rem] font-bold text-[#263238]">Escolher outra atividade</h2>
          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {others.map((other) => {
              const otherTheme = ACTIVITY_THEMES[other.id];
              return (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onSelectActivity(other.id)}
                  className={`flex min-h-[64px] items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors ${otherTheme.softBg} ${otherTheme.softBorder} ${otherTheme.hoverBorder}`}
                >
                  <div className="flex items-center gap-3">
                    <ActivityMiniIcon activityId={other.id} className="h-6 w-6 shrink-0" />
                    <div>
                      <p className={`font-bold ${otherTheme.strongText}`}>{other.title}</p>
                      <p className="text-[0.84rem] text-[#4D5B62]">
                        {other.questionCount} questões
                      </p>
                    </div>
                  </div>
                  <IconArrowRight className={`h-5 w-5 shrink-0 ${otherTheme.strongText}`} />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
