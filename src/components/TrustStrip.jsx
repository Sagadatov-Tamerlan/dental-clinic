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
      label: 'Пациентов прошли лечение',
    });
  }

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
    <section className="py-6 sm:py-12 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* На смартфоне — компактная сетка 2x2 (grid-cols-2 gap-3) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.07 },
            },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {cards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="rounded-2xl sm:rounded-3xl bg-[#F4F7FA] border border-slate-200/75 p-4 sm:p-7 min-w-0"
              >
                <div className="flex items-center justify-between gap-1.5 mb-3 sm:mb-4">
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-slate-200/70 truncate">
                    {item.badge || `0${idx + 1}`}
                  </span>
                </div>

                {item.type === 'counter' ? (
                  <div className="font-display font-extrabold text-xl sm:text-3xl text-[#0F172A] tracking-tight">
                    <AnimatedCounter
                      value={item.value}
                      decimals={item.decimals}
                      prefix={item.prefix || ''}
                      suffix={item.suffix || ''}
                    />
                  </div>
                ) : (
                  <div className="font-display font-extrabold text-base sm:text-2xl text-[#0F172A] tracking-tight leading-snug break-words">
                    {item.title}
                  </div>
                )}

                <p className="text-[11px] sm:text-sm text-slate-600 font-medium mt-1.5 sm:mt-2 leading-snug">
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
