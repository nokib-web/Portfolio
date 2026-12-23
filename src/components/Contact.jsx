import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import Swal from 'sweetalert2';
import emailjs from '@emailjs/browser';
import { IDENTITY } from '../data/siteContent';

const EMAILJS_SERVICE_ID = 'service_wiecqoh';
const EMAILJS_TEMPLATE_ID = 'template_pd5vc1f';
const EMAILJS_PUBLIC_KEY = 'GS5FlBE6Yq_LGd1va';

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setFormError('Please fill out your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setStatus('loading');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          message,
          to_name: IDENTITY.shortName,
          reply_to: email,
        },
        EMAILJS_PUBLIC_KEY
      );
      Swal.fire({
        icon: 'success',
        title: 'Message sent',
        text: "Thank you for reaching out. I'll reply soon.",
        confirmButtonColor: '#2563EB',
      });
      form.reset();
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Unable to send right now',
        text: `Please email me directly at ${IDENTITY.email}.`,
        confirmButtonColor: '#2563EB',
      });
    } finally {
      setStatus('idle');
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 className="heading-section text-[var(--text)]">
            Let&rsquo;s build something meaningful.
          </h2>
          <p className="mt-3 text-[16px] text-[var(--text-secondary)] leading-[1.7]">
            Open to discussing software products, business collaborations, consulting, or new
            opportunities.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="flex items-center gap-3.5 text-[15px] text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] shrink-0">
                <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="break-all font-medium">{IDENTITY.email}</span>
            </a>

            <a
              href={IDENTITY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 text-[15px] text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] shrink-0">
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="font-medium">WhatsApp</span>
            </a>

            <div className="flex items-center gap-3.5 text-[15px] text-[var(--text-secondary)]">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] shrink-0">
                <MapPin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span>{IDENTITY.location}</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5 shadow-soft"
        >
          {formError && (
            <p
              role="alert"
              className="text-[14px] text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl px-4 py-3"
            >
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-[13px] font-medium text-[var(--text)] mb-1.5">
                Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[15px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[13px] font-medium text-[var(--text)] mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                autoComplete="email"
                required
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[15px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-medium text-[var(--text)] mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="w-full p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[15px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none resize-y transition-colors"
              placeholder="Tell me about your project or idea..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex items-center justify-center min-h-[46px] px-7 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-medium transition-colors disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
