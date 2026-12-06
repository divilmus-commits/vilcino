import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

type Photo = { src: string; alt: string };

type Project = {
  title: string;
  description: string;
  photos: Photo[];
};

const projects: Project[] = [
  {
    title: 'Кухня-гостиная в студию',
    description:
      'Двухцветная кухня в потолок с матовыми белыми и горчичными фасадами без ручек, интегрированной подсветкой и продолжением антресолей в зону ТВ.',
    photos: [
      {
        src: '/image-14-08-23-09-51.jpeg',
        alt: 'Кухня-гостиная в студию с белыми и горчичными фасадами',
      },
      {
        src: '/image-14-08-23-09-51-1.jpeg',
        alt: 'Кухня-гостиная в студию — общий вид интерьера',
      },
    ],
  },
  {
    title: 'Встроенная мебель для гостиной',
    description:
      'Лаконичная система хранения в светлых тонах с деревянной столешницей, ТВ-зоной и мягкой подсветкой. Мебель точно встроена в архитектуру комнаты.',
    photos: [
      {
        src: '/IMG_0929.jpeg',
        alt: 'Встроенная мебель в гостиной с видом на город',
      },
      {
        src: '/IMG_4252.jpeg',
        alt: 'Белая ТВ-зона с деревянной столешницей',
      },
    ],
  },
  {
    title: 'Белая кухня с деревянной столешницей',
    description:
      'Кухня до потолка с белыми фасадами без ручек, встроенной техникой, рабочей подсветкой и теплой столешницей под натуральное дерево.',
    photos: [
      {
        src: '/IMG_8268.jpeg',
        alt: 'Белая кухня до потолка с деревянной столешницей и подсветкой',
      },
      {
        src: '/IMG_8265.jpeg',
        alt: 'Белая кухня с деревянной столешницей и обеденной зоной',
      },
    ],
  },
  {
    title: 'Шкаф с нишей под кровать',
    description:
      'Эргономичная система хранения во всю стену в спокойном сером цвете с антресолями над спальным местом и аккуратной нишей для кровати.',
    photos: [
      {
        src: '/IMG_8267.jpeg',
        alt: 'Встроенный шкаф с нишей под кровать в спальне',
      },
      {
        src: '/IMG_8266.jpeg',
        alt: 'Встроенный шкаф во всю стену в спальне',
      },
    ],
  },
];

function Lightbox({
  photos,
  index,
  title,
  onClose,
  onPrev,
  onNext,
}: {
  photos: Photo[];
  index: number;
  title: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
        onClick={onClose}
        aria-label="Закрыть"
      >
        <X size={22} />
      </button>
      {photos.length > 1 && (
        <>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Предыдущее фото"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Следующее фото"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <figure className="max-h-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={photos[index].src}
          alt={photos[index].alt}
          className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
        />
        <figcaption className="mt-3 text-center text-sm text-white/70">
          {title} — {index + 1} / {photos.length}
        </figcaption>
      </figure>
    </div>
  );
}

export default function Portfolio() {
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openLightbox = (projectIdx: number, photoIdx: number) => {
    setOpenProject(projectIdx);
    setPhotoIndex(photoIdx);
  };

  const closeLightbox = () => setOpenProject(null);
  const project = openProject !== null ? projects[openProject] : null;

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-600">
            Портфолио
          </p>
          <h2 className="text-3xl font-semibold text-stone-900 sm:text-4xl">Наши работы</h2>
          <p className="mt-4 text-stone-600">
            Реальные проекты: нажмите на фото, чтобы рассмотреть детали в полном размере.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, pi) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow duration-300 hover:shadow-xl"
            >
              <button
                className="relative block aspect-[4/3] w-full overflow-hidden"
                onClick={() => openLightbox(pi, 0)}
                aria-label={`Открыть фото проекта: ${p.title}`}
              >
                <img
                  src={p.photos[0].src}
                  alt={p.photos[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-stone-950/60 p-2.5 text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                  <Expand size={16} />
                </span>
                {p.photos.length > 1 && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-stone-950/60 px-3 py-1 text-xs text-white backdrop-blur">
                    {p.photos.length} фото
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-stone-900">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
                  {p.description}
                </p>
                {p.photos.length > 1 && (
                  <div className="mt-5 flex gap-2">
                    {p.photos.slice(1).map((ph, idx) => (
                      <button
                        key={ph.src}
                        className="h-16 w-20 overflow-hidden rounded-lg border border-stone-200 transition-opacity hover:opacity-80"
                        onClick={() => openLightbox(pi, idx + 1)}
                        aria-label={`Фото ${idx + 2} проекта: ${p.title}`}
                      >
                        <img
                          src={ph.src}
                          alt={ph.alt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {project && (
        <Lightbox
          photos={project.photos}
          index={photoIndex}
          title={project.title}
          onClose={closeLightbox}
          onPrev={() =>
            setPhotoIndex((i) => (i - 1 + project.photos.length) % project.photos.length)
          }
          onNext={() => setPhotoIndex((i) => (i + 1) % project.photos.length)}
        />
      )}
    </section>
  );
}
