import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Microscope,
  Award,
  Gem,
  Sparkles,
  HeartHandshake,
  SmilePlus,
  Clock,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import { TiltCard } from './MotionPrimitives';
import { buildWhatsAppUrl } from '../config';

const ICON_MAP = {
  Microscope,
  Award,
  Gem,
  Sparkles,
  HeartHandshake,
  SmilePlus,
};

export default function ServicesBento({ config }) {
  const [activeCategory, setActiveCategory] = useState('Все');

  const filteredServices =
    activeCategory === 'Все'
      ? config.services
      : config.services.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#F4F7FA] border-y border-slate-200/65"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок + фильтры категорий со скользящей подложкой layoutId */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0284C7] shadow-xs">
              <Layers className="w-3.5 h-3.5" />
              <span>Направления клиники</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-4">
              Стоматологическая помощь полного цикла
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5">
              Современные протоколы лечения, сертифицированные материалы и предварительное согласование плана до начала процедур.
            </p>
          </div>

          {/* Меню категорий с layoutId */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs self-start">
            {config.serviceCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-med-gradient shadow-med-glow"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bento-сетка карточек с 3D Tilt */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const IconComponent = ICON_MAP[service.icon] || Sparkles;
              const isDark = service.theme === 'dark';
              const isWideAccent = service.theme === 'accent' && activeCategory === 'Все';
              const spanClass =
                activeCategory === 'Все' ? service.bentoSpan : 'lg:col-span-6';

              const waLink = buildWhatsAppUrl(
                config.whatsapp,
                `Здравствуйте! Интересует направление «${service.title}» в клинике «${config.name}». Подскажите стоимость и свободные окна.`
              );

              return (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={spanClass}
                >
                  <TiltCard
                    maxTilt={service.bentoSpan === 'lg:col-span-12' ? 3 : 5.5}
                    className={`h-full rounded-[28px] p-7 sm:p-8 border transition-colors ${
                      isDark
                        ? 'bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-sky-950 text-white border-slate-800 shadow-swiss'
                        : 'bg-white text-[#0F172A] border-slate-200/80 hover:border-[#0284C7]/35 shadow-swiss-card'
                    }`}
                  >
                    {isWideAccent ? (
                      /* Широкая горизонтальная Bento-карточка */
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-start gap-5 max-w-3xl">
                          <div className="w-12 h-12 rounded-2xl bg-med-gradient text-white flex items-center justify-center shrink-0 shadow-med-glow">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">
                                {service.title}
                              </h3>
                              <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-xs font-semibold text-[#0284C7]">
                                {service.duration}
                              </span>
                            </div>
                            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                              {service.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-4">
                              {service.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 rounded-xl bg-[#F4F7FA] text-xs font-medium text-slate-600"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                          <div>
                            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold lg:text-right">
                              Формат расчёта
                            </div>
                            <div className="font-display font-bold text-lg text-[#0F172A]">
                              {service.price}
                            </div>
                          </div>
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-med-gradient text-white text-sm font-semibold shadow-med-glow hover:opacity-95 transition-all"
                          >
                            <span>Узнать стоимость</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      /* Стандартная и тёмная Bento-карточки */
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-6">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                                isDark
                                  ? 'bg-white/10 border-white/15 text-sky-300'
                                  : 'bg-sky-50/80 border-sky-100 text-[#0284C7]'
                              }`}
                            >
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${
                                isDark
                                  ? 'bg-white/10 border-white/10 text-teal-300'
                                  : 'bg-[#F4F7FA] border-slate-200/70 text-slate-600'
                              }`}
                            >
                              <Clock className="w-3 h-3" />
                              {service.duration}
                            </span>
                          </div>

                          <h3
                            className={`font-display font-bold text-xl sm:text-2xl leading-snug ${
                              isDark ? 'text-white' : 'text-[#0F172A]'
                            }`}
                          >
                            {service.title}
                          </h3>

                          <p
                            className={`text-sm sm:text-base mt-2.5 leading-relaxed ${
                              isDark ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {service.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mt-5">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`px-2.5 py-1 rounded-xl text-xs font-medium ${
                                  isDark
                                    ? 'bg-white/10 text-slate-200'
                                    : 'bg-[#F4F7FA] text-slate-600'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`mt-7 pt-5 border-t flex items-center justify-between gap-3 ${
                            isDark ? 'border-white/10' : 'border-slate-100'
                          }`}
                        >
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              Стоимость
                            </span>
                            <span
                              className={`font-display font-bold text-base sm:text-lg ${
                                isDark ? 'text-white' : 'text-[#0F172A]'
                              }`}
                            >
                              {service.price}
                            </span>
                          </div>

                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                              isDark
                                ? 'bg-white text-[#0F172A] hover:bg-sky-50'
                                : 'bg-[#F4F7FA] text-[#0F172A] hover:bg-med-gradient hover:text-white'
                            }`}
                          >
                            <span>Узнать стоимость</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      </>
                    )}
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
