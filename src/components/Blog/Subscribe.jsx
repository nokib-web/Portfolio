import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_wiecqoh';
const EMAILJS_TEMPLATE_ID = 'template_pd5vc1f';
const EMAILJS_PUBLIC_KEY = 'GS5FlBE6Yq_LGd1va';

export default function Subscribe() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { subscriber_email: email, to_name: 'Nokib', reply_to: email },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
    }
  };

  return (
    <section className="mt-16 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10 text-center">
      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] mb-4">
        <Mail className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="heading-card text-[var(--text)]">Stay in the loop</h3>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
        Get notified when new articles on software engineering, ventures, and ideas are published.
      </p>

      {status === 'success' ? (
        <div className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-5 h-5" />
          <span>You&rsquo;re subscribed. Thank you for reading.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <label htmlFor="subscribe-email" className="sr-only">Email address</label>
          <input
            id="subscribe-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            disabled={status === 'loading'}
            className="flex-1 min-h-[44px] px-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[14px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === 'loading' || !email}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[14px] font-medium transition-colors disabled:opacity-60 shrink-0"
          >
            <span>{status === 'loading' ? 'Sending…' : 'Subscribe'}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-3 text-[13px] text-red-600 dark:text-red-400">{errorMsg}</p>
      )}
    </section>
  );
}
