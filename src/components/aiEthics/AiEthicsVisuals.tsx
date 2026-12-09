import React, { useState } from 'react';
import { AiEthicsVisualKey } from '../../data/aiEthics/types';
import heroLabImg from '../../assets/images/ai_lab_hero_1796759500042.jpg';
import discoverDetectiveImg from '../../assets/images/ai_discover_detective_1796759500129.jpg';
import ethicalDilemmasImg from '../../assets/images/ai_ethical_dilemmas_1796759501328.jpg';
import privacyShieldImg from '../../assets/images/ai_privacy_shield_1796759500657.jpg';
import creativityWellbeingImg from '../../assets/images/ai_creativity_wellbeing_1796759501522.jpg';
import ambassadorBadgeImg from '../../assets/images/ai_ambassador_badge_1796759502618.jpg';

export type AiEthicsBannerVariant =
  | 'hero-lab'
  | 'discover-detective'
  | 'ethical-dilemmas'
  | 'privacy-shield'
  | 'creativity-wellbeing'
  | 'ambassador-badge';

const BANNER_IMAGE_MAP: Record<AiEthicsBannerVariant, { src: string; defaultFallback: AiEthicsVisualKey }> = {
  'hero-lab': { src: heroLabImg, defaultFallback: 'hero-lab' },
  'discover-detective': { src: discoverDetectiveImg, defaultFallback: 'discover-confident' },
  'ethical-dilemmas': { src: ethicalDilemmasImg, defaultFallback: 'dilemma-judge' },
  'privacy-shield': { src: privacyShieldImg, defaultFallback: 'privacy-vault' },
  'creativity-wellbeing': { src: creativityWellbeingImg, defaultFallback: 'creativity-remix' },
  'ambassador-badge': { src: ambassadorBadgeImg, defaultFallback: 'ambassador-badge' },
};

interface AiEthicsBannerImageProps {
  variant: AiEthicsBannerVariant;
  alt: string;
  fallbackVisual?: AiEthicsVisualKey;
  className?: string;
}

export const AiEthicsBannerImage: React.FC<AiEthicsBannerImageProps> = ({
  variant,
  alt,
  fallbackVisual,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const config = BANNER_IMAGE_MAP[variant];

  if (hasError) {
    return (
      <AiEthicsVisual
        visual={fallbackVisual ?? config.defaultFallback}
        title={alt}
        className={className}
      />
    );
  }

  return (
    <img
      src={config.src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover block ${className}`}
    />
  );
};

interface AiEthicsVisualProps {
  visual: AiEthicsVisualKey;
  title?: string;
  className?: string;
}

export const AiEthicsVisual: React.FC<AiEthicsVisualProps> = ({
  visual,
  title = '',
  className = '',
}) => {
  const renderScene = () => {
    switch (visual) {
      case 'hero-lab':
        return (
          <svg viewBox="0 0 420 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="420" height="280" fill="#1E1B4B" />
            <circle cx="70" cy="60" r="46" fill="#0284C7" opacity="0.35" />
            <circle cx="350" cy="220" r="64" fill="#14B8A6" opacity="0.3" />
            {/* Central Ethics Compass */}
            <circle cx="210" cy="140" r="82" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="6" />
            <path d="M210 76 L232 140 L210 204 L188 140 Z" fill="#0284C7" />
            <path d="M146 140 L210 118 L274 140 L210 162 Z" fill="#14B8A6" />
            <circle cx="210" cy="140" r="18" fill="#FDE047" stroke="#0F172A" strokeWidth="4" />
            {/* Orbiting kids' creative nodes */}
            <circle cx="96" cy="116" r="22" fill="#FB7185" stroke="#FFFFFF" strokeWidth="4" />
            <circle cx="324" cy="116" r="22" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
            <circle cx="110" cy="212" r="20" fill="#34D399" stroke="#FFFFFF" strokeWidth="4" />
            <circle cx="310" cy="212" r="20" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        );
      case 'discover-confident':
      case 'detective-science':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#EFF6FF" />
            <rect x="34" y="42" width="160" height="100" rx="18" fill="#4338CA" />
            <rect x="54" y="68" width="110" height="12" rx="6" fill="#C7D2FE" />
            <rect x="54" y="92" width="84" height="12" rx="6" fill="#E0E7FF" />
            <circle cx="258" cy="112" r="50" fill="#FFFFFF" stroke="#0284C7" strokeWidth="6" />
            <line x1="294" y1="148" x2="326" y2="180" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" />
            <text x="258" y="124" textAnchor="middle" fill="#D97706" fontSize="38" fontWeight="800" fontFamily="sans-serif">?</text>
          </svg>
        );
      case 'discover-homework':
      case 'dilemma-copying':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#F0FDFA" />
            <rect x="54" y="42" width="150" height="136" rx="16" fill="#FFFFFF" stroke="#0D9488" strokeWidth="5" />
            <rect x="74" y="68" width="102" height="12" rx="6" fill="#0D9488" />
            <rect x="74" y="94" width="110" height="10" rx="5" fill="#CBD5E1" />
            <rect x="74" y="114" width="94" height="10" rx="5" fill="#CBD5E1" />
            <rect x="74" y="134" width="80" height="10" rx="5" fill="#CBD5E1" />
            {/* Big Pencil */}
            <g transform="translate(244 74) rotate(24)">
              <rect x="0" y="0" width="24" height="94" rx="5" fill="#F59E0B" />
              <polygon points="0,94 24,94 12,116" fill="#FDE68A" />
              <polygon points="8,109 16,109 12,116" fill="#0F172A" />
            </g>
          </svg>
        );
      case 'discover-creativity':
      case 'creativity-remix':
      case 'creativity-label':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#FFFBEB" />
            <circle cx="118" cy="110" r="64" fill="#FDE68A" stroke="#D97706" strokeWidth="5" />
            <circle cx="96" cy="96" r="10" fill="#E11D48" />
            <circle cx="128" cy="84" r="10" fill="#0284C7" />
            <circle cx="144" cy="116" r="10" fill="#10B981" />
            <circle cx="110" cy="134" r="10" fill="#7C3AED" />
            <rect x="206" y="56" width="114" height="108" rx="18" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="5" />
            <path d="M226 140 L254 96 L280 124 L300 102 L308 140 Z" fill="#6366F1" />
            <circle cx="288" cy="82" r="11" fill="#FBBF24" />
          </svg>
        );
      case 'discover-emotions':
      case 'wellbeing-friend':
      case 'wellbeing-empathy':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#FFF1F2" />
            <circle cx="115" cy="112" r="54" fill="#FB7185" opacity="0.25" />
            <path d="M115 90 C102 74 78 78 74 96 C70 116 94 136 115 154 C136 136 160 116 156 96 C152 78 128 74 115 90 Z" fill="#F43F5E" />
            <rect x="196" y="64" width="122" height="92" rx="20" fill="#E0E7FF" stroke="#4338CA" strokeWidth="5" />
            <rect x="220" y="96" width="74" height="10" rx="5" fill="#4F46E5" />
            <rect x="220" y="118" width="52" height="10" rx="5" fill="#818CF8" />
          </svg>
        );
      case 'discover-hallucination':
      case 'detective-citation':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#F5F3FF" />
            <rect x="64" y="44" width="108" height="132" rx="14" fill="#7C3AED" />
            <rect x="80" y="62" width="76" height="96" rx="8" fill="#EDE9FE" />
            <text x="118" y="122" textAnchor="middle" fill="#6D28D9" fontSize="34" fontWeight="800" fontFamily="sans-serif">?!</text>
            <circle cx="256" cy="110" r="46" fill="#FEF3C7" stroke="#D97706" strokeWidth="5" />
            <path d="M236 110 L250 124 L278 94" fill="none" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'discover-overuse':
      case 'wellbeing-feed':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#ECFEFF" />
            <rect x="122" y="28" width="116" height="164" rx="22" fill="#0F172A" />
            <rect x="134" y="44" width="92" height="122" rx="12" fill="#BAE6FD" />
            <circle cx="180" cy="104" r="24" fill="#F59E0B" />
            <rect x="174" y="92" width="12" height="24" rx="3" fill="#FFFFFF" />
            <circle cx="72" cy="110" r="28" fill="#34D399" />
            <circle cx="288" cy="110" r="28" fill="#38BDF8" />
          </svg>
        );
      case 'dilemma-judge':
      case 'dilemma-human-decision':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#EEF2FF" />
            {/* Balance Scale */}
            <rect x="172" y="54" width="16" height="122" rx="8" fill="#4338CA" />
            <rect x="120" y="168" width="120" height="16" rx="8" fill="#312E81" />
            <line x1="88" y1="78" x2="272" y2="78" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
            <circle cx="88" cy="126" r="28" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
            <circle cx="272" cy="126" r="28" fill="#6EE7B7" stroke="#059669" strokeWidth="4" />
          </svg>
        );
      case 'dilemma-funny-pic':
      case 'dilemma-consent':
      case 'detective-photo':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#FFF7ED" />
            <rect x="82" y="38" width="144" height="144" rx="20" fill="#FFFFFF" stroke="#EA580C" strokeWidth="5" />
            <circle cx="154" cy="100" r="30" fill="#FDBA74" />
            <path d="M116 164 C116 134 192 134 192 164" fill="#FB923C" />
            <circle cx="258" cy="96" r="36" fill="#0284C7" />
            <text x="258" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="800" fontFamily="sans-serif">?</text>
          </svg>
        );
      case 'dilemma-competition':
      case 'ambassador-badge':
      case 'golden-rules':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#FEFCE8" />
            <circle cx="180" cy="96" r="56" fill="#FACC15" stroke="#B45309" strokeWidth="6" />
            <polygon points="156,142 180,126 204,142 194,196 180,180 166,196" fill="#0284C7" />
            <polygon points="180,62 190,84 214,87 196,104 201,128 180,116 159,128 164,104 146,87 170,84" fill="#FFFFFF" />
          </svg>
        );
      case 'dilemma-access':
      case 'dilemma-bias':
      case 'bias-scientist':
      case 'bias-cats':
      case 'bias-prompts':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#F0F9FF" />
            <circle cx="96" cy="110" r="34" fill="#0284C7" />
            <circle cx="180" cy="110" r="34" fill="#F59E0B" />
            <circle cx="264" cy="110" r="34" fill="#10B981" />
            <path d="M96 62 L264 62" stroke="#6366F1" strokeWidth="6" strokeDasharray="8 8" strokeLinecap="round" />
            <circle cx="180" cy="168" r="20" fill="#EC4899" />
          </svg>
        );
      case 'dilemma-rumours':
      case 'detective-outrage':
      case 'dilemma-mistake':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#FFF1F2" />
            <polygon points="180,38 286,184 74,184" fill="#FDE047" stroke="#DC2626" strokeWidth="8" strokeLinejoin="round" />
            <rect x="172" y="88" width="16" height="48" rx="8" fill="#0F172A" />
            <circle cx="180" cy="156" r="9" fill="#0F172A" />
          </svg>
        );
      case 'detective-robots':
      case 'detective-headline':
      case 'detective-ad':
      case 'detective-outdated':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#EEF2FF" />
            <rect x="58" y="42" width="244" height="136" rx="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
            <rect x="82" y="66" width="128" height="18" rx="9" fill="#EF4444" />
            <rect x="82" y="98" width="192" height="12" rx="6" fill="#CBD5E1" />
            <rect x="82" y="120" width="160" height="12" rx="6" fill="#CBD5E1" />
            <rect x="82" y="142" width="110" height="12" rx="6" fill="#94A3B8" />
          </svg>
        );
      case 'privacy-vault':
      case 'privacy-prompt':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#ECFDF5" />
            <path d="M180 28 L256 58 V112 C256 160 222 188 180 202 C138 188 104 160 104 112 V58 Z" fill="#0D9488" />
            <rect x="148" y="106" width="64" height="50" rx="12" fill="#FDE68A" />
            <path d="M160 106 V88 C160 76 169 68 180 68 C191 68 200 76 200 88 V106" fill="none" stroke="#FDE68A" strokeWidth="9" strokeLinecap="round" />
            <circle cx="180" cy="128" r="6" fill="#0F172A" />
          </svg>
        );
      case 'watch-unesco':
        return (
          <svg viewBox="0 0 360 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="220" fill="#0F172A" />
            <rect x="52" y="34" width="256" height="152" rx="22" fill="#1E293B" stroke="#38BDF8" strokeWidth="5" />
            <circle cx="180" cy="110" r="36" fill="#F59E0B" />
            <polygon points="169,92 169,128 202,110" fill="#FFFFFF" />
          </svg>
        );
    }
  };

  return (
    <div
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={!title || undefined}
      className={`w-full h-full overflow-hidden ${className}`}
    >
      {renderScene()}
    </div>
  );
};

interface GoldenRuleIllustrationProps {
  ruleNumber: number;
  title: string;
}

export const GoldenRuleIllustration: React.FC<GoldenRuleIllustrationProps> = ({
  ruleNumber,
  title,
}) => {
  const renderArt = () => {
    switch (ruleNumber) {
      case 1:
        // AI can make mistakes — bubble + magnifying glass ?
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#E0F2FE" />
            <rect x="34" y="28" width="116" height="72" rx="16" fill="#4338CA" />
            <rect x="50" y="48" width="84" height="10" rx="5" fill="#C7D2FE" />
            <rect x="50" y="68" width="60" height="10" rx="5" fill="#E0E7FF" />
            <circle cx="198" cy="66" r="34" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
            <line x1="223" y1="91" x2="246" y2="114" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
            <text x="198" y="77" textAnchor="middle" fill="#D97706" fontSize="30" fontWeight="800" fontFamily="sans-serif">?</text>
          </svg>
        );
      case 2:
        // Verify from reliable sources — two open books & green checkmark
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#ECFDF5" />
            <rect x="36" y="28" width="76" height="84" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4" />
            <rect x="50" y="46" width="48" height="8" rx="4" fill="#0D9488" />
            <rect x="50" y="64" width="48" height="8" rx="4" fill="#99F6E4" />
            <rect x="50" y="82" width="36" height="8" rx="4" fill="#CBD5E1" />
            <circle cx="194" cy="70" r="36" fill="#10B981" />
            <path d="M177 70 L189 82 L213 56" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 3:
        // Protect private info — shield & padlock
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#FFF7ED" />
            <path d="M140 16 L196 36 V72 C196 102 172 120 140 128 C108 120 84 102 84 72 V36 Z" fill="#0D9488" />
            <rect x="118" y="64" width="44" height="36" rx="8" fill="#FDE047" />
            <path d="M126 64 V54 C126 45 132 40 140 40 C148 40 154 45 154 54 V64" fill="none" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
            <circle cx="140" cy="80" r="4.5" fill="#0F172A" />
          </svg>
        );
      case 4:
        // Respect classmates' photos & privacy — portrait frame + consent heart
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#F5F3FF" />
            <rect x="74" y="22" width="132" height="96" rx="16" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
            <circle cx="116" cy="58" r="18" fill="#C4B5FD" />
            <path d="M90 104 C90 84 142 84 142 104" fill="#8B5CF6" />
            <circle cx="182" cy="70" r="24" fill="#FDE047" stroke="#D97706" strokeWidth="3" />
            <line x1="168" y1="56" x2="196" y2="84" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );
      case 5:
        // Say no to bullying or deepfakes — caring heart & stop shield
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#FFF1F2" />
            <polygon points="104,26 138,26 162,50 162,84 138,108 104,108 80,84 80,50" fill="#E11D48" />
            <rect x="102" y="61" width="38" height="12" rx="6" fill="#FFFFFF" />
            <path d="M204 54 C196 44 180 46 178 58 C176 70 192 84 204 94 C216 84 232 70 230 58 C228 46 212 44 204 54 Z" fill="#0284C7" />
          </svg>
        );
      case 6:
        // Question unfair or one-sided answers — balance scales
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#EEF2FF" />
            <rect x="134" y="28" width="12" height="84" rx="6" fill="#4338CA" />
            <rect x="96" y="106" width="88" height="12" rx="6" fill="#312E81" />
            <line x1="72" y1="48" x2="208" y2="48" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
            <circle cx="72" cy="80" r="20" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
            <circle cx="208" cy="80" r="20" fill="#34D399" stroke="#059669" strokeWidth="4" />
          </svg>
        );
      case 7:
        // Include everyone fairly — diverse colourful team circle
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#F0FDFA" />
            <circle cx="76" cy="70" r="24" fill="#0284C7" />
            <circle cx="140" cy="46" r="24" fill="#F59E0B" />
            <circle cx="204" cy="70" r="24" fill="#10B981" />
            <circle cx="140" cy="96" r="24" fill="#EC4899" />
            <circle cx="140" cy="70" r="14" fill="#FFFFFF" stroke="#4338CA" strokeWidth="4" />
          </svg>
        );
      case 8:
        // Use AI as helper, not a shortcut — lightbulb + human sparkle
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#FFFBEB" />
            <circle cx="140" cy="58" r="32" fill="#FDE047" stroke="#D97706" strokeWidth="4" />
            <rect x="126" y="88" width="28" height="18" rx="6" fill="#475569" />
            <path d="M128 56 L140 42 L152 56 L140 70 Z" fill="#EA580C" />
            <circle cx="70" cy="70" r="16" fill="#38BDF8" />
            <circle cx="210" cy="70" r="16" fill="#34D399" />
          </svg>
        );
      case 9:
        // Be honest about AI help — open notebook & pencil with badge
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#EFF6FF" />
            <rect x="64" y="24" width="110" height="92" rx="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
            <rect x="82" y="46" width="66" height="10" rx="5" fill="#2563EB" />
            <rect x="82" y="66" width="74" height="8" rx="4" fill="#CBD5E1" />
            <rect x="82" y="84" width="54" height="8" rx="4" fill="#CBD5E1" />
            <circle cx="204" cy="72" r="28" fill="#10B981" />
            <path d="M192 72 L200 80 L218 62" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          </svg>
        );
      case 10:
        // Human friendships matter most — two joyful speech bubbles + heart
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#FDF2F8" />
            <rect x="44" y="34" width="84" height="58" rx="16" fill="#EC4899" />
            <rect x="152" y="48" width="84" height="58" rx="16" fill="#6366F1" />
            <path d="M140 52 C132 42 118 44 116 56 C114 68 128 80 140 90 C152 80 166 68 164 56 C162 44 148 42 140 52 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
          </svg>
        );
      case 11:
        // Balance screen time & calm feeds — sun/nature outside screen
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#ECFEFF" />
            <circle cx="88" cy="54" r="24" fill="#FBBF24" />
            <path d="M40 116 Q88 76 136 116 Z" fill="#10B981" />
            <rect x="160" y="28" width="76" height="84" rx="14" fill="#0F172A" />
            <rect x="170" y="38" width="56" height="58" rx="8" fill="#BAE6FD" />
            <rect x="193" y="56" width="10" height="22" rx="3" fill="#0284C7" />
          </svg>
        );
      case 12:
        // Ask trusted adult if unsure — big hand & small hand + speech
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#F0F9FF" />
            <circle cx="104" cy="52" r="22" fill="#0284C7" />
            <path d="M72 114 C72 84 136 84 136 114" fill="#0369A1" />
            <circle cx="176" cy="66" r="16" fill="#F59E0B" />
            <path d="M150 114 C150 92 202 92 202 114" fill="#D97706" />
            <circle cx="222" cy="38" r="16" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4" />
          </svg>
        );
      default:
        // Rule 13: Human values always lead AI — golden star compass
        return (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <rect width="280" height="140" fill="#FEFCE8" />
            <circle cx="140" cy="70" r="48" fill="#FACC15" stroke="#B45309" strokeWidth="5" />
            <polygon points="140,34 150,62 178,70 150,78 140,106 130,78 102,70 130,62" fill="#1E1B4B" />
            <circle cx="140" cy="70" r="11" fill="#FFFFFF" />
          </svg>
        );
    }
  };

  return (
    <div
      role="img"
      aria-label={title}
      className="w-full h-36 rounded-2xl overflow-hidden border-2 border-white/80 shadow-sm bg-white"
    >
      {renderArt()}
    </div>
  );
};
