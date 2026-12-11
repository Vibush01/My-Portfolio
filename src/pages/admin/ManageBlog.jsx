import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, Plus } from 'lucide-react';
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

function ManageBlog() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [blogs, setBlogs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (data && data.blog) setBlogs(data.blog);
  }, [data]);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    category: '',
    date: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    readTime: '5 min read',
    image: '',
    emoji: '📝',
    color: '#3b82f6',
    colorEnd: '#2563eb',
    featured: false,
    content: '',
  });

  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setFormData({
      ...blog,
      image: blog.image || '',
      content: blog.content || '',
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      category: '',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      readTime: '5 min read',
      image: '',
      emoji: '📝',
      color: '#3b82f6',
      colorEnd: '#2563eb',
      featured: false,
      content: '',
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

  const handleMove = async (index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === blogs.length - 1)
    )
      return;

    setStatus({ type: 'loading', message: 'Reordering...' });
    const newBlogs = [...blogs];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newBlogs[index], newBlogs[targetIndex]] = [
      newBlogs[targetIndex],
      newBlogs[index],
    ];

    setBlogs(newBlogs);

    const result = await updateData('blog', newBlogs);
    if (result.success) {
      setStatus({ type: 'success', message: 'Blogs reordered!' });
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
    const newBlogs = blogs.filter((b) => b.id !== id);

    const result = await updateData('blog', newBlogs);
    if (result.success) {
      setStatus({ type: 'success', message: 'Blog deleted successfully!' });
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

    const finalData = {
      ...formData,
      image: uploadedImageUrl,
      id: editingId === 'new' || !editingId ? Date.now() : editingId,
    };

    let newBlogs;
    if (editingId && editingId !== 'new') {
      newBlogs = blogs.map((b) => (b.id === editingId ? finalData : b));
    } else {
      newBlogs = [finalData, ...blogs];
    }

    newBlogs.sort((a, b) => new Date(b.date) - new Date(a.date));

    const result = await updateData('blog', newBlogs);

    if (result.success) {
      setStatus({ type: 'success', message: 'Blog post saved successfully!' });
      handleCancel();
    } else {
      setStatus({ type: 'error', message: result.error });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="WRITING"
        title="Manage Blog Posts"
        description="Write, edit, and organize your technical articles."
        action={
          !editingId && (
            <button
              type="button"
              onClick={() => setEditingId('new')}
              className={adminBtnPrimaryClass}
            >
              <Plus size={15} /> Create New Post
            </button>
          )
        }
      />

      <AdminStatusBanner status={status} />

      {editingId && (
        <AdminCard dashed className="mb-8">
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg mb-6">
            {editingId === 'new' ? 'Create New Post' : 'Edit Post'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Title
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
                  URL Slug (e.g. my-first-post)
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. React"
                  required
                  className={adminInputClass}
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Featured Image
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
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Date
                </label>
                <input
                  type="text"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-muted mb-2">
                  Read Time
                </label>
                <input
                  type="text"
                  name="readTime"
                  value={formData.readTime}
                  onChange={handleChange}
                  required
                  className={adminInputClass}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Short Excerpt
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={2}
                required
                className={adminTextareaClass}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex gap-4">
                <div className="w-24">
                  <label className="block font-mono text-xs text-muted mb-2">
                    Emoji
                  </label>
                  <input
                    type="text"
                    name="emoji"
                    value={formData.emoji}
                    onChange={handleChange}
                    className={`text-center ${adminInputClass}`}
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-mono text-xs text-muted mb-2">
                    Accent Start
                  </label>
                  <input
                    type="color"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    className="w-full h-11 px-1.5 rounded-lg border border-border bg-bg cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-mono text-xs text-muted mb-2">
                    Accent End
                  </label>
                  <input
                    type="color"
                    name="colorEnd"
                    value={formData.colorEnd}
                    onChange={handleChange}
                    className="w-full h-11 px-1.5 rounded-lg border border-border bg-bg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted mb-2">
                Article Content (Markdown — rendered automatically when no local .mdx file exists)
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={8}
                placeholder="## Write your markdown here..."
                className={`${adminTextareaClass} font-mono text-xs sm:text-sm`}
              />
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
                Featured Post (Displays on Homepage)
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
                {status.type === 'loading' ? 'Saving...' : 'Save Post'}
              </button>
            </div>
          </form>
        </AdminCard>
      )}

      <div className="flex flex-col gap-4">
        {blogs.map((blog, index) => (
          <AdminCard
            key={blog.id}
            className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center"
          >
            <div className="flex gap-3.5 items-center min-w-0">
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(index, 'up')}
                  disabled={index === 0}
                  aria-label="Move post up"
                  className="p-1 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowUp size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 'down')}
                  disabled={index === blogs.length - 1}
                  aria-label="Move post down"
                  className="p-1 rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowDown size={12} />
                </button>
              </div>

              <div className="w-10 h-10 rounded-lg border border-border bg-bg flex items-center justify-center text-lg shrink-0">
                {blog.emoji}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-mono font-bold text-fg truncate">
                    {blog.title}
                  </h3>
                  {blog.featured && (
                    <span className="px-2 py-0.5 text-[0.65rem] font-mono uppercase tracking-wider bg-accent/10 text-accent rounded border border-accent/30 shrink-0">
                      Featured
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-muted">
                  {blog.category} · {blog.date} · {blog.readTime}
                </p>
              </div>
            </div>

            <div className="flex gap-2 w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(blog)}
                className={`flex-1 md:flex-none ${adminBtnSecondaryClass}`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(blog.id)}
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

export default ManageBlog;
