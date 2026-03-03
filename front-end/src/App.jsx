import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Admin from './pages/Admin';
import About from './pages/About';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Projects from './pages/Projects';
import { portfolioApi } from './services/portfolioApi';

function App() {
  const [achievements, setAchievements] = useState([]);
  const [projects, setProjects] = useState([]);

  const [loadingAchievements, setLoadingAchievements] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const [achievementError, setAchievementError] = useState('');
  const [projectError, setProjectError] = useState('');

  useEffect(() => {
    const loadAchievements = async () => {
      try {
        setLoadingAchievements(true);
        setAchievementError('');
        const data = await portfolioApi.getAchievements();
        setAchievements(data);
      } catch (error) {
        setAchievementError(error.message);
      } finally {
        setLoadingAchievements(false);
      }
    };

    const loadProjects = async () => {
      try {
        setLoadingProjects(true);
        setProjectError('');
        const data = await portfolioApi.getProjects();
        setProjects(data);
      } catch (error) {
        setProjectError(error.message);
      } finally {
        setLoadingProjects(false);
      }
    };

    loadAchievements();
    loadProjects();
  }, []);

  const addAchievement = async (payload) => {
    const created = await portfolioApi.createAchievement(payload);
    setAchievements((prev) => [created, ...prev]);
  };

  const updateAchievement = async (id, payload) => {
    const updated = await portfolioApi.updateAchievement(id, payload);
    setAchievements((prev) => prev.map((item) => (String(item.id) === String(id) ? updated : item)));
  };

  const deleteAchievement = async (id) => {
    await portfolioApi.deleteAchievement(id);
    setAchievements((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  const addProject = async (payload) => {
    const created = await portfolioApi.createProject(payload);
    setProjects((prev) => [created, ...prev]);
  };

  const updateProject = async (id, payload) => {
    const updated = await portfolioApi.updateProject(id, payload);
    setProjects((prev) => prev.map((item) => (String(item.id) === String(id) ? updated : item)));
  };

  const deleteProject = async (id) => {
    await portfolioApi.deleteProject(id);
    setProjects((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <Home
              projects={projects}
              achievements={achievements}
              loadingProjects={loadingProjects}
              loadingAchievements={loadingAchievements}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects projects={projects} loading={loadingProjects} error={projectError} />} />
        <Route
          path="/achievements"
          element={<Achievements achievements={achievements} loading={loadingAchievements} error={achievementError} />}
        />
        <Route
          path="/admin"
          element={
            <Admin
              achievements={achievements}
              projects={projects}
              loadingAchievements={loadingAchievements}
              loadingProjects={loadingProjects}
              achievementError={achievementError}
              projectError={projectError}
              onAddAchievement={addAchievement}
              onUpdateAchievement={updateAchievement}
              onDeleteAchievement={deleteAchievement}
              onAddProject={addProject}
              onUpdateProject={updateProject}
              onDeleteProject={deleteProject}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;