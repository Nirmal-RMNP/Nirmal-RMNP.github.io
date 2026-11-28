import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const INQUIRY_TOPICS = [
  'Internship / Training',
  'Automation / IoT Project',
  'Nimata Holdings',
  'General Inquiry',
] as const;

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export function ContactInquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>('Internship / Training');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedDraft, setSubmittedDraft] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
    whatsappHref: string;
  } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name or organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so Nirmal can reply.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please add a brief message (at least 10 characters).');
      return;
    }

    setErrorMsg(null);
    const subject = `[${topic}] Inquiry from ${trimmedName}`;
    const body = `Hi Nirmal,\n\nName / Organization: ${trimmedName}\nReply Email: ${trimmedEmail}\nTopic: ${topic}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const whatsappHref = `https://wa.me/94761672735?text=${encodeURIComponent(body)}`;

    setSubmittedDraft({ subject, body, mailtoHref, whatsappHref });
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(`${submittedDraft.subject}\n\n${submittedDraft.body}`);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleReset = () => {
    setSubmittedDraft(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrorMsg(null);
  };

  return (
    <SpotlightCard className="liquid-glass rounded-[24px] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-400/15 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tech text-xs text-[#67e8f9]">Quick Message Dispatch</p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#eef3fb]">
            Send an engineering or partnership inquiry.
          </h3>
        </div>
        <p className="text-xs text-[#94a3b8]">Direct to Email or WhatsApp · Zero signup</p>
      </div>

      {submittedDraft ? (
        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-[#67e8f9]/30 bg-[#0b1324]/80 p-5">
            <p className="font-display text-base font-bold text-[#eef3fb]">
              Your inquiry draft is ready to send.
            </p>
            <p className="mt-1 text-xs text-[#aab7ca]">
              Choose your preferred channel below to deliver this message directly to Nirmal.
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-400/15 bg-[#080d19] p-4 font-mono-tech text-xs leading-relaxed text-[#cbd5e1]">
              {submittedDraft.body}
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={submittedDraft.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-cta inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#07111e] transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={submittedDraft.mailtoHref}
              className="liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9] hover:text-[#67e8f9] whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Email App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyDraft}
              className="liquid-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[#eef3fb] hover:border-[#67e8f9] whitespace-nowrap shrink-0"
            >
              {copiedDraft ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
                  <span>Copied Draft</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-[#94a3b8] hover:text-[#eef3fb] whitespace-nowrap shrink-0"
            >
              Write Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <span className="block text-xs font-medium text-[#cbd5e1]">Inquiry Topic</span>
            <div
              role="radiogroup"
              aria-label="Select inquiry topic"
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {INQUIRY_TOPICS.map((item) => {
                const isSelected = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setTopic(item)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'border border-[#67e8f9]/70 bg-[#67e8f9]/15 text-[#67e8f9]'
                        : 'border border-slate-400/15 bg-[#080d19]/60 text-[#aab7ca] hover:border-slate-300/30 hover:text-[#eef3fb]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#cbd5e1]">
                Your Name or Organization
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Kasun Perera · Automation Lead"
                className="mt-2 min-h-[46px] w-full rounded-xl border border-slate-400/20 bg-[#080d19]/80 px-4 py-2.5 text-sm text-[#eef3fb] placeholder:text-[#64748b] focus:border-[#67e8f9] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#cbd5e1]">
                Reply Email Address
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-2 min-h-[46px] w-full rounded-xl border border-slate-400/20 bg-[#080d19]/80 px-4 py-2.5 text-sm text-[#eef3fb] placeholder:text-[#64748b] focus:border-[#67e8f9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inquiry-message" className="block text-xs font-medium text-[#cbd5e1]">
              Message Details
            </label>
            <textarea
              id="inquiry-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the internship role, automation scope, or collaboration timeline..."
              className="mt-2 w-full resize-y rounded-xl border border-slate-400/20 bg-[#080d19]/80 px-4 py-3 text-sm text-[#eef3fb] placeholder:text-[#64748b] focus:border-[#67e8f9] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-amber-300">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="liquid-glass-cta inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-[#07111e] transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Prepare &amp; Send Message</span>
            </button>

            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#67e8f9] hover:underline whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Or chat instantly on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </form>
      )}
    </SpotlightCard>
  );
}
