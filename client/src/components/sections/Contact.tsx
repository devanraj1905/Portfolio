import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';
import { submitContactMessage } from '../../services/contactService';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../utils/validation';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SpotlightCard } from '../ui/SpotlightCard';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please fix the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');
    setErrors({});

    try {
      const response = await submitContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      if (!response.success) {
        setStatus('error');
        setFeedbackMessage(response.message);
        if (response.errors) {
          setErrors(response.errors);
        }
        return;
      }

      setStatus('success');
      setFeedbackMessage(response.message);
      setValues(INITIAL_VALUES);
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending your message. Please try again or email directly.'
      );
    }
  };

  return (
    <section id="contact" className="overflow-x-clip bg-[#0B0F0D] py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal variant="curtain">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              05 · Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Contact
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Open to full-stack developer roles, internships, and collaborative engineering projects.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clickable Contact Information */}
          <ScrollReveal variant="slide-left" className="lg:col-span-5" delayMs={70}>
            <SpotlightCard className="p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {PORTFOLIO_PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{PORTFOLIO_PROFILE.role}</p>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="group -mx-2 flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-medium text-zinc-400">Email</span>
                      <span className="text-sm font-medium text-zinc-100 group-hover:text-emerald-300">
                        {PORTFOLIO_PROFILE.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={PORTFOLIO_PROFILE.phoneHref}
                    className="group -mx-2 flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-medium text-zinc-400">Phone</span>
                      <span className="font-mono text-sm font-medium tabular-nums text-zinc-100 group-hover:text-emerald-300">
                        {PORTFOLIO_PROFILE.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <div className="-mx-2 flex items-start gap-3 p-2">
                    <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-medium text-zinc-400">Location</span>
                      <span className="text-sm font-medium text-zinc-100">
                        {PORTFOLIO_PROFILE.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={PORTFOLIO_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    download={PORTFOLIO_PROFILE.resumeDownloadName}
                    className="btn-surface inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>

                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-subtle inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-subtle inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right Column: Validated Contact Form */}
          <ScrollReveal variant="slide-right" className="lg:col-span-7" delayMs={140}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#101613] p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Messages are validated and saved directly to the portfolio backend.
              </p>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-emerald-100">Message Sent</p>
                    <p className="mt-0.5 text-emerald-200/90">{feedbackMessage}</p>
                  </div>
                </div>
              )}

              {status === 'error' && feedbackMessage && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-rose-100">Could Not Send Message</p>
                    <p className="mt-0.5 text-rose-200/90">{feedbackMessage}</p>
                  </div>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`mt-1.5 block w-full rounded-xl border bg-[#080B0A] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-emerald-400 ${
                      errors.name ? 'border-rose-500' : 'border-white/15 hover:border-white/30'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`mt-1.5 block w-full rounded-xl border bg-[#080B0A] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-emerald-400 ${
                      errors.email ? 'border-rose-500' : 'border-white/15 hover:border-white/30'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-zinc-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder="Role inquiry or project discussion"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`mt-1.5 block w-full rounded-xl border bg-[#080B0A] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-emerald-400 ${
                    errors.subject ? 'border-rose-500' : 'border-white/15 hover:border-white/30'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`mt-1.5 block w-full resize-y rounded-xl border bg-[#080B0A] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-emerald-400 ${
                    errors.message ? 'border-rose-500' : 'border-white/15 hover:border-white/30'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-accent inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
