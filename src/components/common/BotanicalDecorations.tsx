import React from 'react';

export interface BotanicalProps {
  className?: string;
  size?: number;
  rotation?: number;
  opacity?: number;
}

/**
 * 1. Fresh Basil Leaf SVG
 * Delicate organic curved shape with veins and soft highlight
 */
export const BasilLeaf: React.FC<BotanicalProps> = ({
  className = '',
  size = 48,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-md ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="basilGrad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B3E77C" />
        <stop offset="45%" stopColor="#8BD448" />
        <stop offset="100%" stopColor="#2E5A1C" />
      </linearGradient>
      <linearGradient id="basilHighlight" x1="20" y1="20" x2="60" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Leaf Body */}
    <path
      d="M18 82 C16 52, 38 22, 82 18 C78 62, 48 84, 18 82 Z"
      fill="url(#basilGrad)"
      stroke="#204014"
      strokeWidth="1.5"
    />
    {/* Subtle highlight sheen */}
    <path
      d="M26 72 C28 48, 44 28, 76 24 C68 46, 48 64, 26 72 Z"
      fill="url(#basilHighlight)"
    />
    {/* Central Stem & Veins */}
    <path
      d="M18 82 C36 64, 56 44, 82 18"
      stroke="#D4F5A6"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.8"
    />
    <path d="M38 62 C34 52, 30 46, 26 44" stroke="#D4F5A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <path d="M52 48 C50 38, 44 32, 40 30" stroke="#D4F5A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <path d="M66 34 C66 26, 62 22, 58 20" stroke="#D4F5A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <path d="M48 52 C58 54, 66 56, 70 60" stroke="#D4F5A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <path d="M62 38 C70 40, 76 42, 80 46" stroke="#D4F5A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
  </svg>
);

/**
 * 2. Rosemary Branch SVG
 * Aromatic needle leaves stemming from a slender organic twig
 */
export const RosemaryBranch: React.FC<BotanicalProps> = ({
  className = '',
  size = 64,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-md ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="stemGrad" x1="15" y1="105" x2="105" y2="15" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4A3B22" />
        <stop offset="60%" stopColor="#3B4F25" />
        <stop offset="100%" stopColor="#557530" />
      </linearGradient>
    </defs>
    {/* Main Woody Stem */}
    <path
      d="M15 105 C38 88, 68 56, 105 15"
      stroke="url(#stemGrad)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Needles Left & Right */}
    {/* Pair 1 */}
    <path d="M30 92 C24 82, 16 80, 10 82" stroke="#6C9A36" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M30 92 C38 84, 46 84, 52 88" stroke="#7EAE41" strokeWidth="2.6" strokeLinecap="round" />
    {/* Pair 2 */}
    <path d="M46 76 C38 64, 28 62, 20 66" stroke="#7EAE41" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M46 76 C56 68, 66 68, 72 74" stroke="#8BD448" strokeWidth="2.6" strokeLinecap="round" />
    {/* Pair 3 */}
    <path d="M62 60 C54 48, 44 44, 34 48" stroke="#8BD448" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M62 60 C72 50, 82 50, 90 56" stroke="#A0D65B" strokeWidth="2.6" strokeLinecap="round" />
    {/* Pair 4 */}
    <path d="M78 44 C72 32, 60 28, 50 32" stroke="#A0D65B" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M78 44 C88 34, 98 34, 104 40" stroke="#B3E77C" strokeWidth="2.5" strokeLinecap="round" />
    {/* Terminal Tip */}
    <path d="M96 24 C98 16, 104 12, 110 12" stroke="#B3E77C" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M96 24 C90 18, 86 12, 86 8" stroke="#8BD448" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/**
 * 3. Ripe Cherry Tomato SVG
 * Plump rich red body with natural gloss highlight and star-shaped green calyx
 */
export const CherryTomato: React.FC<BotanicalProps> = ({
  className = '',
  size = 46,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-lg ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="tomatoBody" cx="38%" cy="36%" r="62%">
        <stop offset="0%" stopColor="#FF6B55" />
        <stop offset="40%" stopColor="#E53935" />
        <stop offset="85%" stopColor="#B71C1C" />
        <stop offset="100%" stopColor="#7F0000" />
      </radialGradient>
      <ellipse id="tomatoSpecular" cx="36" cy="34" rx="14" ry="9" transform="rotate(-30 36 34)" />
    </defs>
    {/* Tomato Body */}
    <circle cx="50" cy="54" r="38" fill="url(#tomatoBody)" stroke="#5B0808" strokeWidth="1.2" />
    {/* Specular curved reflection */}
    <path
      d="M28 42 C32 28, 48 24, 60 28"
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.5"
    />
    <circle cx="34" cy="36" r="3" fill="#FFFFFF" opacity="0.75" />
    {/* Green Calyx Star */}
    <path
      d="M50 20 L53 10 L51 18 L64 12 L54 22 L66 26 L52 26 L56 34 L48 27 L44 34 L46 25 L34 26 L46 21 L36 14 L48 18 Z"
      fill="#689F38"
      stroke="#33691E"
      strokeWidth="1"
    />
    {/* Little stem */}
    <path
      d="M50 16 C51 8, 56 4, 60 2"
      stroke="#558B2F"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 4. Slender Red Chili Pepper SVG
 * Elegant curved organic red chili with fresh green cap
 */
export const ChiliPepper: React.FC<BotanicalProps> = ({
  className = '',
  size = 50,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-md ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="chiliGrad" x1="75" y1="20" x2="15" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EF5350" />
        <stop offset="45%" stopColor="#D32F2F" />
        <stop offset="85%" stopColor="#C62828" />
        <stop offset="100%" stopColor="#8E0000" />
      </linearGradient>
    </defs>
    {/* Pepper curved body */}
    <path
      d="M74 24 C68 40, 52 64, 18 84 C26 74, 48 48, 62 18 C68 20, 72 22, 74 24 Z"
      fill="url(#chiliGrad)"
      stroke="#5C0000"
      strokeWidth="1.2"
    />
    {/* Highlight sheen */}
    <path
      d="M66 28 C56 46, 42 64, 26 74"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.35"
    />
    {/* Green Stem and Cap */}
    <path
      d="M60 17 C64 19, 70 21, 76 25 C75 22, 72 18, 66 16 Z"
      fill="#689F38"
      stroke="#33691E"
      strokeWidth="1"
    />
    <path
      d="M72 20 C78 14, 86 12, 92 14"
      stroke="#558B2F"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 5. Button / Cremini Mushroom Slice SVG
 * Clean organic mushroom silhouette with textured gills and cap contour
 */
export const MushroomSlice: React.FC<BotanicalProps> = ({
  className = '',
  size = 44,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-md ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mushroomCap" x1="10" y1="20" x2="90" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E2D4C0" />
        <stop offset="50%" stopColor="#C4B097" />
        <stop offset="100%" stopColor="#9C8267" />
      </linearGradient>
      <linearGradient id="mushroomStem" x1="40" y1="55" x2="60" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FAF7F2" />
        <stop offset="100%" stopColor="#E0D2C0" />
      </linearGradient>
    </defs>
    {/* Cap */}
    <path
      d="M12 55 C12 28, 30 14, 50 14 C70 14, 88 28, 88 55 C74 53, 26 53, 12 55 Z"
      fill="url(#mushroomCap)"
      stroke="#7A634A"
      strokeWidth="1.5"
    />
    {/* Gills Under Cap */}
    <path
      d="M16 55 C30 57, 70 57, 84 55 C78 62, 22 62, 16 55 Z"
      fill="#7E6852"
      opacity="0.9"
    />
    {/* Stem */}
    <path
      d="M40 56 C40 68, 38 82, 43 88 C46 90, 54 90, 57 88 C62 82, 60 68, 60 56 Z"
      fill="url(#mushroomStem)"
      stroke="#8D755D"
      strokeWidth="1.5"
    />
    {/* Cap highlight */}
    <path
      d="M26 34 C34 24, 50 20, 68 24"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

/**
 * 6. Garlic Clove SVG
 * Creamy warm-white clove with delicate skin streaks
 */
export const GarlicClove: React.FC<BotanicalProps> = ({
  className = '',
  size = 40,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-md ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="garlicGrad" x1="20" y1="20" x2="80" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="60%" stopColor="#F5EFE1" />
        <stop offset="100%" stopColor="#D8CAAE" />
      </linearGradient>
    </defs>
    {/* Clove Silhouette */}
    <path
      d="M50 12 C52 14, 76 34, 78 58 C80 78, 66 90, 48 90 C32 90, 22 76, 24 56 C26 38, 48 14, 50 12 Z"
      fill="url(#garlicGrad)"
      stroke="#B8A584"
      strokeWidth="1.5"
    />
    {/* Tip stalk */}
    <path
      d="M50 12 C51 6, 54 4, 56 3"
      stroke="#997E52"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Surface ridges */}
    <path
      d="M48 20 C54 36, 56 60, 52 86"
      stroke="#EAE0CE"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M38 32 C34 46, 34 66, 40 82"
      stroke="#EAE0CE"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 7. Fresh Tender Herb Sprig SVG
 * Three delicate mini leaves branching out
 */
export const HerbSprig: React.FC<BotanicalProps> = ({
  className = '',
  size = 54,
  rotation = 0,
  opacity = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{
      transform: `rotate(${rotation}deg)`,
      opacity,
    }}
    className={`select-none pointer-events-none drop-shadow-sm ${className}`}
    aria-hidden="true"
  >
    <path d="M50 88 C50 60, 50 36, 50 18" stroke="#4A7C20" strokeWidth="2.5" strokeLinecap="round" />
    {/* Top leaf */}
    <path d="M50 18 C42 8, 58 8, 50 18 Z" fill="#8BD448" stroke="#3E6A1B" strokeWidth="1" />
    {/* Left leaf */}
    <path d="M50 42 C30 36, 26 50, 50 48 Z" fill="#A0D65B" stroke="#3E6A1B" strokeWidth="1" />
    {/* Right leaf */}
    <path d="M50 56 C70 50, 74 64, 50 62 Z" fill="#8BD448" stroke="#3E6A1B" strokeWidth="1" />
  </svg>
);

/**
 * 8. Ambient Floating Botanical Cluster
 * Composed cluster combining basil, rosemary, and tomato
 * Ideal for corner flourishes, card headers, and hero margins
 */
export const BotanicalCluster: React.FC<{
  className?: string;
  variant?: 'left' | 'right' | 'compact';
}> = ({ className = '', variant = 'left' }) => {
  if (variant === 'right') {
    return (
      <div className={`relative pointer-events-none select-none ${className}`}>
        <div className="animate-float-slow">
          <BasilLeaf size={56} rotation={42} opacity={0.88} />
        </div>
        <div className="absolute -top-4 -right-4 animate-float-medium" style={{ animationDelay: '1.2s' }}>
          <CherryTomato size={36} rotation={-15} opacity={0.92} />
        </div>
        <div className="absolute -bottom-6 right-2 animate-float-sway" style={{ animationDelay: '2.5s' }}>
          <RosemaryBranch size={52} rotation={-25} opacity={0.75} />
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`relative pointer-events-none select-none flex items-center gap-1 ${className}`}>
        <div className="animate-float-slow">
          <BasilLeaf size={38} rotation={-20} opacity={0.85} />
        </div>
        <div className="animate-float-medium" style={{ animationDelay: '0.8s' }}>
          <CherryTomato size={28} rotation={12} opacity={0.9} />
        </div>
      </div>
    );
  }

  // Left variant default
  return (
    <div className={`relative pointer-events-none select-none ${className}`}>
      <div className="animate-float-slow">
        <BasilLeaf size={62} rotation={-35} opacity={0.88} />
      </div>
      <div className="absolute -top-3 -left-3 animate-float-sway" style={{ animationDelay: '1.5s' }}>
        <CherryTomato size={40} rotation={25} opacity={0.92} />
      </div>
      <div className="absolute -bottom-5 left-3 animate-float-medium" style={{ animationDelay: '0.7s' }}>
        <MushroomSlice size={38} rotation={15} opacity={0.8} />
      </div>
    </div>
  );
};

/**
 * 9. Floating Ingredient Particles
 * Ambient floating speckles of herb seasonings and pepper flecks
 */
export const FloatingIngredientParticles: React.FC<{
  className?: string;
  count?: number;
}> = ({ className = '', count = 6 }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => {
        const positions = [
          { top: '15%', left: '8%', size: 6, color: '#8BD448', delay: '0.2s', dur: '6s' },
          { top: '28%', right: '12%', size: 8, color: '#E53935', delay: '1.1s', dur: '7.5s' },
          { top: '55%', left: '14%', size: 5, color: '#B3E77C', delay: '2.4s', dur: '6.8s' },
          { top: '72%', right: '18%', size: 7, color: '#F3F5EF', delay: '1.7s', dur: '8.2s' },
          { top: '85%', left: '22%', size: 6, color: '#8BD448', delay: '0.9s', dur: '7.1s' },
          { top: '40%', right: '6%', size: 5, color: '#E53935', delay: '3.0s', dur: '6.4s' },
        ];
        const p = positions[i % positions.length];
        return (
          <span
            key={i}
            className="absolute rounded-full opacity-40 shadow-xs animate-float-sway"
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        );
      })}
    </div>
  );
};

