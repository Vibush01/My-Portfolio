import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { uploadToCloudinary } from '../../utils/uploadFile';
import {
  AdminCard,
  AdminPageHeader,
  AdminStatusBanner,
  adminBtnPrimaryClass,
  adminInputClass,
  adminTextareaClass,
} from '../../components/admin/AdminPrimitives';

function ManageHero() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [formData, setFormData] = useState({
    name: '',
    roles: '',
    currently: '',
    bio: '',
    email: '',
    github: '',
    linkedin: '',
    resumeUrl: '',
    profileImageUrl: '',
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (data && data.hero) {
      setFormData((prev) => ({ ...prev, ...data.hero }));
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, setFile) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot save changes.' });
      return;
    }

    setStatus({
      type: 'loading',
      message: 'Saving changes and uploading files (this may take a moment)...',
    });

    const updatedData = { ...formData };

    try {
      if (resumeFile) {
        updatedData.resumeUrl = await uploadToCloudinary(resumeFile);
      }
      if (profileImageFile) {
        updatedData.profileImageUrl = await uploadToCloudinary(profileImageFile);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'File upload failed: ' + err.message });
      return;
    }

    const result = await updateData('hero', updatedData);

    if (result.success) {
      setStatus({ type: 'success', message: 'Hero & Bio updated successfully!' });
      setResumeFile(null);
      setProfileImageFile(null);
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    } else {
      setStatus({ type: 'error', message: result.error || 'Failed to save data.' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="HERO"
        title="Manage Hero & Bio"
        description="Update your main landing page content, roles, and uploaded assets."
      />

      <AdminStatusBanner status={status} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <AdminCard dashed>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-5">
            Personal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={adminInputClass}
                required
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Contact Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={adminInputClass}
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Roles (Comma separated for typing effect)
              </label>
              <input
                type="text"
                name="roles"
                value={formData.roles}
                onChange={handleChange}
                className={adminInputClass}
                required
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Currently (SPEC card — optional, defaults to latest company)
              </label>
              <input
                type="text"
                name="currently"
                value={formData.currently || ''}
                onChange={handleChange}
                placeholder="e.g. HeadStart or Open to work"
                className={adminInputClass}
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-muted mb-2">
              Short Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              className={`${adminTextareaClass} resize-none`}
              required
            />
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-5">
            Social Links
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                LinkedIn URL
              </label>
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                className={adminInputClass}
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-5">
            Assets (Cloudinary Uploads)
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Upload New Resume (PDF)
                {formData.resumeUrl && (
                  <span className="text-emerald-400 ml-2">(Uploaded)</span>
                )}
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => handleFileChange(e, setResumeFile)}
                className={`${adminInputClass} file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-border file:text-xs file:font-mono file:bg-surface file:text-fg hover:file:border-accent`}
              />
              <p className="font-mono text-[0.68rem] text-dim mt-2">
                Leave empty to keep existing resume.
              </p>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Upload Profile Image (PNG/JPG/WEBP)
                {formData.profileImageUrl && (
                  <span className="text-emerald-400 ml-2">(Uploaded)</span>
                )}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, setProfileImageFile)}
                className={`${adminInputClass} file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-border file:text-xs file:font-mono file:bg-surface file:text-fg hover:file:border-accent`}
              />
              <p className="font-mono text-[0.68rem] text-dim mt-2">
                Leave empty to keep existing image.
              </p>
            </div>
          </div>
        </AdminCard>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={status.type === 'loading' || isGuest}
            className={adminBtnPrimaryClass}
          >
            {isGuest
              ? 'Disabled in Guest Mode'
              : status.type === 'loading'
                ? 'Saving...'
                : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ManageHero;
