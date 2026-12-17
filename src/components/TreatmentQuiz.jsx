import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wand2,
  Zap,
  ShieldPlus,
  Crown,
  Sparkles,
  Smile,
  CalendarDays,
  CreditCard,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config';

const QUIZ_ICONS = {
  Zap,
  ShieldPlus,
  Crown,
  Sparkles,
  Smile,
};

const STEPS_META = [
  { step: 1, title: '1. Что беспокоит' },
  { step: 2, title: '2. Срочность' },
  { step: 3, title: '3. Оплата и запись' },
];

export default function TreatmentQuiz({ config }) {
  const concerns = config.quiz?.concerns || [];
  const urgencyList = config.quiz?.urgency || [];
  const paymentsList = config.quiz?.payments || [];

  const [step, setStep] = useState(1);
  const [concern, setConcern] = useState(concerns[1] || concerns[0]);
  const [urgency, setUrgency] = useState(urgencyList[1] || urgencyList[0]);
  const [payment, setPayment] = useState(paymentsList[0]);

  const quizWaMessage = `Здравствуйте! Заполнил(а) подбор визита на сайте «${config.name}»:
• Что беспокоит: ${concern?.label}
• Когда удобно: ${urgency?.label}
• Удобный формат оплаты: ${payment?.label}
Подскажите, пожалуйста, стоимость и свободное время для записи.`;

  const quizWaUrl = buildWhatsAppUrl(config.whatsapp, quizWaMessage);

  return (
    <section id="calculator" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[34px] bg-gradient-to-b from-[#F4F7FA] to-white border border-slate-200/90 shadow-swiss p-6 sm:p-10 lg:p-12"
        >
          {/* Шапка квиза */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/75">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-100 text-xs font-semibold text-[#0284C7] shadow-xs">
                <Wand2 className="w-3.5 h-3.5" />
                <span>Интерактивный подбор визита</span>
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight mt-3.5">
                Узнайте ориентировочный план лечения за 30 секунд
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Отметьте задачу, желаемое время и формат оплаты — мы сразу покажем нужного специалиста и подготовим заявку в WhatsApp.
              </p>
            </div>

            {/* Переключатель шагов со скользящей подложкой layoutId */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs self-start">
              {STEPS_META.map((item) => {
                const isActive = step === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setStep(item.step)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="quizStepActivePill"
                        transition={{ type: 'spring', stiffness: 390, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-med-gradient shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Тело квиза: слева вопросы, справа сводка */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 pt-8 items-start">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="space-y-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Шаг 1 из 3 • Что вас беспокоит?
                    </div>
                    {concerns.map((item) => {
                      const Icon = QUIZ_ICONS[item.icon] || Sparkles;
                      const selected = concern?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setConcern(item);
                            setTimeout(() => setStep(2), 180);
                          }}
                          className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                            selected
                              ? 'bg-white border-[#0284C7] shadow-swiss-card ring-2 ring-[#0284C7]/15'
                              : 'bg-white/80 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                              selected
                                ? 'bg-med-gradient text-white shadow-med-glow'
                                : 'bg-[#F4F7FA] text-[#0284C7]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-display font-bold text-base text-[#0F172A]">
                                {item.label}
                              </span>
                              <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#F4F7FA] text-[#0284C7]">
                                {item.priceHint}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                              {item.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="space-y-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-[#0284C7]" />
                      <span>Шаг 2 из 3 • Когда вам удобнее подойти?</span>
                    </div>
                    {urgencyList.map((item) => {
                      const selected = urgency?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setUrgency(item);
                            setTimeout(() => setStep(3), 180);
                          }}
                          className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                            selected
                              ? 'bg-white border-[#0284C7] shadow-swiss-card ring-2 ring-[#0284C7]/15'
                              : 'bg-white/80 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="font-display font-bold text-base text-[#0F172A]">
                              {item.label}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1">{item.desc}</p>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              selected ? 'border-[#0284C7] bg-[#0284C7]' : 'border-slate-300'
                            }`}
                          >
                            {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="space-y-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#0D9488]" />
                      <span>Шаг 3 из 3 • Удобный формат оплаты</span>
                    </div>
                    {paymentsList.map((item) => {
                      const selected = payment?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPayment(item)}
                          className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                            selected
                              ? 'bg-white border-[#0284C7] shadow-swiss-card ring-2 ring-[#0284C7]/15'
                              : 'bg-white/80 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display font-bold text-base text-[#0F172A]">
                                {item.label}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">{item.desc}</p>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                              selected ? 'border-[#0284C7] bg-[#0284C7]' : 'border-slate-300'
                            }`}
                          >
                            {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Навигация Назад / Далее */}
              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    step === 1
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-600 hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Назад</span>
                </button>

                {step < 3 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(3, s + 1))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-slate-800 transition-all"
                  >
                    <span>Следующий шаг</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Правая зона (5 колонок): Сводка заявки + отправка в WhatsApp */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-sky-100 shadow-swiss p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    Сводка вашего запроса
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Шаг {step} / 3
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-400">Задача:</span>
                    <span className="font-semibold text-[#0F172A] text-right">
                      {concern?.label}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-400">Специалист:</span>
                    <span className="font-semibold text-[#0F172A] text-right">
                      {concern?.doctor}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-400">Срочность:</span>
                    <span className="font-semibold text-[#0F172A] text-right">
                      {urgency?.label}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-slate-400">Оплата:</span>
                    <span className="font-semibold text-[#0D9488] text-right">
                      {payment?.label}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-4 text-xs text-slate-600 leading-relaxed">
                  На первичном осмотре врач проведёт диагностику и составит{' '}
                  <strong className="text-[#0F172A]">точный план лечения со сметой</strong> до начала процедур.
                </div>

                <a
                  href={quizWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-med-gradient text-white font-semibold text-sm sm:text-base shadow-med-glow hover:opacity-95 active:scale-[0.99] transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Отправить заявку в WhatsApp</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>Готовый текст запроса подставится автоматически</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
