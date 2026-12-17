import React, { useEffect, useRef, useState } from 'react';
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

const EXPRESS_SLOTS = ['Сегодня', 'Завтра', 'На неделе'];

export default function HeroSection({ config }) {
  const heroRef = useRef(null);
  const [selectedServiceId, setSelectedServiceId] = useState(config.services[0]?.id || '');
  const [selectedSlot, setSelectedSlot] = useState('Сегодня');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Плавный Scroll-параллакс только на планшетах/десктопах (чтобы на телефоне не было лишних смещений)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const badgeParallaxFast = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -45 : 0]);
  const badgeParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -26 : 0]);
  const badgeParallaxReverse = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 30 : 0]);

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

  const hasRealRating =
    config.rating !== null && config.rating !== '' && config.rating !== undefined;
  const hasRealReviews =
    config.reviewsCount !== null &&
    config.reviewsCount !== '' &&
    config.reviewsCount !== undefined;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.03 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative bg-swiss-grid pt-5 pb-12 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-28 overflow-hidden"
    >
      {/* Декоративное мягкое свечение (ограничено overflow-hidden секции) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-72 sm:w-[500px] h-72 sm:h-[500px] rounded-full bg-sky-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -right-20 w-64 sm:w-[400px] h-64 sm:h-[400px] rounded-full bg-teal-200/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Верхний блок на смартфоне / Левая колонка на десктопе */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-5 sm:space-y-7 min-w-0"
          >
            {/* Живой изумрудный бейдж онлайн-записи */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-2xs max-w-full">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                  Принимаем сегодня • <span className="text-[#0284C7]">Kaspi 0-0-12</span>
                </span>
              </div>
            </motion.div>

            {/* Главный адаптивный заголовок (без разрыва строк на 360px) */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-extrabold text-[28px] sm:text-5xl lg:text-[54px] text-[#0F172A] tracking-tight leading-[1.15] sm:leading-[1.1] break-words"
            >
              Бережная стоматология в {getCityLocative(config.city)} —{' '}
              <span className="text-med-gradient">лечение без боли</span> и честный план с первого визита
            </motion.h1>

            {/* Подзаголовок */}
            <motion.p
              variants={itemVariants}
              className="text-[15px] sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
            >
              Внимательная диагностика, современная бережная анестезия и прозрачный расчёт стоимости до начала лечения в клинике «{config.name}».
            </motion.p>

            {/* 2 основные кнопки (w-full и >= 48px на смартфоне) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-0.5"
            >
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-med-gradient text-white font-semibold text-[15px] sm:text-base shadow-med-glow active:scale-[0.99] transition-all"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Записаться в WhatsApp</span>
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200 text-[#0F172A] font-semibold text-[15px] sm:text-base hover:border-[#0284C7]/40 active:bg-[#F4F7FA] transition-all"
              >
                <Sparkles className="w-5 h-5 text-[#0284C7] shrink-0" />
                <span>Подобрать план за 30 сек</span>
              </a>
            </motion.div>

            {/* Плавающие бейджи доверия */}
            <motion.div
              variants={itemVariants}
              className="pt-1 sm:pt-2 flex flex-wrap items-center gap-2.5"
            >
              {hasRealRating ? (
                <motion.div
                  style={{ y: badgeParallaxFast }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card max-w-full"
                >
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                    {config.rating} в 2ГИС
                    {hasRealReviews ? ` • ${config.reviewsCount}+ отзывов` : ''}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  style={{ y: badgeParallaxFast }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card max-w-full"
                >
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                    Понятный план лечения до старта
                  </span>
                </motion.div>
              )}

              <motion.div
                style={{ y: badgeParallaxSlow }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-swiss-card max-w-full"
              >
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                  Гарантия по договору и Kaspi
                </span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Нижний блок на смартфоне (p-5) / Правая колонка на десктопе (p-8) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative min-w-0"
          >
            {/* Параллакс-бейдж только на десктопе, чтобы не вылезал за края на телефоне */}
            <motion.div
              style={{ y: badgeParallaxReverse }}
              className="hidden lg:flex absolute -top-5 -left-6 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-sky-100 shadow-swiss"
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

            <div className="relative rounded-[24px] sm:rounded-[30px] bg-white/94 backdrop-blur-xl border border-slate-200/85 shadow-swiss p-5 sm:p-8">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] sm:text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Экспресс-запись онлайн
                  </span>
                  <h2 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] mt-2">
                    Выберите направление визита
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Сообщение в WhatsApp сформируется само
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#F4F7FA] border border-slate-200/70 flex items-center justify-center text-[#0284C7] shrink-0">
                  <CalendarCheck2 className="w-5 h-5" />
                </div>
              </div>

              {/* Выбор услуги (тач-высота >= 48px) */}
              <div className="py-4 space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Направление приёма
                  </div>
                  <div className="space-y-2">
                    {config.services.slice(0, 4).map((service) => {
                      const isSelected = service.id === activeService.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          className={`w-full min-h-[50px] text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2.5 ${
                            isSelected
                              ? 'bg-sky-50/80 border-[#0284C7] shadow-2xs'
                              : 'bg-white border-slate-200/80 active:bg-[#F4F7FA]'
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
                            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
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

                {/* Анимированный переключатель времени с layoutId (кнопки >= 44px) */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Когда вам удобно?
                  </div>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F4F7FA] border border-slate-200/70">
                    {EXPRESS_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`relative min-h-[44px] px-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center ${
                            active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="heroExpressSlotBg"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-xl bg-med-gradient shadow-2xs"
                            />
                          )}
                          <span className="relative z-10">{slot}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Плашка гарантии честного плана */}
                <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/70 p-3 flex items-center gap-2.5 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>Согласовываем план и стоимость до начала процедур</span>
                </div>
              </div>

              {/* Кнопка отправки экспресс-заявки (>= 50px) */}
              <a
                href={expressWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-med-gradient text-white font-semibold text-sm sm:text-base shadow-med-glow active:scale-[0.99] transition-all"
              >
                <span>Записаться ({selectedSlot.toLowerCase()})</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              {/* Нижняя строка с адресом и часами работы */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span className="truncate">{config.address}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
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
