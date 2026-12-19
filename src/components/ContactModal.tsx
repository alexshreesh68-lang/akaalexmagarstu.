import { useState } from 'react';
import { Check, Copy, Globe, Mail, X } from 'lucide-react';
import { OWNER_BRAND } from '../data/slidesData';
import {
  ContactFormErrors,
  validateContactForm,
} from '../utils/presentation';

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_BRAND.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm({ name, email, message });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[32px] border border-white/30 bg-[#050507] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#6677ff] mb-1">
              {OWNER_BRAND.fullName}
            </p>
            <h2
              id="contact-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white"
            >
              Connect With Us
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Direct contact details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-5 border-b border-white/10">
          <div className="rounded-[18px] border border-white/15 bg-black px-4 py-3 flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#6677ff] shrink-0" />
            <span className="text-sm font-medium text-white truncate">
              {OWNER_BRAND.website}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-[18px] border border-white/15 bg-black px-4 py-3 flex items-center justify-between gap-2 text-left hover:border-[#0019ff] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[#6677ff] shrink-0" />
              <span className="text-sm font-medium text-white truncate">
                {OWNER_BRAND.email}
              </span>
            </span>
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <Copy className="w-4 h-4 text-white/60 shrink-0" />
            )}
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#0019ff] flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white m-0">Message Sent</h3>
              <p className="text-sm text-white/75 mt-2 m-0 max-w-sm">
                Thank you, {name.trim()}. Your message for {OWNER_BRAND.fullName} has been recorded.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 rounded-full bg-[#0019ff] px-8 py-3 text-sm font-bold text-white hover:bg-[#1e35ff] transition-colors cursor-pointer min-h-[44px]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-sm font-medium text-white/90">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-white/20 bg-black px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0019ff] transition-colors"
              />
              {errors.name && (
                <p className="text-xs text-rose-400 m-0">{errors.name}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-sm font-medium text-white/90">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-xl border border-white/20 bg-black px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0019ff] transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-rose-400 m-0">{errors.email}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-medium text-white/90">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about guitar, piano, tabla, or studio sessions..."
                className="rounded-xl border border-white/20 bg-black px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0019ff] transition-colors resize-none"
              />
              {errors.message && (
                <p className="text-xs text-rose-400 m-0">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer min-h-[44px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0019ff] px-7 py-2.5 text-sm font-bold text-white hover:bg-[#1e35ff] transition-colors cursor-pointer min-h-[44px]"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
