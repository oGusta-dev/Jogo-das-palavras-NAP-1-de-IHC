import React from 'react';
import { ActivityId, IllustrationId } from '../data/activities';

interface IllustrationProps {
  id: IllustrationId;
  alt: string;
  className?: string;
}

const STROKE = '#263238';
const BLUE = '#255B8A';
const BLUE_SOFT = '#D8E7F5';
const GREEN = '#235D52';
const GREEN_SOFT = '#D6EAE3';
const CORAL = '#C7644E';
const CORAL_SOFT = '#F6DDD5';
const OCHRE = '#D5A746';
const OCHRE_SOFT = '#F8E9C1';
const PAPER_TINT = '#EFE9DB';
const CARD_WHITE = '#FFFDF8';

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="5" width="28" height="30" rx="5" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
    <path d="M12 5V35" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
    <path d="M17 13H28" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M17 20H27" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M17 27H25" stroke={CORAL} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="9" cy="13" r="1.2" fill={OCHRE} />
    <circle cx="9" cy="20" r="1.2" fill={OCHRE} />
    <circle cx="9" cy="27" r="1.2" fill={OCHRE} />
  </svg>
);

export const ActivityMiniIcon: React.FC<{ activityId: ActivityId; className?: string }> = ({
  activityId,
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {activityId === 'som-e-letra' && (
      <g strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="11" height="16" rx="2.5" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="1.8" />
        <path d="M6.2 15L8.5 8.8L10.8 15M7 13.2H10" stroke={BLUE} strokeWidth="1.8" />
        <path d="M17 9.5C18.5 10.7 18.5 13.3 17 14.5" stroke={BLUE} strokeWidth="1.8" />
        <path d="M19.5 7C22 9.5 22 14.5 19.5 17" stroke={OCHRE} strokeWidth="1.8" />
      </g>
    )}
    {activityId === 'monte-a-palavra' && (
      <g strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="6.5" width="8.5" height="11" rx="2" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.8" />
        <rect x="13" y="6.5" width="8.5" height="11" rx="2" fill={OCHRE_SOFT} stroke={GREEN} strokeWidth="1.8" />
        <path d="M11 12H13" stroke={GREEN} strokeWidth="2" />
      </g>
    )}
    {activityId === 'leitura-cotidiano' && (
      <g strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2.5" fill={CORAL_SOFT} stroke={CORAL} strokeWidth="1.8" />
        <path d="M7 9.5H17" stroke={CORAL} strokeWidth="1.8" />
        <path d="M7 13.5H15" stroke={STROKE} strokeWidth="1.8" />
        <path d="M7 16.5H12" stroke={OCHRE} strokeWidth="1.8" />
      </g>
    )}
  </svg>
);

export const RewardSealIllustration: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Selo dourado de recompensa pela conclusão da atividade"
    className={className}
  >
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Ribbon tails */}
      <path d="M35 60L28 84L40 77L46 85L48 64" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
      <path d="M61 60L68 84L56 77L50 85L48 64" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
      {/* Medal circle */}
      <circle cx="48" cy="40" r="25" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2.2" />
      <circle cx="48" cy="40" r="19" fill={CARD_WHITE} stroke={OCHRE} strokeWidth="2.2" />
      {/* Ochre star */}
      <path
        d="M48 26L51.8 34.2L60.8 35.3L54.1 41.5L55.9 50.4L48 46L40.1 50.4L41.9 41.5L35.2 35.3L44.2 34.2L48 26Z"
        fill={OCHRE}
        stroke={STROKE}
        strokeWidth="1.8"
      />
    </g>
  </svg>
);

export const ActivityIllustration: React.FC<IllustrationProps> = ({
  id,
  alt,
  className = 'w-28 h-28',
}) => {
  const titleId = `illus-title-${id}`;

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={titleId}
      className={className}
    >
      <title id={titleId}>{alt}</title>

      {id === 'card-sound' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Letter tile in Blue theme */}
          <rect x="18" y="16" width="48" height="64" rx="9" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2.2" />
          <rect x="23" y="21" width="38" height="10" rx="4" fill={BLUE_SOFT} />
          <path d="M33 63L42 36L51 63" stroke={BLUE} strokeWidth="2.6" />
          <path d="M36.5 55H47.5" stroke={BLUE} strokeWidth="2.6" />
          {/* Sound waves */}
          <path d="M77 39C82 43 82 53 77 57" stroke={BLUE} strokeWidth="2.2" />
          <path d="M86 31C95 39 95 57 86 65" stroke={BLUE} strokeWidth="2.2" />
          <path d="M95 23C107 35 107 61 95 73" stroke={OCHRE} strokeWidth="2.2" />
        </g>
      )}

      {id === 'card-syllables' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Left tile CA in Green + Ochre */}
          <rect x="10" y="24" width="46" height="48" rx="9" fill={GREEN_SOFT} stroke={STROKE} strokeWidth="2.2" />
          <path d="M29 42C26.5 39.5 21 41 21 48C21 55 26.5 56.5 29 54" stroke={GREEN} strokeWidth="2.4" />
          <path d="M35 55L40.5 41L46 55M37 51H44" stroke={GREEN} strokeWidth="2.4" />
          {/* Connector */}
          <path d="M58 48H64" stroke={GREEN} strokeWidth="2.6" />
          {/* Right tile SA */}
          <rect x="66" y="24" width="46" height="48" rx="9" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2.2" />
          <path d="M84 43C82.5 41 77 41 77 44.5C77 48 85 48 85 52C85 55.5 78.5 56 76.5 53.5" stroke={STROKE} strokeWidth="2.2" />
          <path d="M91 55L96.5 41L102 55M93 51H100" stroke={STROKE} strokeWidth="2.2" />
        </g>
      )}

      {id === 'card-reading' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Everyday notice card in Coral theme */}
          <rect x="16" y="16" width="88" height="64" rx="9" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2.2" />
          <rect x="17" y="17" width="86" height="16" rx="8" fill={CORAL_SOFT} />
          <path d="M16 33H104" stroke={STROKE} strokeWidth="2" />
          <path d="M28 25H68" stroke={CORAL} strokeWidth="2.4" />
          <circle cx="91" cy="25" r="3" fill={CORAL} />
          <path d="M28 46H90" stroke={STROKE} strokeWidth="2.2" />
          <path d="M28 57H80" stroke={STROKE} strokeWidth="2.2" />
          <path d="M28 68H60" stroke={OCHRE} strokeWidth="2.4" />
        </g>
      )}

      {id === 'house' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="76" width="88" height="4" rx="2" fill={PAPER_TINT} />
          <path d="M30 44V76H90V44" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M22 47L60 18L98 47Z" fill={CORAL_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M77 25V34" stroke={STROKE} strokeWidth="2" />
          <rect x="52" y="53" width="16" height="23" rx="2" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
          <circle cx="64" cy="65" r="1.4" fill={STROKE} />
          <rect x="36" y="52" width="11" height="11" rx="1.5" fill={BLUE_SOFT} stroke={STROKE} strokeWidth="2" />
          <rect x="73" y="52" width="11" height="11" rx="1.5" fill={BLUE_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M20 76H100" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {id === 'ball' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="60" cy="80" rx="28" ry="4" fill={PAPER_TINT} />
          <circle cx="60" cy="48" r="28" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M60 36L69 43L66 54H54L51 43L60 36Z" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <path d="M60 20V36" stroke={STROKE} strokeWidth="2" />
          <path d="M84 36L69 43" stroke={STROKE} strokeWidth="2" />
          <path d="M36 36L51 43" stroke={STROKE} strokeWidth="2" />
          <path d="M75 71L66 54" stroke={STROKE} strokeWidth="2" />
          <path d="M45 71L54 54" stroke={STROKE} strokeWidth="2" />
          <circle cx="60" cy="46" r="3" fill={OCHRE} />
        </g>
      )}

      {id === 'pot' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M46 24C46 20 50 18 50 14" stroke={OCHRE} strokeWidth="2" />
          <path d="M60 22C60 18 64 16 64 12" stroke={OCHRE} strokeWidth="2" />
          <path d="M74 24C74 20 78 18 78 14" stroke={OCHRE} strokeWidth="2" />
          <path d="M32 39C34 32 45 29 60 29C75 29 86 32 88 39H32Z" fill={BLUE_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M55 29V26C55 24.5 56.5 24 60 24C63.5 24 65 24.5 65 26V29" stroke={STROKE} strokeWidth="2" />
          <path d="M34 39H86V68C86 73 82 76 77 76H43C38 76 34 73 34 68V39Z" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M34 46H25C23 46 22 48 22 50C22 52 23 54 25 54H34" stroke={CORAL} strokeWidth="2.2" />
          <path d="M86 46H95C97 46 98 48 98 50C98 52 97 54 95 54H86" stroke={CORAL} strokeWidth="2.2" />
          <path d="M44 50H76" stroke={BLUE_SOFT} strokeWidth="2.2" />
        </g>
      )}

      {id === 'table' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="75" width="80" height="4" rx="2" fill={PAPER_TINT} />
          <rect x="18" y="34" width="84" height="10" rx="3" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
          <rect x="27" y="44" width="66" height="7" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M27 51V75" stroke={STROKE} strokeWidth="2.4" />
          <path d="M93 51V75" stroke={STROKE} strokeWidth="2.4" />
          <path d="M38 51V69" stroke={STROKE} strokeWidth="2" />
          <path d="M82 51V69" stroke={STROKE} strokeWidth="2" />
          <rect x="66" y="23" width="12" height="11" rx="2" fill={BLUE_SOFT} stroke={BLUE} strokeWidth="2" />
          <path d="M78 26H81C82.5 26 82.5 31 81 31H78" stroke={BLUE} strokeWidth="1.8" />
        </g>
      )}

      {id === 'coffee' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 28C48 23 52 22 52 17" stroke={OCHRE} strokeWidth="2" />
          <path d="M60 26C60 21 64 20 64 15" stroke={CORAL} strokeWidth="2" />
          <path d="M34 36H78V58C78 67 70 73 56 73C42 73 34 67 34 58V36Z" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M38 42H74" stroke={CORAL_SOFT} strokeWidth="3" />
          <path d="M78 42H85C90 42 92 45 92 49C92 54 89 57 84 57H78" stroke={STROKE} strokeWidth="2" />
          <path d="M24 75H88" stroke={GREEN} strokeWidth="2.4" />
          <path d="M32 79H80" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {id === 'window' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="28" y="18" width="64" height="58" rx="4" fill={BLUE_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M60 18V76" stroke={STROKE} strokeWidth="2" />
          <path d="M28 47H92" stroke={STROKE} strokeWidth="2" />
          <circle cx="76" cy="32" r="6" fill={OCHRE_SOFT} stroke={OCHRE} strokeWidth="2" />
          <path d="M34 64C42 59 50 61 56 64" stroke={GREEN} strokeWidth="2.2" />
          <rect x="22" y="76" width="76" height="6" rx="2" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {id === 'shoe' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="73" width="80" height="4" rx="2" fill={PAPER_TINT} />
          <path
            d="M28 65V42L44 36L56 48C64 50 76 51 86 54C91 56 94 60 94 65V69H28V65Z"
            fill={GREEN_SOFT}
            stroke={STROKE}
            strokeWidth="2"
          />
          <rect x="26" y="67" width="70" height="6" rx="3" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <path d="M51 44L56 41" stroke={STROKE} strokeWidth="2" />
          <path d="M56 48L61 45" stroke={STROKE} strokeWidth="2" />
          <path d="M62 51L66 48" stroke={STROKE} strokeWidth="2" />
          <path d="M28 54H39V67" stroke={GREEN} strokeWidth="2.2" />
        </g>
      )}

      {id === 'health-sign' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="18" width="80" height="54" rx="8" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <rect x="30" y="28" width="24" height="24" rx="5" fill={CORAL_SOFT} stroke={CORAL} strokeWidth="2" />
          <path d="M42 33V47M35 40H49" stroke={CORAL} strokeWidth="2.4" />
          <path d="M62 34H90" stroke={STROKE} strokeWidth="2" />
          <path d="M62 43H84" stroke={STROKE} strokeWidth="2" />
          <path d="M32 61H88" stroke={OCHRE} strokeWidth="2" />
          <path d="M60 72V84" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {id === 'grocery-list' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="30" y="14" width="60" height="68" rx="6" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <rect x="47" y="10" width="26" height="8" rx="3" fill={CORAL_SOFT} stroke={CORAL} strokeWidth="2" />
          <path d="M40 33L43 36L48 30" stroke={GREEN} strokeWidth="2" />
          <path d="M54 33H80" stroke={STROKE} strokeWidth="2" />
          <path d="M40 47L43 50L48 44" stroke={GREEN} strokeWidth="2" />
          <path d="M54 47H76" stroke={STROKE} strokeWidth="2" />
          <circle cx="44" cy="61" r="3" fill={OCHRE_SOFT} stroke={OCHRE} strokeWidth="2" />
          <path d="M54 61H78" stroke={STROKE} strokeWidth="2" />
        </g>
      )}

      {id === 'door-note' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 20H76V72H24V20Z" fill={OCHRE_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M45 16H55" stroke={CORAL} strokeWidth="3" />
          <path d="M34 34H66" stroke={STROKE} strokeWidth="2" />
          <path d="M34 44H62" stroke={STROKE} strokeWidth="2" />
          <path d="M34 54H54" stroke={STROKE} strokeWidth="2" />
          <circle cx="88" cy="40" r="8" fill={CORAL_SOFT} stroke={CORAL} strokeWidth="2" />
          <circle cx="88" cy="40" r="2.5" fill={CORAL} />
          <path d="M88 48V72" stroke={CORAL} strokeWidth="2" />
          <path d="M88 61H95" stroke={CORAL} strokeWidth="2" />
          <path d="M88 68H93" stroke={CORAL} strokeWidth="2" />
        </g>
      )}

      {id === 'bus-sign' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 76V84" stroke={STROKE} strokeWidth="2.4" />
          <rect x="22" y="18" width="76" height="58" rx="8" fill={CARD_WHITE} stroke={STROKE} strokeWidth="2" />
          <rect x="34" y="28" width="52" height="28" rx="5" fill={CORAL_SOFT} stroke={STROKE} strokeWidth="2" />
          <path d="M34 42H86" stroke={STROKE} strokeWidth="2" />
          <path d="M60 28V42" stroke={STROKE} strokeWidth="2" />
          <circle cx="44" cy="49" r="2.2" fill={OCHRE} />
          <circle cx="76" cy="49" r="2.2" fill={OCHRE} />
          <circle cx="44" cy="58" r="3" fill={STROKE} />
          <circle cx="76" cy="58" r="3" fill={STROKE} />
          <path d="M38 67H82" stroke={CORAL} strokeWidth="2.2" />
        </g>
      )}
    </svg>
  );
};

/* Uniform-stroke UI icons matching the notebook illustration style */
const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const IconArrowLeft: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M19 12H5" />
    <path d="M12 19L5 12L12 5" />
  </svg>
);

export const IconArrowRight: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M5 12H19" />
    <path d="M12 5L19 12L12 19" />
  </svg>
);

export const IconVolumeOn: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M11 5L6 9H2V15H6L11 19V5Z" />
    <path d="M15.5 8.5C17 10 17 14 15.5 15.5" />
    <path d="M18.5 5.5C21.5 8.5 21.5 15.5 18.5 18.5" />
  </svg>
);

export const IconVolumeOff: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M11 5L6 9H2V15H6L11 19V5Z" />
    <path d="M22 9L16 15" />
    <path d="M16 9L22 15" />
  </svg>
);

export const IconHint: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M9 18H15" />
    <path d="M10 22H14" />
    <path d="M12 2C8.7 2 6 4.7 6 8C6 10.2 7.2 12.1 9 13.2V15H15V13.2C16.8 12.1 18 10.2 18 8C18 4.7 15.3 2 12 2Z" />
  </svg>
);

export const IconStar: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 24 24"
    fill="#F8E9C1"
    stroke="#D5A746"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 3L14.8 8.7L21 9.6L16.5 14L17.6 20.2L12 17.2L6.4 20.2L7.5 14L3 9.6L9.2 8.7L12 3Z" />
  </svg>
);

export const IconCheckCircle: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M8.5 12.5L11 15L16 9.5" />
  </svg>
);

export const IconInfoCircle: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 8V12.5" />
    <circle cx="12" cy="16" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export const IconRotate: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M3 12A9 9 0 1 0 6 5.3L3 8" />
    <path d="M3 3V8H8" />
  </svg>
);

export const IconClear: React.FC<{ className?: string }> = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M20 5H9L2 12L9 19H20A2 2 0 0 0 22 17V7A2 2 0 0 0 20 5Z" />
    <path d="M12 9L17 14" />
    <path d="M17 9L12 14" />
  </svg>
);
