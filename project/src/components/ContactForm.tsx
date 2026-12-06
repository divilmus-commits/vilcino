import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 1 || trimmedName.length > 100) {
      setErrorMessage('Пожалуйста, укажите имя (до 100 символов).');
      setStatus('error');
      return;
    }
    if (trimmedContact.length < 5 || trimmedContact.length > 200) {
      setErrorMessage('Укажите телефон или ник в мессенджере (минимум 5 символов).');
      setStatus('error');
      return;
    }

    const { error } = await supabase
      .from('leads')
      .insert({ name: trimmedName, contact: trimmedContact });

    if (error) {
      setErrorMessage(
        'Не удалось отправить заявку. Попробуйте еще раз или позвоните нам напрямую.'
      );
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-stone-950 py-20 lg:py-28">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/6580395/pexels-photo-6580395.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 to-stone-950" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Обсудим ваш будущий интерьер?
          </h2>
          <p className="mt-4 text-white/70">
            Оставьте имя и контакт — договоримся о замере. Или свяжитесь с нами напрямую удобным способом.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-10">
          {status === 'success' ? (
            <div className="py-6 text-center">
              <CheckCircle2 size={48} className="mx-auto text-amber-500" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-semibold text-white">Заявка отправлена</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Спасибо, {name.trim()}! Мы свяжемся с вами, чтобы договориться о замере.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
              <div>
                <label htmlFor="lead-name" className="mb-2 block text-sm text-white/80">
                  Имя
                </label>
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Как к вам обращаться"
                  maxLength={100}
                  className="w-full rounded-xl border border-white/15 bg-stone-900/60 px-4 py-3.5 text-white placeholder-white/40 outline-none transition-colors focus:border-amber-500"
                />
              </div>
              <div>
                <label htmlFor="lead-contact" className="mb-2 block text-sm text-white/80">
                  Телефон или Telegram
                </label>
                <input
                  id="lead-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="8 (999) 825-13-17 или ник в Telegram"
                  maxLength={200}
                  className="w-full rounded-xl border border-white/15 bg-stone-900/60 px-4 py-3.5 text-white placeholder-white/40 outline-none transition-colors focus:border-amber-500"
                />
              </div>

              {status === 'error' && errorMessage && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-sm font-semibold text-stone-950 transition-colors duration-200 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    Отправляем…
                    <Loader2 size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Оставить заявку на замер
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-white/40">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </p>
            </form>
          )}
        </div>

        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-sm font-medium text-white">Или свяжитесь с нами напрямую</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <a
              href="tel:+79998251317"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/80 transition-colors hover:border-amber-500/60 hover:text-white"
            >
              <Phone size={16} className="text-amber-500" />
              Позвонить
            </a>
            <a
              href="https://t.me/+79998251317"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/80 transition-colors hover:border-amber-500/60 hover:text-white"
            >
              <Send size={16} className="text-amber-500" />
              Telegram
            </a>
            <a
              href="mailto:vilcino@ya.ru"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/80 transition-colors hover:border-amber-500/60 hover:text-white"
            >
              <Mail size={16} className="text-amber-500" />
              vilcino@ya.ru
            </a>
          </div>
          <p className="mt-4 text-xs text-white/45">Телефон и Telegram: 8 (999) 825-13-17</p>
        </div>
      </div>
    </section>
  );
}
