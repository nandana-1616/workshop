import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { GlowCard } from '../components/ui/GlowCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  isEmailJsConfigured,
  isPlaceholderEmail,
  portfolioConfig,
} from '../config/portfolio';
import { socialLinks } from '../data/socialLinks';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; text: string }
  | { status: 'needs-config'; text: string }
  | { status: 'error'; text: string };

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { contact, person } = portfolioConfig;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    if (!isEmailJsConfigured()) {
      setSubmitState({
        status: 'needs-config',
        text: 'EmailJS credentials are not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env to send directly.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      await emailjs.send(
        contact.emailJs.serviceId,
        contact.emailJs.templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          reply_to: values.email.trim(),
        },
        contact.emailJs.publicKey
      );

      setSubmitState({
        status: 'success',
        text: 'Thank you for reaching out! Your message has been sent successfully.',
      });
      setValues(initialValues);
      setErrors({});
    } catch (err) {
      console.error('EmailJS submission error:', err);
      setSubmitState({
        status: 'error',
        text: 'Unable to send your message right now. Please try again later or connect via GitHub/LinkedIn.',
      });
    }
  };

  const hasCustomEmail = !isPlaceholderEmail(contact.social.email);

  const mailtoHref = `mailto:${contact.social.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Nandana,\n\n${values.message}\n\nBest regards,\n${values.name} (${values.email})`
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 // Contact Experience"
          title={contact.heading}
          subtitle={contact.description}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <GlowCard className="p-6 sm:p-7" hoverLift={false}>
              <h3 className="font-display text-lg font-bold text-[#F5F3FF]">
                Digital Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Open to internships, creative collaborations, and technical
                opportunities.
              </p>

              <div className="mt-6 space-y-3">
                <motion.a
                  whileHover={{ x: 3 }}
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101014]/75 px-4 py-3.5 text-sm transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#C4B5FD]" />
                    <span className="text-[#F5F3FF]">
                      github.com/{person.githubUsername}
                    </span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </motion.a>

                <motion.a
                  whileHover={{ x: 3 }}
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#5B8CFF]/35 bg-[#5B8CFF]/10 px-4 py-3.5 text-sm transition-colors hover:border-[#5B8CFF]/75 hover:bg-[#5B8CFF]/20"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#5B8CFF]" />
                    <span className="text-[#F5F3FF]">LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C4B5FD]" />
                </motion.a>

                {hasCustomEmail ? (
                  <motion.a
                    whileHover={{ x: 3 }}
                    href={`mailto:${contact.social.email}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101014]/75 px-4 py-3.5 text-sm transition-colors hover:border-[#8B5CF6]/50"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-[#C4B5FD]" />
                      <span className="text-[#F5F3FF]">
                        {contact.social.email}
                      </span>
                    </span>
                    <span className="text-xs text-slate-400">Email</span>
                  </motion.a>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-[#101014]/50 px-4 py-3.5 text-xs text-slate-400">
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-slate-500" />
                      <span>
                        Email configurable in{' '}
                        <code className="text-[#C4B5FD]">
                          src/config/portfolio.ts
                        </code>
                      </span>
                    </span>
                  </div>
                )}
              </div>
            </GlowCard>
          </div>

          {/* EmailJS Form */}
          <div className="lg:col-span-7">
            <GlowCard className="p-6 sm:p-8" hoverLift={false}>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-white/10 bg-[#101014]/90 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-white/10 bg-[#101014]/90 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="What would you like to build or discuss?"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-xl border border-white/10 bg-[#101014]/90 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#101014]/90 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{submitState.text}</span>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{submitState.text}</span>
                  </div>
                )}

                {submitState.status === 'needs-config' && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-[#5B8CFF]/40 bg-[#5B8CFF]/10 p-4 text-sm text-slate-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#5B8CFF]" />
                      <span>{submitState.text}</span>
                    </div>
                    {hasCustomEmail && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#5B8CFF]/45 bg-[#5B8CFF]/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5B8CFF]/30"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                  </div>
                )}

                <MagneticButton>
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5F3FF] px-6 py-3.5 text-sm font-bold text-[#101014] shadow-lg shadow-[#8B5CF6]/20 transition-colors hover:bg-[#C4B5FD] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitState.status === 'submitting'
                        ? 'Sending...'
                        : 'Send Message'}
                    </span>
                  </button>
                </MagneticButton>
              </form>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
