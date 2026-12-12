'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, ArrowUpLeft, BadgeCheck } from 'lucide-react';
import { ButtonLink } from '@/app/components/ui/Button';
import { SplitText } from '@/app/components/ui/effects/SplitText';
import { Aurora } from '@/app/components/ui/effects/Aurora';

const stats = [
  { value: '۱۲+', label: 'سال تجربه تخصصی' },
  { value: '۳۰۰+', label: 'کسب‌وکار همراه' },
  { value: '۹۸٪', label: 'رضایت کارفرمایان' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-[68px] text-white">
      <Aurora />
      <div className="pointer-events-none absolute inset-0 ledger-grid opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[12.5px] font-semibold text-brand-200 backdrop-blur"
          >
            <BadgeCheck className="h-4 w-4 text-brand-300" aria-hidden="true" />
            مشاور مالی، حسابداری و مالیاتی حرفه‌ای
          </motion.div>

          <h1 className="mt-6 text-balance text-[30px] font-black leading-[1.4] sm:text-[42px] sm:leading-[1.3] lg:text-[52px] lg:leading-[1.28]">
            <SplitText text="با اطمینان تصمیم بگیرید؛" />
            <br />
            <span className="text-brand-300">
              <SplitText text="با دانش مالی رشد کنید." delay={0.35} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-7 max-w-xl text-[15px] leading-9 text-white/70 sm:text-base"
          >
            از خدمات تخصصی حسابداری و امور مالیاتی تا آموزش حرفه‌ای و جذب نیروی متخصص؛ همراه مطمئن کسب‌وکار شما در مسیر رشد مالی.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <ButtonLink href="/consultation" variant="on-dark" size="lg" fullWidthOnMobile>
              درخواست مشاوره رایگان
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/services"
              size="lg"
              className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
              variant="ghost"
              fullWidthOnMobile
            >
              مشاهده خدمات
            </ButtonLink>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-black text-white sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-[12px] leading-5 text-white/50">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-[560px]">
            <div className="img-frame relative aspect-[5/6] overflow-hidden rounded-[36px] border border-white/10 shadow-hero sm:aspect-[4/5]">
              <Image
                src="/images/hero.webp"
                alt="سارا صباغیان، مدرس و مشاور حسابداری"
                fill
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover object-[center_25%]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
            </div>


            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.25 }}
              className="absolute -left-3 top-8 flex items-center gap-3 rounded-[20px] border border-white/12 bg-white/95 px-4 py-3 shadow-hero sm:left-[-30px]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-navy-900">گزارش‌های قابل اتکا</p>
                <p className="text-[11px] text-ink-500">مطابق استانداردها</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.35 }}
              className="absolute -right-2 -bottom-12 flex items-center gap-3 rounded-[20px] border border-white/12 bg-navy-900/85 px-5 py-3.5 shadow-hero backdrop-blur-xl sm:right-[-20px]"
            >
              <Users className="h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
              <div>
                <p className="text-[17px] font-bold leading-7 text-white">سارا صباغیان</p>
                <p className="text-[12px] leading-5 text-white/60">مدرس و مشاور حسابداری، مدرس دوره نقشه راه</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
