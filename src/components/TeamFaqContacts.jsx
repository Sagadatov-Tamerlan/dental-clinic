import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  Plus,
  HelpCircle,
  MapPin,
  Clock,
  PhoneCall,
  Phone,
  MessageCircle,
  Navigation,
  ArrowUpRight,
  ClipboardCheck,
  UserRound,
} from 'lucide-react';
import { TiltCard, ToothLogo } from './MotionPrimitives';
import { buildWhatsAppUrl, getCityLocative } from '../config';

export default function TeamFaqContacts({ config }) {
  const [openFaq, setOpenFaq] = useState(0);

  const telHref = `tel:+${String(config.phone).replace(/\D/g, '') || config.whatsapp}`;
  const mainWaHref = buildWhatsAppUrl(
    config.whatsapp,
    `Здравствуйте! Пишу с сайта клиники «${config.name}». Хочу записаться на приём и уточнить свободные окна.`
  );

  const hasRealRating =
    config.rating !== null && config.rating !== undefined && config.rating !== '';

  return (
    <>
      {/* =========================================================
          СТАНДАРТЫ КАЧЕСТВА И КАК ПРОХОДИТ ВИЗИТ
          ========================================================= */}
      <section
        id="standards"
        className="py-14 sm:py-20 lg:py-24 bg-[#F4F7FA] border-t border-slate-200/65 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-8 sm:mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0284C7] shadow-2xs">
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Стандарты качества клиники</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-3.5 leading-tight break-words">
              Как проходит визит в «{config.name}»
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Понятный и прозрачный маршрут пациента от первой консультации до результата — без спешки и скрытых условий.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {(config.visitStandards || []).map((item) => (
              <motion.div
                key={item.step}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="rounded-[24px] bg-white border border-slate-200/80 p-5 sm:p-7 shadow-swiss-card flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-sky-50 text-[#0284C7] font-display font-extrabold text-xs sm:text-sm mb-3.5">
                    Этап {item.step}
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          КОМАНДА ВРАЧЕЙ (1 колонка p-5 на телефоне)
          ========================================================= */}
      <section
        id="doctors"
        className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-200/65 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-8 sm:mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs font-semibold text-[#0284C7]">
              <Stethoscope className="w-3.5 h-3.5 shrink-0" />
              <span>Профильные специалисты</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-3.5 leading-tight break-words">
              Команда врачей по ключевым направлениям
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Каждый этап лечения ведёт профильный врач соответствующей специализации.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.07 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {config.doctors.map((doc) => {
              const hasRealDoctorName = Boolean(doc.name && String(doc.name).trim());
              const hasRealExperience = Boolean(
                doc.experience && String(doc.experience).trim()
              );

              const docWaUrl = buildWhatsAppUrl(
                config.whatsapp,
                `Здравствуйте! Хочу записаться к специалисту (${doc.role}${
                  hasRealDoctorName ? ` — ${doc.name}` : ''
                }) в клинике «${config.name}».`
              );

              return (
                <motion.div
                  key={doc.id}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  <TiltCard
                    maxTilt={5}
                    className="h-full rounded-[24px] sm:rounded-[28px] bg-[#F4F7FA]/75 hover:bg-white border border-slate-200/80 hover:border-[#0284C7]/35 shadow-swiss-card p-5 sm:p-6"
                  >
                    <div>
                      <div className="relative rounded-2xl bg-gradient-to-br from-white via-[#F4F7FA] to-sky-50 border border-dashed border-slate-300/85 p-4 sm:p-5 mb-4 flex items-center justify-between gap-2">
                        <div className="w-12 h-12 rounded-2xl bg-med-gradient text-white flex items-center justify-center shadow-med-glow shrink-0">
                          <UserRound className="w-6 h-6" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-slate-600 truncate">
                          {hasRealExperience ? doc.experience : 'Фото врача'}
                        </span>
                      </div>

                      {doc.badge && (
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488] bg-teal-50 px-2.5 py-1 rounded-lg mb-2.5">
                          <span>{doc.badge}</span>
                        </div>
                      )}

                      <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] leading-snug">
                        {doc.role}
                      </h3>

                      {hasRealDoctorName ? (
                        <p className="text-sm font-semibold text-[#0284C7] mt-1">{doc.name}</p>
                      ) : (
                        <p className="text-xs font-medium text-slate-400 mt-1">
                          {doc.placeholder || 'Имя врача (добавим фото и стаж)'}
                        </p>
                      )}

                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                        {doc.specialization}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-200/70">
                      <a
                        href={docWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                      >
                        <span>Записаться к специалисту</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          FAQ АККОРДЕОН (>= 48px кнопки) + КАРТОЧКА КОНТАКТОВ
          ========================================================= */}
      <section
        id="faq"
        className="py-14 sm:py-20 lg:py-28 bg-[#F4F7FA] border-t border-slate-200/65 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Левая колонка: Аккордеон FAQ */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 min-w-0"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0284C7]">
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Частые вопросы</span>
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-3.5 mb-6 sm:mb-8 leading-tight">
                Ответы на главные вопросы перед визитом
              </h2>

              <div className="space-y-3">
                {config.faq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'bg-white border-[#0284C7]/35 shadow-swiss-card'
                          : 'bg-white/85 border-slate-200/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full min-h-[54px] px-4 sm:px-6 py-4 text-left flex items-center justify-between gap-3"
                      >
                        <span className="font-display font-bold text-sm sm:text-lg text-[#0F172A] leading-snug">
                          {item.question}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? 'bg-med-gradient text-white border-transparent rotate-45'
                              : 'bg-[#F4F7FA] text-slate-600 border-slate-200'
                          }`}
                        >
                          <Plus className="w-4 h-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 sm:px-6 pb-4 sm:pb-5 text-xs sm:text-base text-slate-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Правая колонка: Карточка контактов (p-5 на телефоне) */}
            <motion.div
              id="contacts"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 min-w-0"
            >
              <div className="rounded-[24px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-swiss p-5 sm:p-9 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-sky-200/45 blur-2xl"
                />

                <div className="relative z-10 space-y-5 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs font-semibold text-[#0F172A]">
                      <Navigation className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                      <span>Контакты в {getCityLocative(config.city)}</span>
                    </span>

                    {hasRealRating ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full">
                        ★ {config.rating} • 2ГИС
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        Онлайн-запись
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] break-words">
                      «{config.name}»
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Свяжитесь с нами в WhatsApp или по телефону для выбора удобного времени
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0284C7] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-400 font-medium">
                          Адрес клиники ({config.city})
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5 break-words">
                          {config.address}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0D9488] shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-400 font-medium">График приёма</div>
                        <div className="text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5">
                          {config.hours}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0284C7] shrink-0">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-400 font-medium">Телефон для связи</div>
                        <a
                          href={telHref}
                          className="min-h-[44px] inline-flex items-center text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                        >
                          {config.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Стильная векторная схема локации */}
                  <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-3.5 relative overflow-hidden">
                    <svg
                      className="w-full h-20 sm:h-24 text-slate-200/80"
                      viewBox="0 0 360 96"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 24H360M0 70H360M86 0V96M216 0V96M304 0L252 96"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                      <path
                        d="M16 82C96 42 188 52 344 16"
                        stroke="#BAE6FD"
                        strokeWidth="9"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center px-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur border border-sky-100 shadow-swiss-card max-w-full">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
                        <span className="text-xs font-bold text-[#0F172A] truncate">
                          {config.address}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={mainWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-med-gradient text-white font-semibold text-sm sm:text-base shadow-med-glow active:scale-[0.99] transition-all"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Написать в WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
          ========================================================= */}
      <footer className="bg-white border-t border-slate-200/80 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-med-gradient text-white flex items-center justify-center shrink-0">
              <ToothLogo className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="text-xs sm:text-sm text-slate-500">
              © {new Date().getFullYear()} Стоматология «
              <span className="font-semibold text-[#0F172A]">{config.name}</span>» • г.{' '}
              {config.city}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs sm:text-sm text-slate-600 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
            <span className="truncate">
              Концепт разработан специально для{' '}
              <strong className="font-semibold text-[#0F172A]">«{config.name}»</strong>
            </span>
          </div>
        </div>
      </footer>

      {/* =========================================================
          ДЕСКТОПНАЯ ПЛАВАЮЩАЯ КНОПКА WHATSAPP (только md+)
          ========================================================= */}
      <motion.a
        href={mainWaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Быстрая запись в WhatsApp"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="hidden md:inline-flex fixed bottom-5 right-5 z-50 items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-med-gradient text-white font-semibold text-sm shadow-med-glow border border-white/25"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-90" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981] ring-2 ring-white" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp онлайн</span>
      </motion.a>

      {/* =========================================================
          МОБИЛЬНАЯ ФИКСИРОВАННАЯ НИЖНЯЯ ПАНЕЛЬ ДЕЙСТВИЙ (Sticky Bottom Bar, md:hidden)
          ========================================================= */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/94 backdrop-blur-xl border-t border-slate-200/85 shadow-[0_-8px_28px_rgba(15,23,42,0.08)] px-3.5 pt-2.5 pb-safe">
        <div className="grid grid-cols-5 gap-2.5 max-w-md mx-auto">
          <a
            href={telHref}
            className="col-span-2 min-h-[48px] px-3 rounded-2xl bg-[#F4F7FA] border border-slate-200/90 text-[#0F172A] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
            <span>Позвонить</span>
          </a>

          <a
            href={mainWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-3 min-h-[48px] px-4 rounded-2xl bg-med-gradient text-white font-semibold text-sm shadow-med-glow inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-90" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981] ring-1 ring-white" />
            </span>
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
