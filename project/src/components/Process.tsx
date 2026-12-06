import { ClipboardList, Factory, Truck } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Замер и проект',
    text: 'Проводим точный замер и разрабатываем проект будущей мебели с учетом особенностей вашего пространства.'
  },
  {
    icon: Factory,
    title: 'Производство',
    text: 'Изготавливаем детали на высокоточных станках с ЧПУ и контролируем качество каждого фасада',
  },
  {
    icon: Truck,
    title: 'Доставка и чистый монтаж',
    text: 'Аккуратно привозим, собираем мебель на объекте и убираем за собой весь строительный мусор.',
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-600">
            Как мы работаем
          </p>
          <h2 className="text-3xl font-semibold text-stone-900 sm:text-4xl">Этапы работы</h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="text-4xl font-semibold text-stone-200">
                  0{i + 1}
                </span>
                <span className="inline-flex rounded-xl bg-stone-950 p-3.5 text-amber-500">
                  <step.icon size={22} strokeWidth={1.75} />
                </span>
              </div>
              <h3 className="text-lg font-semibold text-stone-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
