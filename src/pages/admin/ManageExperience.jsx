import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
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

function ManageExperience() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [experiences, setExperiences] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [formData, setFormData] = useState({
    role: '',
    company: '',
    companyUrl: '',
    location: '',
    type: '',
    startDate: '',
    endDate: '',
    description: '',
    responsibilities: [''],
    technologies: '',
  });

  useEffect(() => {
    if (data && data.experience) setExperiences(data.experience);
  }, [data]);

  const handleEdit = (exp) => {
    setEditingId(exp.id);
    setFormData({
      ...exp,
      responsibilities: exp.responsibilities?.length ? [...exp.responsibilities] : [''],
      technologies: exp.technologies?.join(', ') || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      role: '',
      company: '',
      companyUrl: '',
      location: '',
      type: '',
      startDate: '',
      endDate: '',
      description: '',
      responsibilities: [''],
      technologies: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleResponsibilityChange = (index, value) => {
    const newResp = [...formData.responsibilities];
    newResp[index] = value;
    setFormData((prev) => ({ ...prev, responsibilities: newResp }));
  };

  const addResponsibility = () => {
    setFormData((prev) => ({
      ...prev,
      responsibilities: [...prev.responsibilities, ''],
    }));
  };

  const removeResponsibility = (index) => {
    const newResp = formData.responsibilities.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      responsibilities: newResp.length ? newResp : [''],
    }));
  };

  const handleMove = async (index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === experiences.length - 1)
    )
      return;

    setStatus({ type: 'loading', message: 'Reordering...' });
    const newExperiences = [...experiences];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newExperiences[index], newExperiences[targetIndex]] = [
      newExperiences[targetIndex],
      newExperiences[index],
    ];

    setExperiences(newExperiences);

    const result = await updateData('experience', newExperiences);
    if (result.success) {
      setStatus({ type: 'success', message: 'Experience reordered!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleDelete = async (id) => {
    if (isGuest) {
      setStatus({ type: 'error', message: 'Guest Mode: You cannot delete entries.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Deleting...' });
    const newExperiences = experiences.filter((exp) => exp.id !== id);

    const result = await updateData('experience', newExperiences);
    if (result.success) {
      setStatus({ type: 'success', message: 'Experience deleted successfully!' });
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

    setStatus({ type: 'loading', message: 'Saving changes to Firebase...' });

    const techArray = formData.technologies
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t);
    const respArray = formData.responsibilities.filter((r) => r.trim());

    const finalData = {
      ...formData,
      technologies: techArray,
      responsibilities: respArray,
      id: editingId === 'new' || !editingId ? Date.now() : editingId,
    };

    let newExperiences;
    if (editingId && editingId !== 'new') {
      newExperiences = experiences.map((exp) =>
        exp.id === editingId ? finalData : exp
      );
    } else {
      newExperiences = [finalData, ...experiences];
    }

    const result = await updateData('experience', newExperiences);

    if (result.success) {
      setStatus({ type: 'success', message: 'Experience saved successfully!' });
      handleCancel();
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="EXPERIENCE"
        title="Manage Experience"
        description="Add, edit, or remove internships and work history entries."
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
            {editingId === 'new' ? 'Add New Experience' : 'Edit Experience'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Job Role / Title
                </label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Company URL
                </label>
                <input
                  type="url"
                  name="companyUrl"
                  value={formData.companyUrl}
                  onChange={handleChange}
                  className={adminInputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-muted mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Remote"
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-muted mb-2">
                    Type
                  </label>
                  <input
                    type="text"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    placeholder="e.g. Internship"
                    className={adminInputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Start Date
                </label>
                <input
                  type="text"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  placeholder="e.g. Sep 2025"
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  End Date
                </label>
                <input
                  type="text"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  placeholder="e.g. Present"
                  required
                  className={adminInputClass}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Short Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={2}
                className={adminTextareaClass}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-mono text-xs text-muted">
                  Responsibilities
                </label>
                <button
                  type="button"
                  onClick={addResponsibility}
                  className="font-mono text-xs text-accent hover:underline cursor-pointer"
                >
                  + Add Bullet Point
                </button>
              </div>
              <div className="space-y-2.5">
                {formData.responsibilities.map((resp, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={resp}
                      onChange={(e) =>
                        handleResponsibilityChange(index, e.target.value)
                      }
                      placeholder="Bullet point description..."
                      className={adminInputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeResponsibility(index)}
                      className={adminBtnDangerClass}
                      aria-label="Remove bullet point"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Technologies (Comma separated)
              </label>
              <input
                type="text"
                name="technologies"
                value={formData.technologies}
                onChange={handleChange}
                placeholder="React, Node.js, MongoDB..."
                className={adminInputClass}
              />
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
                {status.type === 'loading' ? 'Saving...' : 'Save Experience'}
              </button>
            </div>
          </form>
        </AdminCard>
      )}

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <AdminCard
            key={exp.id}
            className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center"
          >
            <div className="flex gap-3.5 items-center min-w-0">
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(index, 'up')}
                  disabled={index === 0}
                  aria-label="Move experience up"
                  className="p-1.5 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 'down')}
                  disabled={index === experiences.length - 1}
                  aria-label="Move experience down"
                  className="p-1.5 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowDown size={13} />
                </button>
              </div>
              <div className="min-w-0">
                <h3 className="font-mono text-lg font-bold text-fg">{exp.role}</h3>
                <p className="font-mono text-xs text-muted mt-1">
                  {exp.company} · {exp.startDate} – {exp.endDate}
                </p>
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(exp)}
                className={`flex-1 md:flex-none ${adminBtnSecondaryClass}`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(exp.id)}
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

export default ManageExperience;
