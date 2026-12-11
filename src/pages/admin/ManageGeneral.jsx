import { useState, useEffect } from 'react';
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

function ManageGeneral() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    bio: '',
    location: '',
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
      setFormData({
        bio:
          data.general?.bio ||
          "I'm a passionate Full Stack Developer with expertise in building scalable web applications \nusing modern technologies like React 19, TypeScript, Hono, and the MERN stack.\n\nWith experience at HeadStart, Bluestock Fintech, and Agami Technologies, I've developed \nhigh-performance dashboards, real-time systems, secure authentication flows, and enterprise \nloan management systems. I love solving complex problems and creating intuitive user experiences.\n\nWhen I'm not coding, you'll find me exploring new technologies and writing technical blog \nposts.",
        location: data.general?.location || 'India',
        contactEmail: data.general?.contactEmail || 'vibush01@gmail.com',
        contactPhone: data.general?.contactPhone || '+91 7018235639',
        linkedinUrl: data.general?.linkedinUrl || 'https://linkedin.com/in/vibush01',
        githubUrl: data.general?.githubUrl || 'https://github.com/Vibush01',
        twitterUrl: data.general?.twitterUrl || 'https://twitter.com/vibush01',
        whatsappUrl: data.general?.whatsappUrl || 'https://wa.me/917018235639',
        footerText:
          data.general?.footerText ||
          'Full Stack Developer with expertise in React, TypeScript, and the MERN stack. I build scalable web applications with a focus on performance and user experience.',
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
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
        </AdminCard>

        <AdminCard>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-4">
            Contact &amp; Location
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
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
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Base Location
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
