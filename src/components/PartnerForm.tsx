import { useState } from 'react';
import { submitLead, type LeadType } from '@/lib/supabase';
import { leadTypeLabels } from '@/data/extendedContent';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FieldDef {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'file';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  half?: boolean;
}

interface PartnerFormProps {
  leadType: LeadType;
  title: string;
  subtitle: string;
  fields: FieldDef[];
  successTitle?: string;
  successMessage?: string;
  ctaLabel?: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function PartnerForm({
  leadType,
  title,
  subtitle,
  fields,
  successTitle = 'Thank you. Our team will review your submission and get back to you.',
  successMessage = 'We appreciate your interest in partnering with 22Yards.',
  ctaLabel = 'Submit Enquiry',
}: PartnerFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const data: Record<string, unknown> = {};
    fd.forEach((value, key) => {
      if (value instanceof File) {
        data[key] = value.name;
      } else {
        data[key] = value;
      }
    });

    const result = await submitLead(leadType, {
      name: String(data.name ?? ''),
      email: String(data.email ?? ''),
      phone: String(data.phone ?? ''),
      company: String(data.company ?? ''),
      message: String(data.message ?? ''),
      ...data,
    });

    if (result.success) {
      setStatus('success');
      formEl.reset();
    } else {
      setStatus('error');
      setErrorMsg(result.error ?? 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="reveal-fade flex flex-col items-center justify-center py-16 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-forest-50">
          <CheckCircle2 className="h-10 w-10 text-forest-600" strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 font-display text-2xl font-medium text-ink-900">{successTitle}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-600">{successMessage}</p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-premium mt-6 inline-flex items-center gap-2 rounded-full border border-ink-200 px-6 py-3 text-sm font-medium text-ink-700 transition-colors hover:bg-sand-100"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="reveal-right rounded-3xl border border-ink-100 bg-white p-8 shadow-sm lg:p-10">
      <h3 className="font-display text-2xl font-medium text-ink-900">{title}</h3>
      <p className="mt-2 text-sm text-ink-500">{subtitle}</p>

      {status === 'error' && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-clay-200 bg-clay-50 px-4 py-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-clay-600" />
          <p className="text-sm text-clay-800">{errorMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            if (field.type === 'textarea') {
              return (
                <div key={field.name} className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    {field.label}{field.required && <span className="text-clay-500"> *</span>}
                  </label>
                  <textarea
                    name={field.name}
                    rows={4}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
                  />
                </div>
              );
            }
            if (field.type === 'select') {
              return (
                <div key={field.name} className={field.half ? '' : 'sm:col-span-2'}>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    {field.label}{field.required && <span className="text-clay-500"> *</span>}
                  </label>
                  <select
                    name={field.name}
                    required={field.required}
                    defaultValue=""
                    className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
                  >
                    <option value="" disabled>Select an option</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              );
            }
            if (field.type === 'file') {
              return (
                <div key={field.name} className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    {field.label}{field.required && <span className="text-clay-500"> *</span>}
                  </label>
                  <input
                    type="file"
                    name={field.name}
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 file:mr-4 file:rounded-full file:border-0 file:bg-forest-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-forest-700 hover:file:bg-forest-100 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
                  />
                  <p className="mt-1.5 text-xs text-ink-400">Upload photos or documents (images, PDF, DOC).</p>
                </div>
              );
            }
            return (
              <div key={field.name} className={field.half ? '' : 'sm:col-span-2'}>
                <label className="mb-1.5 block text-sm font-medium text-ink-700">
                  {field.label}{field.required && <span className="text-clay-500"> *</span>}
                </label>
                <input
                  type={field.type ?? 'text'}
                  name={field.name}
                  required={field.required}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-ink-200 bg-sand-50 px-4 py-3 text-sm text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
                />
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-premium group inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-medium text-sand-50 transition-all hover:bg-forest-800 disabled:opacity-60 sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              {ctaLabel}
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>

        <p className="text-xs text-ink-400">
          By submitting, you agree to be contacted by the 22Yards team regarding your enquiry.
          This submission will be routed to our {leadTypeLabels[leadType]} team.
        </p>
      </form>
    </div>
  );
}
