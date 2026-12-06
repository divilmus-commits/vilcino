import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/image-14-08-23-09-51.jpeg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-stone-950/30" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80">
            Кухни · Шкафы · Гардеробные
          </p>
          <h1 className="text-4xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
            Архитектурная корпусная мебель на&nbsp;заказ с&nbsp;точностью до&nbsp;миллиметра
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Проектируем и производим кухни в потолок, встроенные шкафы и гардеробные в
            современном минимализме. Идеальная геометрия фасадов без лишних деталей.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-sm font-semibold text-stone-950 transition-all duration-200 hover:bg-amber-400"
            >
              Оставить заявку на замер
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5"
            >
              Смотреть работы
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
