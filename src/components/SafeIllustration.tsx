import React, { useState } from 'react';
import { IllustrationKey } from '../types/app';
import heroCanvasImg from '../assets/images/hero_digital_canvas_1794552468774.jpg';
import topicKindnessImg from '../assets/images/topic_kind_communication_1794552467319.jpg';
import topicSafetyImg from '../assets/images/topic_digital_safety_1794552468148.jpg';
import topicAiFeelingsImg from '../assets/images/topic_human_feelings_ai_1794552468733.jpg';
import aiMosaicFaceImg from '../assets/images/ai_smiling_portrait_art_1794552468995.jpg';
import cyberbullyingSupportImg from '../assets/images/cyberbullying_support_1794553219610.jpg';
import quizAdventureImg from '../assets/images/quiz_adventure_1794553220350.jpg';
import resourcesLibraryImg from '../assets/images/resources_library_1794553219369.jpg';
import canvasBackdropImg from '../assets/images/canvas_backdrop_art_1794553221179.jpg';
import netThinkImg from '../assets/images/net_think_before_post_1794597713108.jpg';
import netRespectImg from '../assets/images/net_respect_disagree_1794597713282.jpg';
import netPrivacyImg from '../assets/images/net_privacy_shield_1794597714338.jpg';
import netPermissionImg from '../assets/images/net_ask_permission_1794597715172.jpg';
import netRumoursImg from '../assets/images/net_stop_rumours_1794597715178.jpg';
import netUpstanderImg from '../assets/images/net_upstander_support_1794597716122.jpg';
import netInclusionImg from '../assets/images/net_inclusion_circle_1794597716617.jpg';
import netClarityImg from '../assets/images/net_clear_messages_1794597716958.jpg';
import netLinksImg from '../assets/images/net_suspicious_links_1794597717505.jpg';
import netCreditImg from '../assets/images/net_give_credit_1794597718298.jpg';
import netFactcheckImg from '../assets/images/net_fact_check_1794597720254.jpg';
import netAiHonestyImg from '../assets/images/net_ai_honesty_1794597719874.jpg';
import discussIslandsImg from '../assets/images/discuss_islands_connection_1794658012834.jpg';
import discussEqualityImg from '../assets/images/discuss_equality_mural_1794658013047.jpg';
import discussRealLifeImg from '../assets/images/discuss_real_vs_filtered_1794658013526.jpg';
import discussSocialFeelingsImg from '../assets/images/discuss_social_feelings_1794658015389.jpg';

interface SafeIllustrationProps {
  illustration: IllustrationKey;
  alt: string;
  className?: string;
}

const IMAGE_SOURCES: Partial<Record<IllustrationKey, string>> = {
  'hero-canvas': heroCanvasImg,
  'topic-kindness': topicKindnessImg,
  'topic-safety': topicSafetyImg,
  'topic-ai-feelings': topicAiFeelingsImg,
  'ai-mosaic-face': aiMosaicFaceImg,
  'cyberbullying-support': cyberbullyingSupportImg,
  'quiz-adventure': quizAdventureImg,
  'resources-library': resourcesLibraryImg,
  'canvas-backdrop': canvasBackdropImg,
  'net-think': netThinkImg,
  'net-respect': netRespectImg,
  'net-privacy': netPrivacyImg,
  'net-permission': netPermissionImg,
  'net-rumours': netRumoursImg,
  'net-upstander': netUpstanderImg,
  'net-inclusion': netInclusionImg,
  'net-clarity': netClarityImg,
  'net-links': netLinksImg,
  'net-credit': netCreditImg,
  'net-factcheck': netFactcheckImg,
  'net-ai-honesty': netAiHonestyImg,
  'discuss-islands': discussIslandsImg,
  'discuss-equality': discussEqualityImg,
  'discuss-real-life': discussRealLifeImg,
  'discuss-social-feelings': discussSocialFeelingsImg,
};

function renderVectorScene(illustration: IllustrationKey): React.ReactNode {
  switch (illustration) {
    case 'hero-canvas':
    case 'topic-kindness':
    case 'cyberbullying-support':
    case 'quiz-adventure':
    case 'resources-library':
    case 'canvas-backdrop':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EFF6FF" />
          <circle cx="80" cy="70" r="46" fill="#BAE6FD" opacity="0.7" />
          <circle cx="320" cy="210" r="56" fill="#CCFBF1" opacity="0.8" />
          <rect x="65" y="75" width="150" height="92" rx="18" fill="#0284C7" />
          <polygon points="100,167 125,167 98,194" fill="#0284C7" />
          <rect x="88" y="102" width="104" height="10" rx="5" fill="#E0F2FE" />
          <rect x="88" y="122" width="76" height="10" rx="5" fill="#BAE6FD" />
          <rect x="195" y="115" width="142" height="84" rx="18" fill="#0D9488" />
          <polygon points="285,199 310,199 312,224" fill="#0D9488" />
          <circle cx="242" cy="157" r="14" fill="#FEF08A" />
          <path d="M270 157 h44" stroke="#CCFBF1" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );
    case 'topic-safety':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#0F172A" />
          <circle cx="70" cy="60" r="4" fill="#A7F3D0" />
          <circle cx="330" cy="75" r="5" fill="#93C5FD" />
          <circle cx="300" cy="220" r="4" fill="#FDE68A" />
          <path
            d="M200 38 L290 74 V142 C290 198 250 232 200 250 C150 232 110 198 110 142 V74 Z"
            fill="#0284C7"
            stroke="#A7F3D0"
            strokeWidth="6"
          />
          <rect x="172" y="132" width="56" height="46" rx="10" fill="#FEF3C7" />
          <path
            d="M182 132 V114 C182 103 190 96 200 96 C210 96 218 103 218 114 V132"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="200" cy="154" r="6" fill="#0F172A" />
        </svg>
      );
    case 'topic-ai-feelings':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="200" height="280" fill="#FFF7ED" />
          <rect x="200" width="200" height="280" fill="#EEF2FF" />
          <circle cx="120" cy="140" r="66" fill="#FDBA74" opacity="0.6" />
          <path
            d="M148 112 C132 94 102 98 96 122 C90 148 118 174 148 196 C178 174 206 148 200 122 C194 98 164 94 148 112 Z"
            fill="#FB7185"
            opacity="0.9"
          />
          <g stroke="#4F46E5" strokeWidth="2.5">
            <rect x="228" y="88" width="110" height="104" rx="14" fill="#E0E7FF" />
            <line x1="255" y1="88" x2="255" y2="192" />
            <line x1="283" y1="88" x2="283" y2="192" />
            <line x1="311" y1="88" x2="311" y2="192" />
            <line x1="228" y1="122" x2="338" y2="122" />
            <line x1="228" y1="156" x2="338" y2="156" />
          </g>
          <circle cx="283" cy="140" r="10" fill="#4338CA" />
        </svg>
      );
    case 'ai-mosaic-face':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#0F172A" />
          <rect x="52" y="28" width="296" height="224" rx="22" fill="#1E293B" stroke="#38BDF8" strokeWidth="4" />
          <circle cx="200" cy="140" r="76" fill="#FACC15" opacity="0.2" />
          <rect x="150" y="92" width="24" height="24" rx="4" fill="#38BDF8" />
          <rect x="226" y="92" width="24" height="24" rx="4" fill="#38BDF8" />
          <path d="M148 164 Q200 206 252 164" fill="none" stroke="#FDE047" strokeWidth="10" strokeLinecap="round" />
          <rect x="92" y="56" width="18" height="18" fill="#22D3EE" opacity="0.5" />
          <rect x="290" y="196" width="18" height="18" fill="#FACC15" opacity="0.5" />
        </svg>
      );
    case 'net-think':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F0F9FF" />
          <circle cx="315" cy="65" r="38" fill="#E0F2FE" />
          <rect x="64" y="54" width="206" height="114" rx="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <polygon points="108,168 136,168 106,204" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="167" cy="111" r="30" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
          <rect x="156" y="97" width="8" height="28" rx="3" fill="#B45309" />
          <rect x="171" y="97" width="8" height="28" rx="3" fill="#B45309" />
          <circle cx="310" cy="180" r="24" fill="#0284C7" />
          <path d="M300 180 L318 180 M311 172 L320 180 L311 188" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'net-respect':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F0FDFA" />
          <rect x="44" y="62" width="132" height="84" rx="20" fill="#0D9488" />
          <circle cx="88" cy="104" r="9" fill="#CCFBF1" />
          <circle cx="110" cy="104" r="9" fill="#CCFBF1" />
          <circle cx="132" cy="104" r="9" fill="#CCFBF1" />
          <rect x="224" y="94" width="132" height="84" rx="20" fill="#0284C7" />
          <path d="M254 136 H326" stroke="#E0F2FE" strokeWidth="10" strokeLinecap="round" />
          <path d="M168 118 C188 86 212 86 232 118" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="200" cy="84" r="10" fill="#F59E0B" />
        </svg>
      );
    case 'net-privacy':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#EEF2FF" />
          <path d="M200 32 L284 66 V126 C284 182 248 214 200 232 C152 214 116 182 116 126 V66 Z" fill="#1E40AF" />
          <rect x="166" y="122" width="68" height="56" rx="12" fill="#FDE68A" />
          <path d="M178 122 V102 C178 90 188 80 200 80 C212 80 222 90 222 102 V122" fill="none" stroke="#FDE68A" strokeWidth="10" strokeLinecap="round" />
          <circle cx="200" cy="146" r="7" fill="#1E3A8A" />
          <rect x="197" y="150" width="6" height="14" rx="3" fill="#1E3A8A" />
        </svg>
      );
    case 'net-permission':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#FFFBEB" />
          <rect x="88" y="48" width="164" height="156" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
          <rect x="106" y="66" width="128" height="92" rx="10" fill="#DBEAFE" />
          <circle cx="146" cy="106" r="16" fill="#0284C7" />
          <path d="M122 150 C122 132 170 132 170 150" fill="#0284C7" />
          <circle cx="196" cy="108" r="14" fill="#0D9488" />
          <path d="M174 150 C174 134 218 134 218 150" fill="#0D9488" />
          <circle cx="282" cy="110" r="44" fill="#F59E0B" />
          <text x="282" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="48" fontWeight="800" fontFamily="sans-serif">?</text>
        </svg>
      );
    case 'net-rumours':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#FFF1F2" />
          <polygon points="74,142 194,96 146,162" fill="#94A3B8" />
          <polygon points="74,142 146,162 154,190" fill="#64748B" />
          <circle cx="274" cy="130" r="56" fill="#FFFFFF" stroke="#E11D48" strokeWidth="10" />
          <line x1="238" y1="94" x2="310" y2="166" stroke="#E11D48" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );
    case 'net-upstander':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#ECFDF5" />
          <circle cx="150" cy="105" r="26" fill="#0D9488" />
          <path d="M106 186 C106 148 194 148 194 186" fill="#0D9488" />
          <circle cx="222" cy="112" r="24" fill="#0284C7" />
          <path d="M180 186 C180 152 264 152 264 186" fill="#0284C7" />
          <rect x="266" y="54" width="84" height="54" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
          <path d="M292 81 L303 92 L326 69" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'net-inclusion':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F0F9FF" />
          <circle cx="200" cy="130" r="82" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeDasharray="8 8" />
          <circle cx="200" cy="64" r="28" fill="#0284C7" />
          <circle cx="264" cy="128" r="28" fill="#0D9488" />
          <circle cx="200" cy="194" r="28" fill="#F59E0B" />
          <circle cx="136" cy="128" r="28" fill="#EC4899" />
          <circle cx="200" cy="130" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        </svg>
      );
    case 'net-clarity':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F8FAFC" />
          <rect x="76" y="58" width="248" height="128" rx="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <rect x="106" y="92" width="140" height="14" rx="7" fill="#0284C7" />
          <rect x="106" y="122" width="188" height="12" rx="6" fill="#94A3B8" />
          <rect x="106" y="148" width="112" height="12" rx="6" fill="#CBD5E1" />
          <circle cx="308" cy="186" r="30" fill="#FEF08A" stroke="#CA8A04" strokeWidth="4" />
          <circle cx="298" cy="180" r="4" fill="#854D0E" />
          <circle cx="318" cy="180" r="4" fill="#854D0E" />
          <path d="M296 194 Q308 205 320 194" fill="none" stroke="#854D0E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'net-links':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#FEFCE8" />
          <rect x="66" y="88" width="210" height="62" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="4" />
          <rect x="86" y="112" width="130" height="14" rx="7" fill="#CBD5E1" />
          <circle cx="268" cy="120" r="52" fill="#E0F2FE" fillOpacity="0.85" stroke="#0284C7" strokeWidth="7" />
          <line x1="306" y1="158" x2="344" y2="196" stroke="#0284C7" strokeWidth="12" strokeLinecap="round" />
          <text x="268" y="134" textAnchor="middle" fill="#B45309" fontSize="40" fontWeight="800" fontFamily="sans-serif">!</text>
        </svg>
      );
    case 'net-credit':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F5F3FF" />
          <rect x="92" y="54" width="160" height="148" rx="16" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="4" />
          <rect x="114" y="78" width="116" height="68" rx="10" fill="#DDD6FE" />
          <polygon points="130,136 164,96 196,124 214,108 228,136" fill="#7C3AED" />
          <rect x="114" y="162" width="84" height="12" rx="6" fill="#4C1D95" />
          <circle cx="288" cy="148" r="36" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
          <path d="M276 148 L286 158 L304 138" fill="none" stroke="#854D0E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'net-factcheck':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F0FDF4" />
          <rect x="64" y="54" width="118" height="146" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <rect x="84" y="80" width="78" height="12" rx="6" fill="#0284C7" />
          <rect x="84" y="106" width="66" height="10" rx="5" fill="#CBD5E1" />
          <rect x="84" y="128" width="72" height="10" rx="5" fill="#CBD5E1" />
          <rect x="218" y="54" width="118" height="146" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
          <rect x="238" y="80" width="78" height="12" rx="6" fill="#059669" />
          <rect x="238" y="106" width="66" height="10" rx="5" fill="#CBD5E1" />
          <rect x="238" y="128" width="72" height="10" rx="5" fill="#CBD5E1" />
          <circle cx="200" cy="176" r="28" fill="#059669" />
          <path d="M188 176 L197 185 L214 167" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'net-ai-honesty':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#EEF2FF" />
          <rect x="88" y="48" width="224" height="132" rx="18" fill="#FFFFFF" stroke="#4338CA" strokeWidth="4" />
          <circle cx="152" cy="114" r="32" fill="#A5B4FC" />
          <rect x="200" y="92" width="84" height="14" rx="7" fill="#4F46E5" />
          <rect x="200" y="118" width="64" height="12" rx="6" fill="#C7D2FE" />
          <rect x="132" y="164" width="136" height="40" rx="12" fill="#4338CA" />
          <text x="200" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="sans-serif">AI</text>
        </svg>
      );
    case 'feel-smiling-photo':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#FFF7ED" />
          <rect x="78" y="42" width="170" height="196" rx="18" fill="#FFFFFF" stroke="#F97316" strokeWidth="4" />
          <rect x="96" y="60" width="134" height="128" rx="12" fill="#FFEDD5" />
          <circle cx="163" cy="124" r="36" fill="#FDBA74" />
          <circle cx="151" cy="117" r="4" fill="#7C2D12" />
          <circle cx="175" cy="117" r="4" fill="#7C2D12" />
          <path d="M149 132 Q163 144 177 132" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="304" cy="114" rx="54" ry="38" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="256" cy="154" r="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="240" cy="168" r="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <text x="304" y="122" textAnchor="middle" fill="#475569" fontSize="28" fontWeight="700" fontFamily="sans-serif">?</text>
        </svg>
      );
    case 'feel-emoji':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#F0F9FF" />
          <rect x="68" y="54" width="264" height="156" rx="28" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="156" cy="132" r="46" fill="#FACC15" />
          <circle cx="141" cy="122" r="5.5" fill="#713F12" />
          <circle cx="171" cy="122" r="5.5" fill="#713F12" />
          <path d="M138 142 Q156 158 174 142" fill="none" stroke="#713F12" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M262 114 C250 98 226 102 222 122 C218 144 242 162 262 178 C282 162 306 144 302 122 C298 102 274 98 262 114 Z"
            fill="#F43F5E"
          />
        </svg>
      );
    case 'feel-ai-fake':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#EEF2FF" />
          <rect x="64" y="44" width="230" height="168" rx="16" fill="#C7D2FE" stroke="#4F46E5" strokeWidth="4" />
          <polygon points="84,184 142,108 198,164 236,126 276,184" fill="#6366F1" />
          <circle cx="238" cy="86" r="18" fill="#FDE047" />
          <circle cx="268" cy="158" r="54" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="7" />
          <line x1="308" y1="198" x2="348" y2="238" stroke="#0F172A" strokeWidth="12" strokeLinecap="round" />
          <rect x="244" y="138" width="18" height="18" fill="#4F46E5" />
          <rect x="266" y="156" width="18" height="18" fill="#06B6D4" />
        </svg>
      );
    case 'net-footprint':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#ECFEFF" />
          <circle cx="80" cy="56" r="32" fill="#A5F3FC" opacity="0.6" />
          <circle cx="330" cy="212" r="42" fill="#BAE6FD" opacity="0.7" />
          {/* Stepping digital footprints across cloud trail */}
          <path d="M56 196 Q190 95 344 74" fill="none" stroke="#0284C7" strokeWidth="5" strokeDasharray="10 10" strokeLinecap="round" />
          {/* Shoe print 1 */}
          <g transform="translate(88 158) rotate(-22)">
            <ellipse cx="0" cy="0" rx="18" ry="26" fill="#0D9488" />
            <ellipse cx="0" cy="34" rx="13" ry="11" fill="#0D9488" />
          </g>
          {/* Shoe print 2 */}
          <g transform="translate(185 112) rotate(-18)">
            <ellipse cx="0" cy="0" rx="18" ry="26" fill="#0284C7" />
            <ellipse cx="0" cy="34" rx="13" ry="11" fill="#0284C7" />
          </g>
          {/* Magnifier inspecting footprint */}
          <circle cx="294" cy="96" r="44" fill="#FFFFFF" fillOpacity="0.9" stroke="#4F46E5" strokeWidth="7" />
          <line x1="326" y1="128" x2="358" y2="160" stroke="#4F46E5" strokeWidth="11" strokeLinecap="round" />
          <circle cx="294" cy="90" r="14" fill="#F59E0B" />
          <rect x="283" y="108" width="22" height="8" rx="4" fill="#0284C7" />
        </svg>
      );
    case 'net-avatar-pegi':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F5F3FF" />
          {/* Avatar badge on left */}
          <rect x="52" y="48" width="144" height="164" rx="22" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="5" />
          <circle cx="124" cy="108" r="34" fill="#DDD6FE" />
          <circle cx="124" cy="98" r="16" fill="#7C3AED" />
          <path d="M98 134 C98 118 150 118 150 134" fill="#7C3AED" />
          <rect x="82" y="158" width="84" height="16" rx="8" fill="#10B981" />
          {/* Friendly Age Badges on right */}
          <rect x="228" y="54" width="118" height="70" rx="16" fill="#10B981" stroke="#065F46" strokeWidth="4" />
          <text x="287" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="800" fontFamily="sans-serif">7+</text>
          <rect x="228" y="142" width="118" height="70" rx="16" fill="#F59E0B" stroke="#92400E" strokeWidth="4" />
          <text x="287" y="190" textAnchor="middle" fill="#1E293B" fontSize="34" fontWeight="800" fontFamily="sans-serif">12+</text>
        </svg>
      );
    case 'net-gaming':
      return (
        <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="260" fill="#EEF2FF" />
          <circle cx="72" cy="72" r="38" fill="#FDE68A" opacity="0.7" />
          <circle cx="328" cy="196" r="46" fill="#A7F3D0" opacity="0.7" />
          {/* Friendly Game Controller */}
          <rect x="76" y="76" width="248" height="122" rx="44" fill="#4338CA" stroke="#FBBF24" strokeWidth="5" />
          {/* D-pad */}
          <rect x="118" y="126" width="44" height="14" rx="5" fill="#E0E7FF" />
          <rect x="133" y="111" width="14" height="44" rx="5" fill="#E0E7FF" />
          {/* Buttons */}
          <circle cx="258" cy="120" r="11" fill="#34D399" />
          <circle cx="282" cy="138" r="11" fill="#FBBF24" />
          <circle cx="258" cy="156" r="11" fill="#FB7185" />
          <circle cx="234" cy="138" r="11" fill="#38BDF8" />
          {/* Friendly Heart Shield above controller */}
          <circle cx="200" cy="68" r="28" fill="#FFFFFF" stroke="#059669" strokeWidth="5" />
          <path d="M200 58 C194 50 182 52 180 62 C178 73 190 82 200 89 C210 82 222 73 220 62 C218 52 206 50 200 58 Z" fill="#F43F5E" />
        </svg>
      );
    case 'discuss-islands':
    case 'discuss-equality':
    case 'discuss-real-life':
    case 'discuss-social-feelings':
      return (
        <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="280" fill="#ECFEFF" />
          <circle cx="110" cy="140" r="64" fill="#38BDF8" opacity="0.35" />
          <circle cx="290" cy="140" r="64" fill="#F59E0B" opacity="0.35" />
          <path d="M125 140 Q200 70 275 140" fill="none" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" strokeDasharray="10 10" />
          <circle cx="125" cy="145" r="24" fill="#0D9488" />
          <circle cx="275" cy="145" r="24" fill="#6366F1" />
        </svg>
      );
  }
}

export const SafeIllustration: React.FC<SafeIllustrationProps> = ({
  illustration,
  alt,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const src = IMAGE_SOURCES[illustration];

  if (src && !imageError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div role="img" aria-label={alt} className={`w-full h-full overflow-hidden ${className}`}>
      {renderVectorScene(illustration)}
    </div>
  );
};
