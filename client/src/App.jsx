import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import HomePage from './pages/public/HomePage';
import PostDetailPage from './pages/public/PostDetailPage';
import NotFoundPage from './pages/public/NotFoundPage';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProfile from './pages/admin/AdminProfile';
import AdminProjects from './pages/admin/AdminProjects';
import AdminResourceManager from './pages/admin/AdminResourceManager';
import { resourceConfigs } from './pages/admin/resourceConfigs';
import AdminResumes from './pages/admin/AdminResumes';
import AdminMedia from './pages/admin/AdminMedia';
import AdminMessages from './pages/admin/AdminMessages';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog/:slug" element={<PostDetailPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="skills" element={<AdminResourceManager config={resourceConfigs.skills} />} />
                <Route path="education" element={<AdminResourceManager config={resourceConfigs.education} />} />
                <Route path="experience" element={<AdminResourceManager config={resourceConfigs.experience} />} />
                <Route path="achievements" element={<AdminResourceManager config={resourceConfigs.achievements} />} />
                <Route path="certificates" element={<AdminResourceManager config={resourceConfigs.certificates} />} />
                <Route path="posts" element={<AdminResourceManager config={resourceConfigs.posts} />} />
                <Route path="testimonials" element={<AdminResourceManager config={resourceConfigs.testimonials} />} />
                <Route path="resumes" element={<AdminResumes />} />
                <Route path="media" element={<AdminMedia />} />
                <Route path="messages" element={<AdminMessages />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
