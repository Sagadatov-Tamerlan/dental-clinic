import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  Plus,
  HelpCircle,
  MapPin,
  Clock,
  PhoneCall,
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
          СТАНДАРТЫ КАЧЕСТВА И КАК ПРОХОДИТ ВИЗИТ (вместо фейковых отзывов)
          ========================================================= */}
      <section
        id="standards"
        className="py-20 lg:py-24 bg-[#F4F7FA] border-t border-slate-200/65"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0284C7] shadow-xs">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Стандарты качества клиники</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-4">
              Как проходит визит в «{config.name}»
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5">
              Понятный и прозрачный маршрут пациента от первой консультации до результата — без спешки и скрытых условий.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          >
            {(config.visitStandards || []).map((item) => (
              <motion.div
                key={item.step}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="rounded-[26px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-swiss-card flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-sky-50 text-[#0284C7] font-display font-extrabold text-sm mb-4">
                    Этап {item.step}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          КОМАНДА ВРАЧЕЙ (без выдуманных ФИО, стажа и фейковых регалий)
          ========================================================= */}
      <section id="doctors" className="py-20 lg:py-28 bg-white border-t border-slate-200/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-12 lg:mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs font-semibold text-[#0284C7]">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Профильные специалисты</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-4">
              Команда врачей по ключевым направлениям
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5">
              Каждый этап лечения ведёт профильный врач соответствующей специализации.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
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
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  <TiltCard
                    maxTilt={5}
                    className="h-full rounded-[28px] bg-[#F4F7FA]/75 hover:bg-white border border-slate-200/80 hover:border-[#0284C7]/35 shadow-swiss-card p-6"
                  >
                    <div>
                      {/* Аккуратный слот под фото специалиста */}
                      <div className="relative rounded-2xl bg-gradient-to-br from-white via-[#F4F7FA] to-sky-50 border border-dashed border-slate-300/85 p-5 mb-5 flex items-center justify-between">
                        <div className="w-13 h-13 rounded-2xl bg-med-gradient text-white flex items-center justify-center shadow-med-glow">
                          <UserRound className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-slate-600">
                          {hasRealExperience ? doc.experience : 'Фото врача'}
                        </span>
                      </div>

                      {doc.badge && (
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488] bg-teal-50 px-2.5 py-1 rounded-lg mb-3">
                          <span>{doc.badge}</span>
                        </div>
                      )}

                      <h3 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                        {doc.role}
                      </h3>

                      {hasRealDoctorName ? (
                        <p className="text-sm font-semibold text-[#0284C7] mt-1">{doc.name}</p>
                      ) : (
                        <p className="text-xs font-medium text-slate-400 mt-1">
                          {doc.placeholder || 'Имя врача (добавим фото и стаж)'}
                        </p>
                      )}

                      <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                        {doc.specialization}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70">
                      <a
                        href={docWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                      >
                        <span>Записаться к специалисту</span>
                        <ArrowUpRight className="w-4 h-4" />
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
          FAQ АККОРДЕОН (AnimatePresence) + КАРТОЧКА КОНТАКТОВ
          ========================================================= */}
      <section id="faq" className="py-20 lg:py-28 bg-[#F4F7FA] border-t border-slate-200/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Левая колонка: Аккордеон FAQ */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0284C7]">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Частые вопросы</span>
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-4 mb-8">
                Ответы на главные вопросы перед визитом
              </h2>

              <div className="space-y-3.5">
                {config.faq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'bg-white border-[#0284C7]/35 shadow-swiss-card'
                          : 'bg-white/80 border-slate-200/80 hover:bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                      >
                        <span className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                          {item.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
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
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">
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

            {/* Правая колонка: Карточка контактов */}
            <motion.div
              id="contacts"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-[32px] bg-white border border-slate-200/90 shadow-swiss p-7 sm:p-9 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-200/45 blur-2xl"
                />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs font-semibold text-[#0F172A]">
                      <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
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
                    <h3 className="font-display font-extrabold text-2xl text-[#0F172A]">
                      «{config.name}»
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Свяжитесь с нами в WhatsApp или по телефону для выбора удобного времени
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0284C7] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium">
                          Адрес клиники ({config.city})
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5">
                          {config.address}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0D9488] shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium">График приёма</div>
                        <div className="text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5">
                          {config.hours}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#F4F7FA] border border-slate-200/80 flex items-center justify-center text-[#0284C7] shrink-0">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium">Телефон для связи</div>
                        <a
                          href={telHref}
                          className="text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#0284C7] transition-colors mt-0.5 inline-block"
                        >
                          {config.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Стильная векторная схема локации */}
                  <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-4 relative overflow-hidden">
                    <svg
                      className="w-full h-24 text-slate-200/80"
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
                      <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur border border-sky-100 shadow-swiss-card max-w-full">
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
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-med-gradient text-white font-semibold text-base shadow-med-glow hover:opacity-95 active:scale-[0.99] transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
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
      <footer className="bg-white border-t border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-med-gradient text-white flex items-center justify-center">
              <ToothLogo className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm text-slate-500">
              © {new Date().getFullYear()} Стоматологическая клиника «
              <span className="font-semibold text-[#0F172A]">{config.name}</span>» • г.{' '}
              {config.city}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F7FA] border border-slate-200/80 text-xs sm:text-sm text-slate-600">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>
              Концепт разработан специально для{' '}
              <strong className="font-semibold text-[#0F172A]">«{config.name}»</strong>
            </span>
          </div>
        </div>
      </footer>

      {/* =========================================================
          ПЛАВАЮЩАЯ КНОПКА WHATSAPP В УГЛУ ЭКРАНА
          ========================================================= */}
      <motion.a
        href={mainWaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Быстрая запись в WhatsApp"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-med-gradient text-white font-semibold text-sm shadow-med-glow border border-white/25"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-90" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981] ring-2 ring-white" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp онлайн</span>
      </motion.a>
    </>
  );
}
