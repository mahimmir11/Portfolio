import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import { PROFILE } from '../data/profile';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company_website: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const lastSubmittedSignature = useRef('');

  // Auto-dismiss success confirmation after 10 seconds
  useEffect(() => {
    if (status !== 'success') return;
    const timer = setTimeout(() => {
      setStatus('idle');
      setFeedback('');
    }, 10000);
    return () => clearTimeout(timer);
  }, [status]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
      setShowMailtoFallback(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Please resolve the highlighted input fields before sending.');
      setShowMailtoFallback(false);
      return;
    }

    const signature = `${form.name.trim()}|${form.email.trim()}|${form.subject.trim()}|${form.message.trim()}`;
    if (signature === lastSubmittedSignature.current) {
      setStatus('error');
      setFeedback('Duplicate submission blocked: this exact message was already sent.');
      setShowMailtoFallback(false);
      return;
    }

    setStatus('loading');
    setFeedback('');
    setShowMailtoFallback(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          company_website: form.company_website,
        }),
      });

      let data = null;
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = await response.json();
      }

      if (!response.ok || !data?.ok) {
        if (response.status === 503 || response.status === 404 || response.status >= 500) {
          setShowMailtoFallback(true);
        }
        throw new Error(
          data?.error ||
            'Email delivery API is unavailable or unconfigured (check RESEND_API_KEY).'
        );
      }

      lastSubmittedSignature.current = signature;
      setStatus('success');
      setFeedback(`Message transmitted to ${PROFILE.socials.email}. Thank you for reaching out.`);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus('error');
      if (!err?.message?.includes('Duplicate')) {
        setShowMailtoFallback(true);
      }
      setFeedback(
        err?.message ||
          'Unable to send message automatically right now. You can send directly via your email app below.'
      );
    }
  };

  const { socials } = PROFILE;
  const mailtoHref = `mailto:${socials.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#0D100B]/40 pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-9.5rem)]"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="CONTACT // LET'S BUILD SOMETHING"
          title="Establish Direct Connection"
          subtitle="Available for full-time software engineering roles, internships, and select freelance builds."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <HudFrame className="p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="text-[#C6F36B]">COMMS // CHANNELS</span>
                <span className="flex items-center gap-2 text-[#93958E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
                  OPEN
                </span>
              </div>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                      LOCATION
                    </div>
                    <div className="mt-0.5 text-sm text-[#F5F5F0]">{PROFILE.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${socials.email}`}
                      className="mt-0.5 inline-block break-all text-sm text-[#F5F5F0] underline-offset-4 transition-colors hover:text-[#C6F36B] hover:underline"
                    >
                      {socials.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                      PHONE
                    </div>
                    <a
                      href={`tel:${socials.phoneRaw}`}
                      className="mt-0.5 inline-block font-mono text-sm text-[#F5F5F0] underline-offset-4 transition-colors hover:text-[#C6F36B] hover:underline"
                    >
                      {socials.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Github className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                      GITHUB
                    </div>
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-sm text-[#F5F5F0] underline-offset-4 transition-colors hover:text-[#C6F36B] hover:underline"
                    >
                      {socials.githubHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                      LINKEDIN
                    </div>
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-sm text-[#F5F5F0] underline-offset-4 transition-colors hover:text-[#C6F36B] hover:underline"
                    >
                      {socials.linkedinHandle}
                    </a>
                  </div>
                </div>
              </div>
            </HudFrame>
          </motion.div>

          {/* Right: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <HudFrame className="bg-[#080907]/90 p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company_website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] tracking-[0.14em] uppercase text-[#93958E]"
                    >
                      NAME <span className="text-[#C6F36B]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full border border-white/[0.12] bg-[#0D100B] px-3.5 py-3 text-sm text-[#F5F5F0] placeholder-[#93958E]/50 transition-colors focus:border-[#C6F36B] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.14em] uppercase text-[#93958E]"
                    >
                      EMAIL <span className="text-[#C6F36B]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full border border-white/[0.12] bg-[#0D100B] px-3.5 py-3 text-sm text-[#F5F5F0] placeholder-[#93958E]/50 transition-colors focus:border-[#C6F36B] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] uppercase text-[#93958E]"
                  >
                    SUBJECT <span className="text-[#C6F36B]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Role, project inquiry, or collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full border border-white/[0.12] bg-[#0D100B] px-3.5 py-3 text-sm text-[#F5F5F0] placeholder-[#93958E]/50 transition-colors focus:border-[#C6F36B] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 font-mono text-[11px] text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] uppercase text-[#93958E]"
                  >
                    MESSAGE <span className="text-[#C6F36B]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about the opportunity or project..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-y border border-white/[0.12] bg-[#0D100B] px-3.5 py-3 text-sm text-[#F5F5F0] placeholder-[#93958E]/50 transition-colors focus:border-[#C6F36B] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-[11px] text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <AnimatePresence>
                  {status === 'success' && feedback && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-2.5 border border-[#C6F36B]/40 bg-[#C6F36B]/10 p-3.5 font-mono text-xs text-[#C6F36B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {status === 'error' && feedback && (
                  <div
                    role="alert"
                    className="space-y-3 border border-red-500/40 bg-red-500/10 p-3.5 font-mono text-xs text-red-300"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                    {showMailtoFallback && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 border border-[#C6F36B]/50 bg-[#080907] px-3 py-2 text-[11px] uppercase text-[#C6F36B] transition-colors hover:bg-[#C6F36B]/10"
                      >
                        <span>SEND VIA EMAIL APP ({socials.email})</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-col items-stretch justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <span className="break-all font-mono text-[10px] tracking-[0.12em] uppercase text-[#93958E]">
                    RECIPIENT // {socials.email}
                  </span>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center justify-center gap-2.5 rounded-[2px] bg-[#C6F36B] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#080907] transition-all hover:bg-[#d5f88d] hover:shadow-[0_0_24px_rgba(198,243,107,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>TRANSMITTING...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </HudFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
