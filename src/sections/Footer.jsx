import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  const { socials } = PROFILE;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#080907] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <img
            src="/images/mh-logo.png"
            alt="MH monogram logo"
            loading="lazy"
            className="h-7 w-7 shrink-0 object-contain"
          />
          <div>
            <div className="font-mono text-sm font-bold tracking-[0.16em] text-[#F5F5F0]">
              {PROFILE.brand}
            </div>
            <div className="mt-0.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#93958E]">
              FULL STACK DEVELOPER · © {year} {PROFILE.name}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#93958E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
            <span>SYS.STATUS // OPERATIONAL</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/[0.1] text-[#93958E] transition-colors hover:border-[#C6F36B]/50 hover:text-[#C6F36B]"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/[0.1] text-[#93958E] transition-colors hover:border-[#C6F36B]/50 hover:text-[#C6F36B]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${socials.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/[0.1] text-[#93958E] transition-colors hover:border-[#C6F36B]/50 hover:text-[#C6F36B]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#C6F36B]/25 bg-[#0D100B] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[#C6F36B] transition-colors hover:border-[#C6F36B] hover:bg-[#C6F36B]/10"
          >
            <span>TOP</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
