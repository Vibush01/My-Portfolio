import { useState } from 'react';
import {
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';
import { useData } from '../../context/DataContext';
import CornerDots from '../CornerDots';

export default function Contact() {
  const { data } = useData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const general = data?.general;
  const hasGeneral = Boolean(general);

  const contactHeading = general?.contactHeading || 'Say hello';
  const contactSubtext =
    general?.contactSubtext ||
    "Full-stack systems, product engineering, or something interesting you're building — I'm happy to talk.";

  const contactPhone = hasGeneral
    ? general.contactPhone ?? ''
    : '+91 7018235639';
  const contactEmail = hasGeneral
    ? general.contactEmail ?? data?.hero?.email ?? ''
    : data?.hero?.email || 'vibush01@gmail.com';
  const githubUrl = hasGeneral
    ? general.githubUrl ?? data?.hero?.github ?? ''
    : data?.hero?.github || 'https://github.com/Vibush01';
  const linkedinUrl = hasGeneral
    ? general.linkedinUrl ?? data?.hero?.linkedin ?? ''
    : data?.hero?.linkedin || 'https://linkedin.com/in/vibush01';
  const twitterUrl = hasGeneral
    ? general.twitterUrl ?? ''
    : 'https://twitter.com/vibush01';
  const whatsappUrl = hasGeneral
    ? general.whatsappUrl ?? ''
    : 'https://wa.me/917018235639';

  const socials = [
    githubUrl && { label: 'GitHub', href: githubUrl, icon: SiGithub, external: true },
    linkedinUrl && { label: 'LinkedIn', href: linkedinUrl, icon: SiLinkedin, external: true },
    twitterUrl && { label: 'Twitter', href: twitterUrl, icon: SiX, external: true },
    whatsappUrl && { label: 'WhatsApp', href: whatsappUrl, icon: MessageSquare, external: true },
    contactEmail && {
      label: 'Email',
      href: `mailto:${contactEmail}`,
      icon: Mail,
      external: false,
    },
    contactPhone && {
      label: contactPhone,
      href: `tel:${contactPhone.replace(/[\s-]/g, '')}`,
      icon: Phone,
      external: false,
    },
  ].filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '16f6357b-f2f2-4c33-ac7b-3241fe825235',
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'New Contact Form Submission',
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="border-t border-border pt-8">
      <h2 className="font-mono text-2xl font-bold tracking-tight mb-3 text-fg">
        {contactHeading}
      </h2>
      <p className="text-muted text-sm leading-relaxed mb-6 max-w-xl">
        {contactSubtext}
      </p>

      <div className="flex flex-wrap gap-2.5 mb-8">
        {socials.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-fg hover:border-dim transition-colors"
            >
              <Icon size={15} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>

      <div className="relative border border-dashed border-border bg-surface/40 p-5 sm:p-6">
        <CornerDots />
        <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
          {'// SEND A MESSAGE'}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Your Email"
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors"
            />
          </div>

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject (Optional)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            placeholder="Your Message"
            className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity disabled:opacity-50 cursor-pointer ${
                status === 'success'
                  ? 'bg-emerald-600 text-white'
                  : status === 'error'
                    ? 'bg-red-600 text-white'
                    : 'bg-fg text-bg hover:opacity-85'
              }`}
            >
              <Send size={14} />
              {status === 'sending'
                ? 'Sending...'
                : status === 'success'
                  ? 'Message Sent'
                  : status === 'error'
                    ? 'Failed — Try Again'
                    : 'Send Message'}
            </button>
            <span className="font-mono text-[0.7rem] text-dim">
              Direct inbox · {contactEmail}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
