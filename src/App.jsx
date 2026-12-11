import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import BlogPage from './pages/BlogPage'
import BlogPost from './pages/BlogPost'
import ProjectDetail from './pages/ProjectDetail'
import ExperiencePage from './pages/ExperiencePage'
import NotFound from './pages/NotFound'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageGeneral from './pages/admin/ManageGeneral'
import ManageHero from './pages/admin/ManageHero'
import ManageExperience from './pages/admin/ManageExperience'
import ManageProjects from './pages/admin/ManageProjects'
import ManageSkills from './pages/admin/ManageSkills'
import ManageEducation from './pages/admin/ManageEducation'
import ManageBlog from './pages/admin/ManageBlog'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import { useData } from './context/DataContext'

function App() {
  const { error, incrementViews } = useData();

  useEffect(() => {
    // Only increment views once per session, and ignore admin routes
    if (!window.location.pathname.startsWith('/admin')) {
      const hasVisited = sessionStorage.getItem('portfolio_visited');
      if (!hasVisited) {
        incrementViews();
        sessionStorage.setItem('portfolio_visited', 'true');
      }
    }
  }, [incrementViews]);

  useEffect(() => {
    if (error) {
      console.warn("App starting in offline mode: ", error);
    }
  }, [error]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/projects" element={<Layout><ProjectsPage /></Layout>} />
        <Route path="/projects/:projectId" element={<Layout><ProjectDetail /></Layout>} />
        <Route path="/experience" element={<Layout><ExperiencePage /></Layout>} />
        <Route path="/blog" element={<Layout><BlogPage /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />
        <Route path="/writing" element={<Layout><BlogPage /></Layout>} />
        <Route path="/writing/:slug" element={<Layout><BlogPost /></Layout>} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          } 
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="general" element={<ManageGeneral />} />
          <Route path="hero" element={<ManageHero />} />
          <Route path="experience" element={<ManageExperience />} />
          <Route path="projects" element={<ManageProjects />} />
          <Route path="skills" element={<ManageSkills />} />
          <Route path="education" element={<ManageEducation />} />
          <Route path="blog" element={<ManageBlog />} />
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
    </>
  )
}

export default App
