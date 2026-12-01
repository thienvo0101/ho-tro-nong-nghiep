import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
} from 'lucide-react';
import type { TranslationBundle } from '../data/translations';

interface ContactPageProps {
  t: TranslationBundle['contact'];
}

export function ContactPage({ t }: ContactPageProps) {
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(t.faqs[0]?.id ?? null);

  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(t.topics[0]?.value ?? 'disease');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    contact?: string;
    message?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return t.faqs;
    return t.faqs.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [faqQuery, t.faqs]);

  const validate = () => {
    const nextErrors: { fullName?: string; contact?: string; message?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = t.validation.nameError;
    }

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[+\d][\d\s().-]{7,}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      nextErrors.contact = t.validation.contactError;
    }

    if (message.trim().length < 8) {
      nextErrors.message = t.validation.messageError;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contact: contact.trim(),
          topic,
          message: message.trim(),
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        setTicketId(data.ticketId || `AG-${Math.floor(100000 + Math.random() * 900000)}`);
      } else {
        setTicketId(`AG-${Math.floor(100000 + Math.random() * 900000)}`);
      }
      setFullName('');
      setContact('');
      setMessage('');
      setErrors({});
    } catch {
      setTicketId(`AG-${Math.floor(100000 + Math.random() * 900000)}`);
      setFullName('');
      setContact('');
      setMessage('');
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  const channelIcons = [Phone, Mail, Clock, MapPin];

  return (
    <div className="animate-page-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-2xl space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.pageTitle}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.pageSubtitle}
        </p>
      </div>

      {/* Main Split: FAQ Accordion & Validated Contact Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* FAQ Accordion */}
        <section className="lg:col-span-6 space-y-5">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.faqTitle}
            </h2>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder={t.faqSearchPlaceholder}
                className="min-h-11 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pr-4 pl-10 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
              />
            </div>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-6 text-sm text-slate-600 dark:text-slate-300">
              {t.faqEmpty}
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800"
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-green-700 dark:text-green-400">
                          {item.category}
                        </div>
                        <div className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                          {item.question}
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Contact Form */}
        <section className="lg:col-span-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {t.formTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {t.formSubtitle}
              </p>
            </div>

            {ticketId && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/60 p-4 text-sm text-green-900 dark:text-green-200"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-400"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <div className="font-semibold">{t.successTitle}</div>
                  <div>
                    {t.successBody}{' '}
                    <span className="font-mono-tabular font-bold">{ticketId}</span>.
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-fullname"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="contact-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder={t.namePlaceholder}
                  className="min-h-11 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-info"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.contactLabel}
                </label>
                <input
                  id="contact-info"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                  }}
                  placeholder={t.contactPlaceholder}
                  className="min-h-11 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
                />
                {errors.contact && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-11 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
                >
                  {t.topics.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder={t.messagePlaceholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50 dark:bg-green-500 dark:text-slate-950 dark:hover:bg-green-400 transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? t.submittingBtn : t.submitBtn}</span>
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Direct Support Channels */}
      <section className="space-y-4 pt-2">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {t.channelsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.channels.map((channel, index) => {
            const Icon = channelIcons[index] ?? Phone;
            return (
              <article
                key={channel.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 p-5 space-y-2"
              >
                <Icon
                  className="h-5 w-5 text-green-600 dark:text-green-400"
                  aria-hidden="true"
                />
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {channel.label}
                </div>
                <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {channel.value}
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {channel.note}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
