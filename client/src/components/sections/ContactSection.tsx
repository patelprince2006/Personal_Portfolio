import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  PhoneCall,
  MapPin,
  Send,
  Copy,
  Check,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui3d/SocialIcons';
import { toast } from 'sonner';
import { profileData } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';
import MagneticButton from '@/components/ui3d/MagneticButton';

interface FormState {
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

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${profileData.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _subject: `Portfolio Inquiry: ${form.subject.trim()}`,
            message: form.message.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      toast.success('Message sent! Thank you for reaching out.');
    } catch {
      toast.error('Direct form delivery could not complete. Opening your email client as fallback.');
      window.location.href = buildMailtoHref();
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      toast.success('Email address copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error('Unable to copy email');
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-xs font-mono tracking-wider text-cyan-300 uppercase mb-4">
            <Mail className="w-3.5 h-3.5" />
            Let&apos;s Connect
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            Get In Touch
          </h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base">
            I am always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <TiltCard3D glowColor="cyan" maxTilt={5} className="p-5">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-white truncate block group-hover:text-cyan-300 transition-colors">
                      {profileData.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </TiltCard3D>

            <TiltCard3D glowColor="purple" maxTilt={5} className="p-5">
              <a href={profileData.phoneHref} className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-400/25 text-purple-300 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                    Phone
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {profileData.phone}
                  </span>
                </div>
              </a>
            </TiltCard3D>

            <TiltCard3D glowColor="blue" maxTilt={5} className="p-5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {profileData.locationShort}
                  </span>
                </div>
              </div>
            </TiltCard3D>

            {/* Social Cards */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-[#0b1120]/75 backdrop-blur-xl hover:border-cyan-400/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-5 h-5 text-cyan-300" />
                  <span className="text-sm font-semibold text-white">GitHub</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-[#0b1120]/75 backdrop-blur-xl hover:border-cyan-400/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-5 h-5 text-cyan-300" />
                  <span className="text-sm font-semibold text-white">LinkedIn</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300" />
              </a>
            </div>
          </motion.div>

          {/* Right Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <TiltCard3D glowColor="cyan" maxTilt={3} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Prince Patel"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_24px_rgba(6,182,212,0.35)] hover:shadow-[0_0_32px_rgba(6,182,212,0.55)] disabled:opacity-60 transition-all"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </MagneticButton>

                  {submitted && (
                    <span className="text-xs font-mono text-emerald-400">
                      Delivered! I&apos;ll get back to you soon.
                    </span>
                  )}
                </div>
              </form>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
