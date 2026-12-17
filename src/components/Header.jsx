import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, Menu, X } from 'lucide-react';
import { ToothLogo } from './MotionPrimitives';
import { buildWhatsAppUrl } from '../config';

export default function Header({ config }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    config.whatsapp,
    `Здравствуйте! Хочу записаться на приём в клинику «${config.name}».`
  );
  const telHref = `tel:+${String(config.phone).replace(/\D/g, '') || config.whatsapp}`;

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`max-w-7xl mx-auto rounded-2xl sm:rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? 'bg-white/88 border-slate-200/85 shadow-swiss'
            : 'bg-white/75 border-slate-200/60 shadow-sm'
        }`}
      >
        <div className="px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          {/* Логотип + название + tagline из config.js */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-med-gradient text-white flex items-center justify-center shadow-med-glow group-hover:scale-105 transition-transform duration-300">
              <ToothLogo className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#0F172A] leading-none">
                  {config.name}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  {config.city}
                </span>
              </div>
              <span className="block text-[11px] sm:text-xs text-slate-500 font-medium mt-1 line-clamp-1">
                {config.tagline}
              </span>
            </div>
          </a>

          {/* Динамическое меню из config.navLinks */}
          <nav className="hidden lg:flex items-center gap-7">
            {config.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-[#0284C7] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Правая зона: телефон + кнопка Запись в WhatsApp */}
          <div className="flex items-center gap-2.5">
            <a
              href={telHref}
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-[#F4F7FA] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" />
              <span>{config.phone}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl bg-med-gradient text-white text-sm font-semibold shadow-med-glow hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Запись в WhatsApp</span>
            </a>

            {/* Мобильная кнопка меню */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Открыть меню"
              className="lg:hidden w-10 h-10 rounded-xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0F172A]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Мобильное раскрывающееся меню */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden border-t border-slate-200/70"
            >
              <div className="p-4 space-y-2">
                {config.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#F4F7FA] hover:text-[#0284C7] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={telHref}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F4F7FA] text-sm font-semibold text-[#0F172A]"
                  >
                    <Phone className="w-4 h-4 text-[#0284C7]" />
                    <span>{config.phone}</span>
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-med-gradient text-white text-sm font-semibold shadow-med-glow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Запись в WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
