import React from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  Award,
  Users,
  ShieldCheck,
  FileCheck2,
  CreditCard,
  HeartHandshake,
} from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';

const FACT_ICONS = {
  FileCheck2,
  CreditCard,
  ShieldCheck,
  HeartHandshake,
};

const isProvided = (val) => val !== null && val !== undefined && val !== '';

export default function TrustStrip({ config }) {
  // 1. Собираем только РЕАЛЬНО заданные счётчики из config.js (без фейков)
  const realCounters = [];

  if (isProvided(config.rating)) {
    realCounters.push({
      type: 'counter',
      icon: Star,
      iconBg: 'bg-amber-50 text-amber-500',
      badge: '2ГИС',
      value: config.rating,
      decimals: 1,
      suffix: ' ★',
      label: isProvided(config.reviewsCount)
        ? `Рейтинг в 2ГИС (${config.reviewsCount}+ отзывов)`
        : 'Подтверждённый рейтинг в 2ГИС',
    });
  }

  if (isProvided(config.yearsActive)) {
    realCounters.push({
      type: 'counter',
      icon: Award,
      iconBg: 'bg-sky-50 text-[#0284C7]',
      badge: 'Опыт',
      value: config.yearsActive,
      decimals: 0,
      suffix: '+ лет',
      label: 'Клинической работы и практики',
    });
  }

  if (isProvided(config.patientsCount)) {
    realCounters.push({
      type: 'counter',
      icon: Users,
      iconBg: 'bg-teal-50 text-[#0D9488]',
      badge: 'Доверие',
      value: config.patientsCount,
      decimals: 0,
      suffix: '+',
      label: 'Пациентов прошли лечение у нас',
    });
  }

  // 2. Оставшиеся слоты до 4 карточек заполняем честными универсальными фактами о сервисе
  const fallbacks = (config.fallbackTrustFacts || []).map((fact) => ({
    type: 'fact',
    icon: FACT_ICONS[fact.icon] || ShieldCheck,
    iconBg: 'bg-sky-50 text-[#0284C7]',
    badge: fact.badge,
    title: fact.title,
    label: fact.label,
  }));

  const cards = [...realCounters, ...fallbacks].slice(0, 4);

  return (
    <section className="py-8 sm:py-12 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {cards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="rounded-3xl bg-[#F4F7FA] border border-slate-200/75 p-6 sm:p-7 hover:bg-white hover:shadow-swiss-card transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200/70">
                    {item.badge || `0${idx + 1}`}
                  </span>
                </div>

                {item.type === 'counter' ? (
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
                    <AnimatedCounter
                      value={item.value}
                      decimals={item.decimals}
                      prefix={item.prefix || ''}
                      suffix={item.suffix || ''}
                    />
                  </div>
                ) : (
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] tracking-tight">
                    {item.title}
                  </div>
                )}

                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 leading-relaxed">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
