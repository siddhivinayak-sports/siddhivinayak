import { useState, FormEvent } from 'react';
import { Phone, Instagram, AlertCircle, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export default function ContactEnquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setNotice('Please fill in your name, phone number, and enquiry message.');
      return;
    }

    setNotice(
      `Direct online form submission is not currently connected. Please call ${SITE_CONFIG.phoneDisplay} or message us on Instagram (${SITE_CONFIG.instagramHandle}) with your enquiry.`
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label
          htmlFor="enquiry-name"
          className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
        >
          Your Name
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/65 focus:border-teal-deep focus:bg-cream-card focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-phone"
          className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
        >
          Phone Number
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98XXX XXXXX"
          className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/65 focus:border-teal-deep focus:bg-cream-card focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
        >
          Enquiry Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which sport or equipment category you are looking for..."
          className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/65 focus:border-teal-deep focus:bg-cream-card focus:outline-none transition-colors resize-none"
        />
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-2xl bg-peach-soft border border-peach p-4 flex items-start gap-3 text-sm text-teal-deep"
        >
          <AlertCircle className="w-5 h-5 text-teal-deep shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p>{notice}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-teal-deep/25 text-teal-deep text-xs font-bold uppercase tracking-wider hover:border-teal-deep transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Message on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-colors"
      >
        <Send className="w-4 h-4" />
        <span>Send Enquiry</span>
      </button>
    </form>
  );
}
