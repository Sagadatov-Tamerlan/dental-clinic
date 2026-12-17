import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Star,
  Clock,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  CalendarCheck2,
  FileCheck2,
} from 'lucide-react';
import { buildWhatsAppUrl, getCityLocative } from '../config';

const EXPRESS_SLOTS = ['Сегодня', 'Завтра', 'На этой неделе'];

export default function HeroSection({ config }) {
  const heroRef = useRef(null);
  const [selectedServiceId, setSelectedServiceId] = useState(config.services[0]?.id || '');
  const [selectedSlot, setSelectedSlot] = useState('Сегодня');

  // Плавный Scroll-параллакс для плавающих бейджей доверия
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const badgeParallaxFast = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const badgeParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const badgeParallaxReverse = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const activeService =
    config.services.find((s) => s.id === selectedServiceId) || config.services[0];

  const expressWaUrl = buildWhatsAppUrl(
    config.whatsapp,
    `Здравствуйте! Хочу записаться в клинику «${config.name}».\nИнтересует: ${activeService.title}.\nКогда удобно: ${selectedSlot}.`
  );

  const primaryWaUrl = buildWhatsAppUrl(
    config.whatsapp,
    `Здравствуйте! Хочу записаться на первичный осмотр и составление плана лечения в «${config.name}».`
  );

  const hasRealRating = config.rating !== null && config.rating !== '' && config.rating !== undefined;
  const hasRealReviews =
    config.reviewsCount !== null &&
    config.reviewsCount !== '' &&
    config.reviewsCount !== undefined;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative bg-swiss-grid pt-8 pb-20 lg:pt-14 lg:pb-28 overflow-hidden"
    >
      {/* Декоративное мягкое свечение */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[540px] h-[540px] rounded-full bg-sky-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-24 w-[430px] h-[430px] rounded-full bg-teal-200/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Левая колонка Hero */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-7"
          >
            {/* Живой изумрудный бейдж онлайн-записи */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                  Принимаем сегодня • <span className="text-[#0284C7]">Kaspi 0-0-12</span>
                </span>
              </div>
            </motion.div>

            {/* Главный заголовок */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-[#0F172A] tracking-tight leading-[1.1]"
            >
              Бережная стоматология в&nbsp;{getCityLocative(config.city)} —{' '}
              <span className="text-med-gradient">лечение без боли</span> и честный план с первого визита
            </motion.h1>

            {/* Подзаголовок без выдуманных фактов */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
            >
              Внимательная диагностика, современная бережная анестезия и прозрачный расчёт стоимости до начала лечения в клинике «{config.name}».
            </motion.p>

            {/* 2 основные кнопки */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-med-gradient text-white font-semibold text-base shadow-med-glow hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Записаться в WhatsApp</span>
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200 text-[#0F172A] font-semibold text-base hover:border-[#0284C7]/40 hover:bg-[#F4F7FA] transition-all"
              >
                <Sparkles className="w-5 h-5 text-[#0284C7]" />
                <span>Подобрать план за 30 сек</span>
              </a>
            </motion.div>

            {/* Плавающие бейджи доверия с Scroll-параллаксом (рейтинг показывается ТОЛЬКО если он задан в config.js) */}
            <motion.div variants={itemVariants} className="pt-3 flex flex-wrap items-center gap-3">
              {hasRealRating ? (
                <motion.div
                  style={{ y: badgeParallaxFast }}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card"
                >
                  <span className="w-7 h-7 rounded-xl bg-amber-50 flex items-center justify-center">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                    {config.rating} в 2ГИС
                    {hasRealReviews ? ` • ${config.reviewsCount}+ отзывов` : ''}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  style={{ y: badgeParallaxFast }}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card"
                >
                  <span className="w-7 h-7 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center">
                    <FileCheck2 className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                    Понятный план лечения до старта
                  </span>
                </motion.div>
              )}

              <motion.div
                style={{ y: badgeParallaxSlow }}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card"
              >
                <span className="w-7 h-7 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                  Гарантия по договору и оплата Kaspi
                </span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Правая колонка: Интерактивная карточка экспресс-записи */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Плавающий параллакс-бейдж над карточкой */}
            <motion.div
              style={{ y: badgeParallaxReverse }}
              className="hidden sm:flex absolute -top-5 -left-6 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-sky-100 shadow-swiss"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#10B981] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-medium leading-none">
                  Удобная запись
                </div>
                <div className="text-xs font-bold text-[#0F172A] mt-0.5">
                  Прямой диалог в WhatsApp
                </div>
              </div>
            </motion.div>

            <div className="relative rounded-[30px] bg-white/92 backdrop-blur-xl border border-slate-200/85 shadow-swiss p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Экспресс-запись онлайн
                  </span>
                  <h2 className="font-display font-bold text-xl text-[#0F172A] mt-2.5">
                    Выберите направление визита
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Готовое сообщение в WhatsApp сформируется автоматически
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#F4F7FA] border border-slate-200/70 flex items-center justify-center text-[#0284C7] shrink-0">
                  <CalendarCheck2 className="w-5 h-5" />
                </div>
              </div>

              {/* Выбор услуги */}
              <div className="py-5 space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Направление приёма
                  </div>
                  <div className="space-y-2 max-h-[215px] overflow-y-auto pr-1">
                    {config.services.slice(0, 4).map((service) => {
                      const isSelected = service.id === activeService.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-sky-50/80 border-[#0284C7] shadow-xs'
                              : 'bg-white border-slate-200/80 hover:border-slate-300'
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`text-xs sm:text-sm font-semibold truncate ${
                                isSelected ? 'text-[#0284C7]' : 'text-[#0F172A]'
                              }`}
                            >
                              {service.title}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {service.duration}
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-semibold shrink-0 px-2.5 py-1 rounded-xl ${
                              isSelected
                                ? 'bg-med-gradient text-white'
                                : 'bg-[#F4F7FA] text-slate-600'
                            }`}
                          >
                            {service.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Анимированный переключатель времени с layoutId */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Когда вам удобно?
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F4F7FA] border border-slate-200/70">
                    {EXPRESS_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`relative py-2 px-2 rounded-xl text-xs font-semibold transition-colors ${
                            active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="heroExpressSlotBg"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-xl bg-med-gradient shadow-xs"
                            />
                          )}
                          <span className="relative z-10">{slot}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Плашка гарантии честного плана */}
                <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/70 p-3.5 flex items-center gap-2.5 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>
                    Согласовываем стоимость и этапы лечения до начала любых процедур
                  </span>
                </div>
              </div>

              {/* Кнопка отправки экспресс-заявки */}
              <a
                href={expressWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-med-gradient text-white font-semibold text-sm sm:text-base shadow-med-glow hover:opacity-95 active:scale-[0.99] transition-all"
              >
                <span>Записаться на «{selectedSlot.toLowerCase()}»</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {/* Нижняя строка с адресом и часами работы */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>{config.address}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{config.hours}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
