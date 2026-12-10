import React from 'react';
import { ACTIVITIES_META, ACTIVITY_THEMES, ActivityId } from '../data/activities';
import { ActivityIllustration, IconArrowRight, IconStar } from './Illustrations';

interface HomeScreenProps {
  onSelectActivity: (activityId: ActivityId) => void;
  completedActivities: ActivityId[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectActivity,
  completedActivities,
}) => {
  return (
    <main id="conteudo-principal" className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-10">
      {/* Intro section */}
      <section aria-labelledby="titulo-inicio" className="max-w-3xl">
        <p className="text-[0.88rem] font-semibold text-[#235D52]">
          Caderno de leitura e escrita · Português do Brasil
        </p>
        <h1
          id="titulo-inicio"
          className="mt-1.5 text-[1.75rem] font-bold leading-tight tracking-tight text-[#263238] sm:mt-2 sm:text-[2.25rem]"
          style={{ textWrap: 'balance' }}
        >
          Pratique leitura e escrita com calma, no seu próprio ritmo.
        </h1>
        <p className="mt-2.5 text-[1rem] leading-relaxed text-[#4D5B62] sm:mt-3">
          Escolha uma das três atividades abaixo para relacionar sons e letras, montar palavras com
          sílabas ou ler placas, listas e recados do dia a dia.
        </p>
      </section>

      {/* Subtle hairline divider */}
      <hr className="my-5 border-t border-[#DDD8CD] sm:my-7" />

      {/* Activity cards grid: 3 columns on desktop/tablet, 1 column on mobile */}
      <section aria-label="Atividades disponíveis">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACTIVITIES_META.map((activity, index) => {
            const isDone = completedActivities.includes(activity.id);
            const theme = ACTIVITY_THEMES[activity.id];
            return (
              <article
                key={activity.id}
                className={`flex flex-col rounded-2xl border p-6 shadow-[0_2px_6px_rgba(38,50,56,0.05)] transition-transform duration-200 hover:-translate-y-0.5 ${theme.softBg} ${theme.softBorder}`}
              >
                <div className="mb-5 flex items-center justify-center rounded-xl border border-[#DDD8CD] bg-[#FFFDF8] p-4">
                  <ActivityIllustration
                    id={activity.illustration}
                    alt={activity.illustrationAlt}
                    className="h-24 w-32"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[0.82rem] font-medium text-[#4D5B62]">
                  <span className={`font-semibold tabular-nums ${theme.strongText}`}>
                    Atividade {index + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activity.questionCount} questões</span>
                  {isDone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#7A5812]">
                        <IconStar className="h-4 w-4 shrink-0" />
                        <span>Concluída</span>
                      </span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 text-[1.25rem] font-bold leading-snug text-[#263238]">
                  {activity.title}
                </h2>

                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-[#4D5B62]">
                  {activity.shortDescription}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectActivity(activity.id)}
                  aria-label={`Começar atividade ${activity.title}`}
                  className={`mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[0.98rem] font-semibold text-[#FFFDF8] transition-colors ${theme.buttonBg} ${theme.buttonHover}`}
                >
                  <span>{isDone ? 'Praticar novamente' : 'Começar'}</span>
                  <IconArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet orientation line */}
      <section
        aria-label="Como funciona"
        className="mt-8 rounded-2xl border border-[#DFBE74] bg-[#FBF4E1]/70 px-5 py-4"
      >
        <p className="text-[0.92rem] leading-relaxed text-[#263238]">
          <strong className="font-semibold text-[#7A5812]">Como praticar:</strong> todas as
          atividades funcionam com ou sem áudio. Você pode pedir dicas sempre que quiser, tentar
          quantas vezes precisar e navegar usando as teclas{' '}
          <strong className="text-[#263238]">Tab</strong> e{' '}
          <strong className="text-[#263238]">Enter</strong>.
        </p>
      </section>
    </main>
  );
};
