import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { id: 'hero', label: 'HOME', href: '#hero' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'journey', label: 'EXPERIENCE', href: '#journey' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, sectionId) => {
    setMobileOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080907]/92 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-10"
      >
        {/* Left: MH Logo + Brand */}
        <a
          href="/#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex shrink-0 items-center gap-2 font-mono text-xs font-bold tracking-[0.12em] text-[#F5F5F0] transition-colors hover:text-[#C6F36B] sm:gap-2.5 sm:text-sm sm:tracking-[0.14em]"
        >
          <img
            src="/images/mh-logo.png"
            alt="MH monogram logo"
            className="h-5 w-5 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(198,243,107,0.28)] transition-transform duration-200 group-hover:scale-105 sm:h-6 sm:w-6"
          />
          <span>{PROFILE.brand}</span>
        </a>

        {/* Center: Desktop & Tablet Links */}
        <ul className="hidden items-center md:flex md:gap-3.5 lg:gap-6 xl:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`/${item.href}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative inline-block py-1 font-mono tracking-[0.14em] uppercase transition-colors duration-200 md:text-[11px] lg:text-xs lg:tracking-[0.16em] ${
                    isActive
                      ? 'text-[#F5F5F0]'
                      : 'text-[#93958E] hover:text-[#F5F5F0]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Direct Resume Download + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#C6F36B]/35 bg-[#0D100B] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#F5F5F0] transition-all duration-200 hover:border-[#C6F36B] hover:bg-[#C6F36B]/10 hover:text-[#C6F36B] hover:shadow-[0_0_16px_rgba(198,243,107,0.2)] sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-[0.12em]"
          >
            <Download className="h-3 w-3 text-[#C6F36B]" />
            <span>RESUME.PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/[0.14] text-[#F5F5F0] transition-colors hover:border-[#C6F36B]/60 hover:text-[#C6F36B] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0D100B] md:hidden"
          >
            <ul className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`/${item.href}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`flex items-center justify-between border-l-2 px-3 py-2.5 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                        isActive
                          ? 'border-[#C6F36B] bg-[#C6F36B]/10 text-[#C6F36B]'
                          : 'border-transparent text-[#93958E] hover:border-[#C6F36B]/40 hover:text-[#F5F5F0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] opacity-60">0{NAV_LINKS.indexOf(item) + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
