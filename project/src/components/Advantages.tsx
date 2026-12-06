import { Ruler, MousePointerClick, BadgeCheck } from 'lucide-react';

const items = [
  {
    icon: Ruler,
    title: 'Монтаж под потолок без зазоров',
    text: 'Учитываем неровности стен и потолков на этапе замера, чтобы мебель выглядела как единое целое со стеной.',
  },
  {
    icon: MousePointerClick,
    title: 'Минимализм и эргономика',
    text: 'Используем системы открывания без ручек (профили Gola, push-to-open) и продумываем внутреннее наполнение под ваши привычки.',
  },
  {
    icon: BadgeCheck,
    title: 'Материалы и фурнитура под ваш проект',
    text: 'Подбираем материалы под ваш интерьер, используем качественную кромку и надежные доводчики с плавным ходом.'
  },
];

export default function Advantages() {
  return (
    <section id="advantages" className="bg-stone-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-600">
            Преимущества
          </p>
          <h2 className="text-3xl font-semibold text-stone-900 sm:text-4xl">
            Почему выбирают VILCINO
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-stone-200 bg-white p-8 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="mb-6 inline-flex rounded-xl bg-amber-500/10 p-3.5 text-amber-600">
                <item.icon size={26} strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
