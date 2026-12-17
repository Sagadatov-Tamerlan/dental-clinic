import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Phone,
  Menu,
  X,
  MapPin,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { ToothLogo } from './MotionPrimitives';
import { buildWhatsAppUrl } from '../config';

export default function Header({ config }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Блокируем скролл фона, когда открыто выдвижное мобильное меню
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const waHref = buildWhatsAppUrl(
    config.whatsapp,
    `Здравствуйте! Хочу записаться на приём в клинику «${config.name}».`
  );
  const telHref = `tel:+${String(config.phone).replace(/\D/g, '') || config.whatsapp}`;

  return (
    <>
      <header className="sticky top-0 z-50 px-3 sm:px-6 pt-2.5 sm:pt-3">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-7xl mx-auto rounded-2xl sm:rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
            scrolled
              ? 'bg-white/90 border-slate-200/85 shadow-swiss'
              : 'bg-white/80 border-slate-200/65 shadow-xs'
          }`}
        >
          <div className="px-3.5 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2.5">
            {/* Логотип + название клиники (безопасное обрезание на 360px) */}
            <a href="#" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-med-gradient text-white flex items-center justify-center shrink-0 shadow-med-glow">
                <ToothLogo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[#0F172A] leading-none truncate">
                    {config.name}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-700 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {config.city}
                  </span>
                </div>
                <span className="block text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 truncate">
                  {config.tagline}
                </span>
              </div>
            </a>

            {/* Навигация на экранах md+ (скрыта на телефонах < md) */}
            <nav className="hidden md:flex items-center md:gap-4 lg:gap-7 shrink-0">
              {config.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs lg:text-sm font-medium text-slate-600 hover:text-[#0284C7] transition-colors whitespace-nowrap py-2"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Правая зона: десктопные контакты + бургер на мобильных (< md) */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={telHref}
                className="hidden xl:inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-[#F4F7FA] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                <span>{config.phone}</span>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-4 lg:px-5 min-h-[44px] rounded-2xl bg-med-gradient text-white text-xs lg:text-sm font-semibold shadow-med-glow hover:opacity-95 active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Запись в WhatsApp</span>
              </a>

              {/* Иконка-бургер строго на экранах меньше md (44x44px) */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Открыть меню навигации"
                className="md:hidden w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-[#F4F7FA] border border-slate-200/85 flex items-center justify-center text-[#0F172A] active:scale-95 transition-transform"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Полноценное боковое стеклянное выдвижное меню для смартфонов (AnimatePresence) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[90] md:hidden">
            {/* Затемнение фона */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />

            {/* Стеклянная панель справа */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="absolute top-0 right-0 bottom-0 w-[88vw] max-w-[360px] bg-white/95 backdrop-blur-xl border-l border-slate-200/80 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Шапка выдвижного меню */}
                <div className="px-5 py-4 border-b border-slate-200/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-med-gradient text-white flex items-center justify-center shrink-0">
                      <ToothLogo className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-[#0F172A] truncate">
                        {config.name}
                      </div>
                      <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span>г. {config.city}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Закрыть меню"
                    className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0F172A] active:scale-95"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Список пунктов из src/config.js (высота клика >= 48px) */}
                <nav className="p-4 space-y-1.5">
                  {config.navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[48px] px-4 py-3 rounded-2xl flex items-center justify-between text-[15px] font-semibold text-[#0F172A] hover:bg-[#F4F7FA] active:bg-sky-50 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Контакты + Крупная кнопка записи внизу меню */}
              <div className="p-5 border-t border-slate-200/75 bg-[#F4F7FA]/75 space-y-4 pb-safe">
                <div className="space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span className="font-medium text-[#0F172A]">{config.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0D9488] shrink-0" />
                    <span>{config.hours}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={telHref}
                    className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-white border border-slate-200/90 text-[#0F172A] font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99]"
                  >
                    <Phone className="w-4 h-4 text-[#0284C7]" />
                    <span>{config.phone}</span>
                  </a>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[52px] px-5 py-3.5 rounded-2xl bg-med-gradient text-white font-semibold text-sm shadow-med-glow flex items-center justify-center gap-2.5 active:scale-[0.99]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Записаться в WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
