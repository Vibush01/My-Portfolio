import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import {
  AdminCard,
  AdminPageHeader,
  AdminStatusBanner,
  adminBtnDangerClass,
  adminBtnPrimaryClass,
  adminInputClass,
  adminTextareaClass,
} from '../../components/admin/AdminPrimitives';

const DEFAULT_OUTSIDE_INTERESTS = [
  'System Design',
  'Technical Writing',
  'Open Source',
  'Product Thinking',
  'Space',
  'Technology',
  'Psychology',
  'History',
  'Fitness',
];

function ManageGeneral() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [newInterest, setNewInterest] = useState('');

  const [formData, setFormData] = useState({
    aboutTitle: '',
    bio: '',
    outsideTitle: '',
    outsideBio: '',
    outsideInterests: DEFAULT_OUTSIDE_INTERESTS,
    showOutsideSection: true,
    location: '',
    contactHeading: '',
    contactSubtext: '',
    contactEmail: '',
    contactPhone: '',
    linkedinUrl: '',
    githubUrl: '',
    twitterUrl: '',
    whatsappUrl: '',
    footerText: '',
  });

  useEffect(() => {
    if (data) {
      const g = data.general;
      setFormData({
        aboutTitle: g?.aboutTitle ?? 'A bit about me',
        bio:
          g?.bio ||
          "I'm a passionate Full Stack Developer with expertise in building scalable web applications \nusing modern technologies like React 19, TypeScript, Hono, and the MERN stack.\n\nWith experience at HeadStart, Bluestock Fintech, and Agami Technologies, I've developed \nhigh-performance dashboards, real-time systems, secure authentication flows, and enterprise \nloan management systems. I love solving complex problems and creating intuitive user experiences.\n\nWhen I'm not coding, you'll find me exploring new technologies and writing technical blog \nposts.",
        outsideTitle: g?.outsideTitle ?? 'Outside the code',
        outsideBio:
          g?.outsideBio ??
          'My curiosity goes in a few directions beyond software engineering. I enjoy exploring system design, product thinking, space and technology, psychology, history, and fitness. Always happy to dive deep into how things work.',
        outsideInterests: Array.isArray(g?.outsideInterests)
          ? g.outsideInterests
          : DEFAULT_OUTSIDE_INTERESTS,
        showOutsideSection: g?.showOutsideSection ?? true,
        location: g?.location ?? 'India',
        contactHeading: g?.contactHeading ?? 'Say hello',
        contactSubtext:
          g?.contactSubtext ??
          "Full-stack systems, product engineering, or something interesting you're building — I'm happy to talk.",
        contactEmail: g?.contactEmail ?? 'vibush01@gmail.com',
        contactPhone: g?.contactPhone ?? '+91 7018235639',
        linkedinUrl: g?.linkedinUrl ?? 'https://linkedin.com/in/vibush01',
        githubUrl: g?.githubUrl ?? 'https://github.com/Vibush01',
        twitterUrl: g?.twitterUrl ?? 'https://twitter.com/vibush01',
        whatsappUrl: g?.whatsappUrl ?? 'https://wa.me/917018235639',
        footerText:
          g?.footerText ??
          'Full Stack Developer with expertise in React, TypeScript, and the MERN stack. I build scalable web applications with a focus on performance and user experience.',
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAddInterest = () => {
    const trimmed = newInterest.trim();
    if (!trimmed) return;
    if (formData.outsideInterests.includes(trimmed)) {
      setNewInterest('');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      outsideInterests: [...prev.outsideInterests, trimmed],
    }));
    setNewInterest('');
  };

  const handleRemoveInterest = (index) => {
    setFormData((prev) => ({
      ...prev,
      outsideInterests: prev.outsideInterests.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot save changes.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Saving changes...' });
    const result = await updateData('general', formData);

    if (result.success) {
      setStatus({ type: 'success', message: 'General settings updated successfully!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }

    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleResetViews = async () => {
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot reset views.' });
      return;
    }
    if (confirm('Are you sure you want to reset profile views to 0?')) {
      setStatus({ type: 'loading', message: 'Resetting views...' });
      const result = await updateData('stats', { views: 0 });
      if (result.success) {
        setStatus({ type: 'success', message: 'Views reset to 0!' });
      } else {
        setStatus({ type: 'error', message: result.error });
      }
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="CONFIG"
        title="General Settings"
        description="Manage your about bio, location, contact info, and social links."
        action={
          <button
            type="button"
            onClick={handleResetViews}
            disabled={isGuest}
            className={adminBtnDangerClass}
          >
            Reset Profile Views
          </button>
        }
      />

      <AdminStatusBanner status={status} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <AdminCard dashed>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-4">
            About Me (Bio)
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                About Section Heading
              </label>
              <input
                type="text"
                name="aboutTitle"
                value={formData.aboutTitle}
                onChange={handleChange}
                placeholder="A bit about me"
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Who I Am (separate paragraphs with double line breaks)
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={6}
                className={adminTextareaClass}
                placeholder="I am a passionate Full Stack Developer..."
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg">
              Outside the Code (Interests)
            </h2>
            <label className="inline-flex items-center gap-2 text-xs font-mono text-muted cursor-pointer">
              <input
                type="checkbox"
                name="showOutsideSection"
                checked={formData.showOutsideSection}
                onChange={handleChange}
                className="w-4 h-4 accent-accent cursor-pointer"
              />
              Show on Homepage
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Section Heading
              </label>
              <input
                type="text"
                name="outsideTitle"
                value={formData.outsideTitle}
                onChange={handleChange}
                placeholder="Outside the code"
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Description
              </label>
              <textarea
                name="outsideBio"
                value={formData.outsideBio}
                onChange={handleChange}
                rows={3}
                className={adminTextareaClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Interests / Topics
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.outsideInterests.map((interest, idx) => (
                  <span
                    key={`${interest}-${idx}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs text-fg"
                  >
                    <span>{interest}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveInterest(idx)}
                      className="text-muted hover:text-red-500 transition-colors cursor-pointer"
                      aria-label={`Remove ${interest}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddInterest();
                    }
                  }}
                  placeholder="Add an interest (e.g. Space, Philosophy)..."
                  className={adminInputClass}
                />
                <button
                  type="button"
                  onClick={handleAddInterest}
                  className="px-4 py-2 rounded-lg bg-fg text-bg text-xs font-mono font-medium hover:opacity-85 shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} /> Add
                </button>
              </div>
            </div>
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-4">
            Contact Section &amp; Location
          </h2>
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Contact Heading
              </label>
              <input
                type="text"
                name="contactHeading"
                value={formData.contactHeading}
                onChange={handleChange}
                placeholder="Say hello"
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Base Location (SPEC &amp; Footer)
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="India"
                className={adminInputClass}
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="block font-mono text-xs text-muted mb-2">
              Contact Intro Text
            </label>
            <textarea
              name="contactSubtext"
              value={formData.contactSubtext}
              onChange={handleChange}
              rows={2}
              className={adminTextareaClass}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Contact Email
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Contact Phone
              </label>
              <input
                type="text"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className={adminInputClass}
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-4">
            Footer &amp; Social Links
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Footer Short Description
              </label>
              <input
                type="text"
                name="footerText"
                value={formData.footerText}
                onChange={handleChange}
                className={adminInputClass}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  name="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  GitHub URL
                </label>
                <input
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Twitter / X URL
                </label>
                <input
                  type="url"
                  name="twitterUrl"
                  value={formData.twitterUrl}
                  onChange={handleChange}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  WhatsApp URL
                </label>
                <input
                  type="url"
                  name="whatsappUrl"
                  value={formData.whatsappUrl}
                  onChange={handleChange}
                  className={adminInputClass}
                />
              </div>
            </div>
          </div>
        </AdminCard>

        <div className="flex justify-end">
          <button type="submit" disabled={isGuest} className={adminBtnPrimaryClass}>
            {isGuest
              ? 'Disabled (Guest)'
              : status.type === 'loading'
                ? 'Saving...'
                : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ManageGeneral;
