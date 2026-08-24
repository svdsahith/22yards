import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { subscribeNewsletter } from '@/lib/supabase';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Newsletter() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const result = await subscribeNewsletter(name, email);
    if (result.success) {
      setStatus('success');
      setName('');
      setEmail('');
    } else {
      setStatus('error');
      setErrorMsg(result.error ?? 'Unable to subscribe. Please try again.');
    }
  };

  return (
    <section className="bg-ink-950 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <div className="reveal-fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-sand-300/20 bg-sand-300/10 px-4 py-2 text-xs font-medium tracking-wide-ish uppercase text-sand-200">
            <Mail className="h-3.5 w-3.5" />
            The 22Yards Perspective
          </span>
        </div>
        <h2 className="reveal-text mt-6 font-display text-3xl font-medium text-sand-50 sm:text-4xl lg:text-5xl text-balance">
          Stay Close to the Perspective
        </h2>
        <p className="reveal-blur mt-5 text-base leading-relaxed text-sand-100/60" style={{ transitionDelay: '0.15s' }}>
          Receive our latest insights on emerging hospitality destinations, development
          philosophy, and India's hospitality growth story.
        </p>

        {status === 'success' ? (
          <div className="reveal mt-10 flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-800">
              <CheckCircle2 className="h-8 w-8 text-forest-300" strokeWidth={1.5} />
            </div>
            <p className="mt-4 font-display text-xl text-sand-50">You're subscribed.</p>
            <p className="mt-2 text-sm text-sand-100/60">Watch your inbox for the next edition of The 22Yards Perspective.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-md">
            <div className="flex flex-col gap-4 sm:flex-row">
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="flex-1 rounded-full border border-sand-400/20 bg-white/5 px-5 py-3.5 text-sm text-sand-50 outline-none transition-all duration-200 placeholder:text-sand-100/40 focus:border-sand-300/50 focus:bg-white/10"
              />
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Your email"
                className="flex-1 rounded-full border border-sand-400/20 bg-white/5 px-5 py-3.5 text-sm text-sand-50 outline-none transition-all duration-200 placeholder:text-sand-100/40 focus:border-sand-300/50 focus:bg-white/10"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-premium group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sand-300 px-7 py-3.5 text-sm font-medium text-ink-950 transition-all hover:bg-sand-200 disabled:opacity-60 sm:w-auto"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Subscribing...
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
            {status === 'error' && (
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-clay-300">
                <AlertCircle className="h-4 w-4" />
                {errorMsg}
              </div>
            )}
            <p className="mt-4 text-xs text-sand-100/40">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
