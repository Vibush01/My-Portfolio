import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import {
  AdminCard,
  AdminPageHeader,
  AdminStatusBanner,
  adminBtnPrimaryClass,
  adminInputClass,
} from '../../components/admin/AdminPrimitives';

function ManageEducation() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [education, setEducation] = useState([]);
  const [certs, setCerts] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (data) {
      if (data.education) setEducation(data.education);
      if (data.certifications) setCerts(data.certifications);
    }
  }, [data]);

  const handleMove = async (list, type, index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === list.length - 1)
    )
      return;

    setStatus({ type: 'loading', message: 'Reordering...' });
    const newList = [...list];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newList[index], newList[targetIndex]] = [
      newList[targetIndex],
      newList[index],
    ];

    if (type === 'education') setEducation(newList);
    else setCerts(newList);

    const result = await updateData(type, newList);
    if (result.success) {
      setStatus({ type: 'success', message: 'Reordered successfully!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleDelete = async (list, type, index) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });

    setStatus({ type: 'loading', message: 'Deleting...' });
    const newList = list.filter((_, i) => i !== index);

    const result = await updateData(type, newList);
    if (result.success) {
      if (type === 'education') setEducation(newList);
      else setCerts(newList);
      setStatus({ type: 'success', message: 'Deleted successfully!' });
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleAddEdu = async (e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });

    const degree = e.target.degree.value.trim();
    const school = e.target.school.value.trim();
    const year = e.target.year.value.trim();

    if (degree && school && year) {
      setStatus({ type: 'loading', message: 'Adding...' });
      const newList = [{ degree, school, year }, ...education];

      const result = await updateData('education', newList);
      if (result.success) {
        setEducation(newList);
        setStatus({ type: 'success', message: 'Education added!' });
        e.target.reset();
      } else {
        setStatus({ type: 'error', message: result.error });
      }
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    }
  };

  const handleAddCert = async (e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });

    const name = e.target.name.value.trim();
    const source = e.target.source.value.trim();
    const icon = e.target.icon.value.trim();

    if (name && source && icon) {
      setStatus({ type: 'loading', message: 'Adding...' });
      const newList = [{ id: Date.now(), name, source, icon }, ...certs];

      const result = await updateData('certifications', newList);
      if (result.success) {
        setCerts(newList);
        setStatus({ type: 'success', message: 'Certification added!' });
        e.target.reset();
      } else {
        setStatus({ type: 'error', message: result.error });
      }
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="CREDENTIALS"
        title="Manage Education & Certifications"
        description="Update your academic background and professional certificates."
      />

      <AdminStatusBanner status={status} />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Education Section */}
        <AdminCard dashed>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-5">
            Education
          </h2>

          <form
            onSubmit={handleAddEdu}
            className="flex flex-col gap-3 mb-6 p-4 border border-dashed border-accent/40 bg-accent/5"
          >
            <input
              type="text"
              name="degree"
              placeholder="Degree / Course"
              required
              className={adminInputClass}
            />
            <input
              type="text"
              name="school"
              placeholder="School / University"
              required
              className={adminInputClass}
            />
            <input
              type="text"
              name="year"
              placeholder="Year (e.g. 2022 - 2026)"
              required
              className={adminInputClass}
            />
            <button
              type="submit"
              disabled={isGuest}
              className={`mt-1 ${adminBtnPrimaryClass}`}
            >
              + Add Education
            </button>
          </form>

          <div className="flex flex-col gap-3">
            {education.map((edu, index) => (
              <div
                key={index}
                className="p-4 border border-border bg-bg flex gap-3.5 items-start"
              >
                <div className="flex flex-col gap-1 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleMove(education, 'education', index, 'up')}
                    disabled={index === 0}
                    className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                    aria-label="Move education up"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(education, 'education', index, 'down')}
                    disabled={index === education.length - 1}
                    className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                    aria-label="Move education down"
                  >
                    <ArrowDown size={13} />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-mono text-sm font-bold text-fg">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    {edu.school} · {edu.year}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(education, 'education', index)}
                  className="font-mono text-xs text-red-500 hover:underline shrink-0 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Certifications Section */}
        <AdminCard dashed>
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-5">
            Certifications
          </h2>

          <form
            onSubmit={handleAddCert}
            className="flex flex-col gap-3 mb-6 p-4 border border-dashed border-accent/40 bg-accent/5"
          >
            <input
              type="text"
              name="name"
              placeholder="Certificate Name"
              required
              className={adminInputClass}
            />
            <input
              type="text"
              name="source"
              placeholder="Issuer (e.g. Coursera)"
              required
              className={adminInputClass}
            />
            <input
              type="text"
              name="icon"
              placeholder="Emoji Icon (e.g. 🚀)"
              required
              className={adminInputClass}
            />
            <button
              type="submit"
              disabled={isGuest}
              className={`mt-1 ${adminBtnPrimaryClass}`}
            >
              + Add Certification
            </button>
          </form>

          <div className="flex flex-col gap-3">
            {certs.map((cert, index) => (
              <div
                key={cert.id || index}
                className="p-4 border border-border bg-bg flex gap-3.5 items-center"
              >
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(certs, 'certifications', index, 'up')}
                    disabled={index === 0}
                    className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                    aria-label="Move certification up"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleMove(certs, 'certifications', index, 'down')
                    }
                    disabled={index === certs.length - 1}
                    className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                    aria-label="Move certification down"
                  >
                    <ArrowDown size={13} />
                  </button>
                </div>
                <div className="text-xl shrink-0">{cert.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-mono text-sm font-bold text-fg">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">{cert.source}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(certs, 'certifications', index)}
                  className="font-mono text-xs text-red-500 hover:underline shrink-0 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>
    </div>
  );
}

export default ManageEducation;
