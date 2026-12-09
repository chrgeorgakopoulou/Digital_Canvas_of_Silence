import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/translations';
import { PROJECT_LOGO_SRC } from '../data/branding';
import { LanguageCode, SectionId, TranslationBundle } from '../types/app';

interface HeaderProps {
  t: TranslationBundle;
  language: LanguageCode;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onChangeLanguage: (code: LanguageCode) => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
  language,
  activeSection,
  onNavigate,
  onChangeLanguage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'netiquette', label: t.nav.netiquette },
    { id: 'cyberbullying', label: t.nav.cyberbullying },
    { id: 'ai-ethics', label: t.nav.aiFeelings },
    { id: 'quiz', label: t.nav.quiz },
    { id: 'promise', label: t.nav.promise },
    { id: 'discussions', label: t.nav.discussions },
    { id: 'resources', label: t.nav.resources },
  ];

  const handleSelectNav = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-indigo-900 via-sky-800 to-teal-800 text-white border-b-2 border-amber-300/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleSelectNav('home')}
          className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-extrabold text-amber-300 tracking-tight whitespace-nowrap shrink-0 hover:text-white transition-colors"
        >
          <img
            src={PROJECT_LOGO_SRC}
            alt={t.footer.projectLogoAlt}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover bg-white p-0.5 border border-amber-300/80 shadow-sm shrink-0"
          />
          <span>Digital with Respect</span>
        </button>

        <nav
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-amber-300 text-slate-950 shadow-sm'
                    : 'text-sky-50 hover:text-white hover:bg-white/15'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 min-w-0">
          <div className="flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-xl px-2 sm:px-2.5 py-1.5 min-w-0">
            <Globe className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <label htmlFor="global-language-select" className="sr-only">
              {t.nav.changeLanguage}
            </label>
            <select
              id="global-language-select"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
              aria-label={t.nav.changeLanguage}
              className="bg-transparent text-xs sm:text-sm font-bold text-white focus:outline-none cursor-pointer pr-1 max-w-[130px] sm:max-w-none truncate [&>option]:text-slate-900"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.flag} {opt.nativeName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/25 bg-white/15 text-white hover:bg-white/25"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-white/20 bg-indigo-950/95 px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-amber-300 text-slate-950'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
