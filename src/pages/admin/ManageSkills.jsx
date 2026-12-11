import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, Plus, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import {
  AdminCard,
  AdminPageHeader,
  AdminStatusBanner,
  adminInputClass,
} from '../../components/admin/AdminPrimitives';

function ManageSkills() {
  const { isGuest } = useAuth();
  const { data, updateData } = useData();

  const [skills, _setSkills] = useState([]);
  const [tools, _setTools] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });

  const setSkills = (newSkills) => {
    _setSkills(newSkills);
    if (!isGuest) updateData('skills', newSkills);
  };

  const setTools = (newTools) => {
    _setTools(newTools);
    if (!isGuest) updateData('tools', newTools);
  };

  useEffect(() => {
    if (data) {
      if (data.skills) _setSkills(data.skills);
      if (data.tools) _setTools(data.tools);
    }
  }, [data]);

  const moveItem = (list, index, direction) => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === list.length - 1)
    )
      return list;

    const newList = [...list];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newList[index], newList[targetIndex]] = [
      newList[targetIndex],
      newList[index],
    ];
    return newList;
  };

  // Skills handlers
  const handleAddSkillCategory = (e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const val = e.target.elements.catName.value.trim();
    if (val) {
      setSkills([...skills, { id: Date.now().toString(), category: val, items: [] }]);
      e.target.reset();
    }
  };

  const handleRemoveSkillCategory = (index) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleMoveSkillCategory = (index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    setSkills(moveItem(skills, index, direction));
  };

  const handleAddSkill = (catIndex, e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const val = e.target.elements.skill.value.trim();
    if (val && !skills[catIndex].items.includes(val)) {
      const newSkills = [...skills];
      newSkills[catIndex] = {
        ...newSkills[catIndex],
        items: [...newSkills[catIndex].items, val],
      };
      setSkills(newSkills);
      e.target.reset();
    }
  };

  const handleRemoveSkill = (catIndex, skillIndex) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const newSkills = [...skills];
    newSkills[catIndex] = {
      ...newSkills[catIndex],
      items: newSkills[catIndex].items.filter((_, i) => i !== skillIndex),
    };
    setSkills(newSkills);
  };

  const handleMoveSkill = (catIndex, skillIndex, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const newSkills = [...skills];
    newSkills[catIndex] = {
      ...newSkills[catIndex],
      items: moveItem(newSkills[catIndex].items, skillIndex, direction),
    };
    setSkills(newSkills);
  };

  // Tools handlers
  const handleAddToolCategory = (e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const val = e.target.elements.catName.value.trim();
    if (val) {
      setTools([...tools, { id: Date.now().toString(), category: val, items: [] }]);
      e.target.reset();
    }
  };

  const handleRemoveToolCategory = (index) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    setTools(tools.filter((_, i) => i !== index));
  };

  const handleMoveToolCategory = (index, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    setTools(moveItem(tools, index, direction));
  };

  const handleAddTool = (catIndex, e) => {
    e.preventDefault();
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const name = e.target.elements.toolName.value.trim();
    const icon = e.target.elements.toolIcon.value.trim();
    const color = e.target.elements.toolColor.value;

    if (name && icon && !tools[catIndex].items.find((t) => t.name === name)) {
      const newTools = [...tools];
      newTools[catIndex] = {
        ...newTools[catIndex],
        items: [...newTools[catIndex].items, { name, icon, color }],
      };
      setTools(newTools);
      e.target.reset();
    }
  };

  const handleRemoveTool = (catIndex, toolIndex) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const newTools = [...tools];
    newTools[catIndex] = {
      ...newTools[catIndex],
      items: newTools[catIndex].items.filter((_, i) => i !== toolIndex),
    };
    setTools(newTools);
  };

  const handleMoveTool = (catIndex, toolIndex, direction) => {
    if (isGuest) return setStatus({ type: 'error', message: 'Guest Mode active.' });
    const newTools = [...tools];
    newTools[catIndex] = {
      ...newTools[catIndex],
      items: moveItem(newTools[catIndex].items, toolIndex, direction),
    };
    setTools(newTools);
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
      <AdminPageHeader
        tag="STACK"
        title="Manage Skills & Tools"
        description="Customize categories, reorder items, and update your tech stack."
        action={
          <span
            className={`inline-flex items-center px-3.5 py-2 rounded-lg border font-mono text-xs uppercase tracking-wider ${
              isGuest
                ? 'border-border bg-surface text-muted'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
            }`}
          >
            {isGuest ? 'Disabled (Guest)' : '✓ Auto-Saved'}
          </span>
        }
      />

      <AdminStatusBanner status={status} />

      {/* Skills Section */}
      <AdminCard dashed className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center mb-6">
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg">
            Technical Skills Categories
          </h2>
          <form
            onSubmit={handleAddSkillCategory}
            className="flex gap-2 w-full sm:w-auto"
          >
            <input
              type="text"
              name="catName"
              placeholder="New Category..."
              required
              className={adminInputClass}
            />
            <button
              type="submit"
              disabled={isGuest}
              className="px-4 py-2 rounded-lg bg-fg text-bg text-xs font-mono font-medium hover:opacity-85 disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              + Add Category
            </button>
          </form>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((cat, catIndex) => (
            <div
              key={cat.id}
              className="p-4 border border-border bg-bg flex flex-col"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleMoveSkillCategory(catIndex, 'up')}
                      disabled={catIndex === 0}
                      className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                      aria-label="Move category up"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveSkillCategory(catIndex, 'down')}
                      disabled={catIndex === skills.length - 1}
                      className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                      aria-label="Move category down"
                    >
                      <ArrowDown size={12} />
                    </button>
                  </div>
                  <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-accent">
                    {cat.category}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSkillCategory(catIndex)}
                  className="font-mono text-xs text-red-500 hover:underline shrink-0 cursor-pointer"
                >
                  Delete
                </button>
              </div>

              <div className="flex flex-col gap-2 mb-4 flex-1">
                {cat.items.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between px-3 py-1.5 rounded-lg text-sm border border-border bg-surface/60"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <div className="flex flex-col shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveSkill(catIndex, skillIndex, 'up')}
                          disabled={skillIndex === 0}
                          className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                          aria-label="Move skill up"
                        >
                          <ArrowUp size={10} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSkill(catIndex, skillIndex, 'down')}
                          disabled={skillIndex === cat.items.length - 1}
                          className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                          aria-label="Move skill down"
                        >
                          <ArrowDown size={10} />
                        </button>
                      </div>
                      <span className="font-medium truncate text-xs sm:text-sm text-fg">
                        {skill}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(catIndex, skillIndex)}
                      className="text-red-500 hover:text-red-400 shrink-0 ml-2 cursor-pointer"
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => handleAddSkill(catIndex, e)}
                className="flex gap-2 mt-auto"
              >
                <input
                  type="text"
                  name="skill"
                  placeholder="Add skill..."
                  required
                  className={adminInputClass}
                />
                <button
                  type="submit"
                  disabled={isGuest}
                  className="px-3 py-2 rounded-lg bg-fg text-bg disabled:opacity-40 shrink-0 cursor-pointer"
                  aria-label="Add skill"
                >
                  <Plus size={15} />
                </button>
              </form>
            </div>
          ))}
        </div>
      </AdminCard>

      {/* Tools Section */}
      <AdminCard>
        <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center mb-6">
          <h2 className="font-mono text-base font-bold uppercase tracking-wider text-fg">
            Tools &amp; Software Categories
          </h2>
          <form
            onSubmit={handleAddToolCategory}
            className="flex gap-2 w-full sm:w-auto"
          >
            <input
              type="text"
              name="catName"
              placeholder="New Category..."
              required
              className={adminInputClass}
            />
            <button
              type="submit"
              disabled={isGuest}
              className="px-4 py-2 rounded-lg bg-fg text-bg text-xs font-mono font-medium hover:opacity-85 disabled:opacity-40 whitespace-nowrap cursor-pointer"
            >
              + Add Category
            </button>
          </form>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
          {tools.map((cat, catIndex) => (
            <div
              key={cat.id}
              className="p-4 border border-border bg-bg flex flex-col"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleMoveToolCategory(catIndex, 'up')}
                      disabled={catIndex === 0}
                      className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                      aria-label="Move tool category up"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveToolCategory(catIndex, 'down')}
                      disabled={catIndex === tools.length - 1}
                      className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                      aria-label="Move tool category down"
                    >
                      <ArrowDown size={12} />
                    </button>
                  </div>
                  <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-accent">
                    {cat.category}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveToolCategory(catIndex)}
                  className="font-mono text-xs text-red-500 hover:underline shrink-0 cursor-pointer"
                >
                  Delete
                </button>
              </div>

              <div className="flex flex-col gap-2 mb-4 flex-1">
                {cat.items.map((tool, toolIndex) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between px-3 py-1.5 rounded-lg border border-border bg-surface/60 text-sm"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <div className="flex flex-col shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveTool(catIndex, toolIndex, 'up')}
                          disabled={toolIndex === 0}
                          className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                          aria-label="Move tool up"
                        >
                          <ArrowUp size={10} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveTool(catIndex, toolIndex, 'down')}
                          disabled={toolIndex === cat.items.length - 1}
                          className="text-muted hover:text-accent disabled:opacity-30 cursor-pointer"
                          aria-label="Move tool down"
                        >
                          <ArrowDown size={10} />
                        </button>
                      </div>

                      {tool.icon.startsWith('http') || tool.icon.startsWith('/') ? (
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          className="w-5 h-5 object-contain shrink-0"
                        />
                      ) : (
                        <span className="text-sm shrink-0">{tool.icon}</span>
                      )}

                      <span
                        className="font-medium truncate text-xs sm:text-sm"
                        style={{ color: tool.color }}
                      >
                        {tool.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveTool(catIndex, toolIndex)}
                      className="text-red-500 hover:text-red-400 shrink-0 ml-2 cursor-pointer"
                      aria-label={`Remove ${tool.name}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => handleAddTool(catIndex, e)}
                className="flex flex-col sm:flex-row gap-2 mt-auto"
              >
                <div className="flex gap-2 w-full sm:flex-1">
                  <input
                    type="text"
                    name="toolIcon"
                    placeholder="URL/Emoji"
                    required
                    className={`w-24 shrink-0 text-center ${adminInputClass}`}
                  />
                  <input
                    type="text"
                    name="toolName"
                    placeholder="Name"
                    required
                    className={adminInputClass}
                  />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <input
                    type="color"
                    name="toolColor"
                    defaultValue="#5b8cff"
                    className="w-11 h-10 rounded-lg border border-border bg-bg cursor-pointer shrink-0"
                  />
                  <button
                    type="submit"
                    disabled={isGuest}
                    className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-fg text-bg disabled:opacity-40 shrink-0 cursor-pointer"
                    aria-label="Add tool"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </form>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export default ManageSkills;
