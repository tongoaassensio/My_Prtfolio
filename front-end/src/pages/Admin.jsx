import { useState } from 'react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import RevealOnScroll from '../components/RevealOnScroll';

const initialAchievementForm = { title: '', event: '', year: '' };
const initialProjectForm = { name: '', stack: '' };

function Admin({
  achievements,
  projects,
  loadingAchievements,
  loadingProjects,
  achievementError,
  projectError,
  onAddAchievement,
  onUpdateAchievement,
  onDeleteAchievement,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}) {
  const [achievementForm, setAchievementForm] = useState(initialAchievementForm);
  const [projectForm, setProjectForm] = useState(initialProjectForm);

  const [editingAchievementId, setEditingAchievementId] = useState(null);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingAchievementForm, setEditingAchievementForm] = useState(initialAchievementForm);
  const [editingProjectForm, setEditingProjectForm] = useState(initialProjectForm);

  const [submittingAchievement, setSubmittingAchievement] = useState(false);
  const [submittingProject, setSubmittingProject] = useState(false);
  const [actionError, setActionError] = useState('');

  const handleAchievementChange = (e) => {
    const { name, value } = e.target;
    setAchievementForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProjectChange = (e) => {
    const { name, value } = e.target;
    setProjectForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditAchievementChange = (e) => {
    const { name, value } = e.target;
    setEditingAchievementForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditProjectChange = (e) => {
    const { name, value } = e.target;
    setEditingProjectForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitAchievement = async (e) => {
    e.preventDefault();
    if (!achievementForm.title.trim() || !achievementForm.event.trim() || !achievementForm.year.trim()) return;

    try {
      setSubmittingAchievement(true);
      setActionError('');
      await onAddAchievement(achievementForm);
      setAchievementForm(initialAchievementForm);
    } catch (err) {
      setActionError(err.message || 'Unable to add achievement');
    } finally {
      setSubmittingAchievement(false);
    }
  };

  const submitProject = async (e) => {
    e.preventDefault();
    if (!projectForm.name.trim() || !projectForm.stack.trim()) return;

    try {
      setSubmittingProject(true);
      setActionError('');
      await onAddProject(projectForm);
      setProjectForm(initialProjectForm);
    } catch (err) {
      setActionError(err.message || 'Unable to add project');
    } finally {
      setSubmittingProject(false);
    }
  };

  const startEditAchievement = (item) => {
    setEditingAchievementId(item.id);
    setEditingAchievementForm({ title: item.title, event: item.event, year: item.year });
  };

  const saveEditAchievement = async (id) => {
    if (!editingAchievementForm.title.trim() || !editingAchievementForm.event.trim() || !editingAchievementForm.year.trim()) return;

    try {
      setActionError('');
      await onUpdateAchievement(id, editingAchievementForm);
      setEditingAchievementId(null);
      setEditingAchievementForm(initialAchievementForm);
    } catch (err) {
      setActionError(err.message || 'Unable to update achievement');
    }
  };

  const cancelEditAchievement = () => {
    setEditingAchievementId(null);
    setEditingAchievementForm(initialAchievementForm);
  };

  const startEditProject = (item) => {
    setEditingProjectId(item.id);
    setEditingProjectForm({ name: item.name, stack: item.stack });
  };

  const saveEditProject = async (id) => {
    if (!editingProjectForm.name.trim() || !editingProjectForm.stack.trim()) return;

    try {
      setActionError('');
      await onUpdateProject(id, editingProjectForm);
      setEditingProjectId(null);
      setEditingProjectForm(initialProjectForm);
    } catch (err) {
      setActionError(err.message || 'Unable to update project');
    }
  };

  const cancelEditProject = () => {
    setEditingProjectId(null);
    setEditingProjectForm(initialProjectForm);
  };

  const removeAchievement = async (id) => {
    try {
      setActionError('');
      await onDeleteAchievement(id);
    } catch (err) {
      setActionError(err.message || 'Unable to delete achievement');
    }
  };

  const removeProject = async (id) => {
    try {
      setActionError('');
      await onDeleteProject(id);
    } catch (err) {
      setActionError(err.message || 'Unable to delete project');
    }
  };

  return (
    <RevealOnScroll>
      <section className="mb-6 grid gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-md shadow-zinc-200/60 dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-black/20">
        <SectionTitle title="Admin Layout" subtitle="Manage achievements and projects" />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800/50">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Total Achievements</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-800 dark:text-zinc-100">{achievements.length}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800/50">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Total Projects</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-800 dark:text-zinc-100">{projects.length}</p>
          </div>
        </div>

        {(achievementError || projectError || actionError) && (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            {actionError || achievementError || projectError}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="grid gap-4 lg:grid-rows-[auto_1fr]">
            <h3 className="text-xl font-extrabold text-slate-800 dark:text-zinc-100">Achievements</h3>

            <div className="grid gap-4">
              <form className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/50" onSubmit={submitAchievement}>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Add new achievement</p>
                <input className="h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-800 placeholder:text-zinc-500 outline-none transition focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="title" value={achievementForm.title} onChange={handleAchievementChange} placeholder="Title" required />
                <input className="h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-800 placeholder:text-zinc-500 outline-none transition focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="event" value={achievementForm.event} onChange={handleAchievementChange} placeholder="Event" required />
                <input className="h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-800 placeholder:text-zinc-500 outline-none transition focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="year" value={achievementForm.year} onChange={handleAchievementChange} placeholder="Year" required />
                <Button type="submit" disabled={submittingAchievement}>{submittingAchievement ? 'Adding...' : 'Add Achievement'}</Button>
              </form>

              {loadingAchievements ? (
                <p className="text-zinc-500 dark:text-zinc-400">Loading achievements...</p>
              ) : (
                <div className="grid h-[380px] auto-rows-max gap-3 overflow-y-auto pr-1 [scrollbar-gutter:stable]">
                  {achievements.length === 0 && (
                    <p className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800/40 dark:text-zinc-400">
                      No achievements yet. Add your first one above.
                    </p>
                  )}
                  {achievements.map((item) => {
                    const isEditing = String(editingAchievementId) === String(item.id);
                    return (
                      <article key={item.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-800/60 dark:hover:border-zinc-600">
                        {isEditing ? (
                          <div className="grid gap-2">
                            <input className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="title" value={editingAchievementForm.title} onChange={handleEditAchievementChange} />
                            <input className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="event" value={editingAchievementForm.event} onChange={handleEditAchievementChange} />
                            <input className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="year" value={editingAchievementForm.year} onChange={handleEditAchievementChange} />
                            <div className="flex flex-wrap gap-2">
                              <Button type="button" variant="primary" className="min-w-0 px-3 py-2" onClick={() => saveEditAchievement(item.id)}>Save</Button>
                              <Button type="button" variant="outline" className="min-w-0 px-3 py-2" onClick={cancelEditAchievement}>Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate text-base font-bold text-slate-800 dark:text-zinc-100">{item.title}</h4>
                              <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{item.event} • {item.year}</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              <Button type="button" variant="outline" className="!min-w-0 !w-24 px-3 py-2" onClick={() => startEditAchievement(item)}>Edit</Button>
                              <Button type="button" variant="danger" className="min-w-0 w-24 px-3 py-2" onClick={() => removeAchievement(item.id)}>Delete</Button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-rows-[auto_1fr]">
            <h3 className="text-xl font-extrabold text-slate-800 dark:text-zinc-100">Projects</h3>

            <div className="grid gap-4">
              <form className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/50" onSubmit={submitProject}>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Add new project</p>
                <input className="h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-800 placeholder:text-zinc-500 outline-none transition focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="name" value={projectForm.name} onChange={handleProjectChange} placeholder="Project name" required />
                <input className="h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-800 placeholder:text-zinc-500 outline-none transition focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="stack" value={projectForm.stack} onChange={handleProjectChange} placeholder="Tech stack" required />
                <Button type="submit" disabled={submittingProject}>{submittingProject ? 'Adding...' : 'Add Project'}</Button>
              </form>

              {loadingProjects ? (
                <p className="text-zinc-500 dark:text-zinc-400">Loading projects...</p>
              ) : (
                <div className="grid h-[380px] auto-rows-max gap-3 overflow-y-auto pr-1 [scrollbar-gutter:stable]">
                  {projects.length === 0 && (
                    <p className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:border-zinc-600 dark:bg-zinc-800/40 dark:text-zinc-400">
                      No projects yet. Add your first one above.
                    </p>
                  )}
                  {projects.map((item) => {
                    const isEditing = String(editingProjectId) === String(item.id);
                    return (
                      <article key={item.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-800/60 dark:hover:border-zinc-600">
                        {isEditing ? (
                          <div className="grid gap-2">
                            <input className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="name" value={editingProjectForm.name} onChange={handleEditProjectChange} />
                            <input className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-400/40 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400" name="stack" value={editingProjectForm.stack} onChange={handleEditProjectChange} />
                            <div className="flex flex-wrap gap-2">
                              <Button type="button" variant="primary" className="min-w-0 px-3 py-2" onClick={() => saveEditProject(item.id)}>Save</Button>
                              <Button type="button" variant="outline" className="min-w-0 px-3 py-2" onClick={cancelEditProject}>Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate text-base font-bold text-slate-800 dark:text-zinc-100">{item.name}</h4>
                              <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{item.stack}</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              <Button type="button" variant="outline" className="!min-w-0 !w-24 px-3 py-2" onClick={() => startEditProject(item)}>Edit</Button>
                              <Button type="button" variant="danger" className="min-w-0 w-24 px-3 py-2" onClick={() => removeProject(item.id)}>Delete</Button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export default Admin;
