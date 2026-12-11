import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { uploadToCloudinary } from '../../utils/uploadFile';
import {
  AdminCard,
  AdminPageHeader,
  AdminStatusBanner,
  adminBtnDangerClass,
  adminBtnPrimaryClass,
  adminBtnSecondaryClass,
  adminInputClass,
  adminTextareaClass,
} from '../../components/admin/AdminPrimitives';

function ManageProjects() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (data && data.projects) setProjects(data.projects);
  }, [data]);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    status: '',
    description: '',
    image: '',
    gradientStart: '#3b82f6',
    gradientEnd: '#2563eb',
    tags: '',
    features: [''],
    deepDiveHeadline: '',
    deepDiveStepsTitle: '',
    deepDiveNotes: '',
    deepDiveCallout: '',
    github: '',
    live: '',
    featured: false,
  });

  const [imageFile, setImageFile] = useState(null);

  const handleEdit = (project) => {
    setEditingId(project.id);
    setFormData({
      ...project,
      status: project.status || '',
      github: project.github || '',
      live: project.live || '',
      image: project.image || '',
      deepDiveHeadline: project.deepDiveHeadline || '',
      deepDiveStepsTitle: project.deepDiveStepsTitle || '',
      deepDiveNotes: project.deepDiveNotes || '',
      deepDiveCallout: project.deepDiveCallout || '',
      gradientStart: project.gradient?.[0] || '#3b82f6',
      gradientEnd: project.gradient?.[1] || '#2563eb',
      tags: (project.tags || []).join(', '),
      features: project.features?.length ? [...project.features] : [''],
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: '',
      subtitle: '',
      status: '',
      description: '',
      image: '',
      gradientStart: '#3b82f6',
      gradientEnd: '#2563eb',
      tags: '',
      features: [''],
      deepDiveHeadline: '',
      deepDiveStepsTitle: '',
      deepDiveNotes: '',
      deepDiveCallout: '',
      github: '',
      live: '',
      featured: false,
    });
    setImageFile(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData((prev) => ({ ...prev, features: newFeatures }));
  };

  const addFeature = () => {
    setFormData((prev) => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      features: newFeatures.length ? newFeatures : [''],
    }));
  };

  const handleDelete = async (id) => {
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot delete entries.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Deleting...' });
    const newProjects = projects.filter((p) => p.id !== id);

    const result = await updateData('projects', newProjects);
    if (result.success) {
      setStatus({ type: 'success', message: 'Project deleted successfully!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleMove = async (index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === projects.length - 1)
    )
      return;

    setStatus({ type: 'loading', message: 'Reordering...' });
    const newProjects = [...projects];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newProjects[index], newProjects[targetIndex]] = [
      newProjects[targetIndex],
      newProjects[index],
    ];

    setProjects(newProjects);

    const result = await updateData('projects', newProjects);
    if (result.success) {
      setStatus({ type: 'success', message: 'Projects reordered!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot save changes.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Saving changes and uploading image...' });

    let uploadedImageUrl = formData.image;
    try {
      if (imageFile) {
        uploadedImageUrl = await uploadToCloudinary(imageFile);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Image upload failed: ' + err.message });
      return;
    }

    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t);
    const featuresArray = formData.features.filter((f) => f.trim());

    const finalData = {
      id: editingId === 'new' || !editingId ? Date.now() : editingId,
      title: formData.title,
      subtitle: formData.subtitle,
      status: formData.status.trim() || null,
      description: formData.description,
      image: uploadedImageUrl,
      gradient: [formData.gradientStart, formData.gradientEnd],
      tags: tagsArray,
      features: featuresArray,
      deepDiveHeadline: formData.deepDiveHeadline.trim() || null,
      deepDiveStepsTitle: formData.deepDiveStepsTitle.trim() || null,
      deepDiveNotes: formData.deepDiveNotes.trim() || null,
      deepDiveCallout: formData.deepDiveCallout.trim() || null,
      github: formData.github || null,
      live: formData.live || null,
      featured: formData.featured,
    };

    let newProjects;
    if (editingId && editingId !== 'new') {
      newProjects = projects.map((p) => (p.id === editingId ? finalData : p));
    } else {
      newProjects = [finalData, ...projects];
    }

    const result = await updateData('projects', newProjects);

    if (result.success) {
      setStatus({ type: 'success', message: 'Project saved successfully!' });
      handleCancel();
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="PROJECTS"
        title="Manage Projects"
        description="Add, reorder, edit, or remove projects from your portfolio."
        action={
          !editingId && (
            <button
              type="button"
              onClick={() => setEditingId('new')}
              className={adminBtnPrimaryClass}
            >
              <Plus size={15} /> Add New
            </button>
          )
        }
      />

      <AdminStatusBanner status={status} />

      {editingId && (
        <AdminCard dashed className="mb-8">
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-6">
            {editingId === 'new' ? 'Add New Project' : 'Edit Project'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-3 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Subtitle / Category
                </label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Status Badge (optional)
                </label>
                <input
                  type="text"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  placeholder="e.g. Live, Built, Prototype"
                  className={adminInputClass}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                required
                className={adminTextareaClass}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Project Image
                  {formData.image && !imageFile && (
                    <span className="text-emerald-400 ml-2">(Uploaded)</span>
                  )}
                </label>
                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className={`${adminInputClass} file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-border file:text-xs file:font-mono file:bg-surface file:text-fg`}
                  />
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.65rem] text-dim">OR</span>
                    <input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="Paste Image URL"
                      className={adminInputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-mono text-xs text-muted mb-2">
                    Gradient Start
                  </label>
                  <input
                    type="color"
                    name="gradientStart"
                    value={formData.gradientStart}
                    onChange={handleChange}
                    className="w-full h-11 px-1.5 rounded-lg border border-border bg-bg cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-mono text-xs text-muted mb-2">
                    Gradient End
                  </label>
                  <input
                    type="color"
                    name="gradientEnd"
                    value={formData.gradientEnd}
                    onChange={handleChange}
                    className="w-full h-11 px-1.5 rounded-lg border border-border bg-bg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  GitHub Link (optional)
                </label>
                <input
                  type="url"
                  name="github"
                  value={formData.github}
                  onChange={handleChange}
                  className={adminInputClass}
                  placeholder="https://github.com/..."
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Live Link (optional)
                </label>
                <input
                  type="url"
                  name="live"
                  value={formData.live}
                  onChange={handleChange}
                  className={adminInputClass}
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Tags (Comma separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="React, Tailwind, Node.js..."
                required
                className={adminInputClass}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-mono text-xs text-muted">
                  Features List
                </label>
                <button
                  type="button"
                  onClick={addFeature}
                  className="font-mono text-xs text-accent hover:underline cursor-pointer"
                >
                  + Add Feature
                </button>
              </div>
              <div className="space-y-2.5">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => handleFeatureChange(index, e.target.value)}
                      placeholder="Feature description..."
                      className={adminInputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className={adminBtnDangerClass}
                      aria-label="Remove feature"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-dashed border-border pt-5 space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-accent">
                {'// DEEP DIVE CASE STUDY (PROJECTS PAGE BOTTOM SECTION)'}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-muted mb-2">
                    Case Study Headline (optional)
                  </label>
                  <input
                    type="text"
                    name="deepDiveHeadline"
                    value={formData.deepDiveHeadline}
                    onChange={handleChange}
                    placeholder="e.g. Role-based fitness SaaS built for real-time ops."
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-muted mb-2">
                    Steps Box Title (optional)
                  </label>
                  <input
                    type="text"
                    name="deepDiveStepsTitle"
                    value={formData.deepDiveStepsTitle}
                    onChange={handleChange}
                    placeholder="The system, end to end"
                    className={adminInputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Engineering Notes (optional — separate paragraphs with blank lines)
                </label>
                <textarea
                  name="deepDiveNotes"
                  value={formData.deepDiveNotes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Share architecture trade-offs, performance improvements, or lessons learned..."
                  className={adminTextareaClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Highlighted Takeaway Callout (optional)
                </label>
                <input
                  type="text"
                  name="deepDiveCallout"
                  value={formData.deepDiveCallout}
                  onChange={handleChange}
                  placeholder="Key takeaway or architectural summary..."
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 py-1">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="w-4 h-4 accent-accent cursor-pointer"
              />
              <label
                htmlFor="featured"
                className="text-sm font-medium text-fg cursor-pointer"
              >
                Featured Project (Displays in featured showcase &amp; deep dive)
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleCancel}
                className={adminBtnSecondaryClass}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isGuest}
                className={adminBtnPrimaryClass}
              >
                {status.type === 'loading' ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </form>
        </AdminCard>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <AdminCard key={project.id} className="flex flex-col justify-between">
            <div className="mb-4 flex gap-3.5">
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(index, 'up')}
                  disabled={index === 0}
                  aria-label="Move project up"
                  className="p-1.5 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 'down')}
                  disabled={index === projects.length - 1}
                  aria-label="Move project down"
                  className="p-1.5 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowDown size={13} />
                </button>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="font-mono text-lg font-bold text-fg truncate">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="px-2 py-0.5 text-[0.65rem] font-mono uppercase tracking-wider bg-accent/10 text-accent rounded border border-accent/30 shrink-0">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted">{project.subtitle}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-auto pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => handleEdit(project)}
                className={`flex-1 ${adminBtnSecondaryClass}`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project.id)}
                className={adminBtnDangerClass}
              >
                Delete
              </button>
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  );
}

export default ManageProjects;
