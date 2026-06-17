import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { getSession } from './utils/auth';

/* Components */
import ProtectedRoute from './components/ProtectedRoute';
import PublicNavbar from './components/PublicNavbar';
import Navbar from './components/Navbar';

/* Pages */
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Home from './pages/Home';
import ReadBlog from './pages/ReadBlog';
import WriteBlog from './pages/WriteBlog';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';

const PUBLIC_PATHS = ['/', '/login', '/register'];

/**
 * Inner shell that reads the current location and renders the appropriate
 * navbar plus all application routes.
 */
function AppShell() {
  const location = useLocation();
  const session = getSession();
  const isPublicRoute = PUBLIC_PATHS.includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar selection */}
      {isPublicRoute || !session ? <PublicNavbar /> : <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes (authenticated users) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/blogs" element={<Home />} />
          <Route path="/write" element={<WriteBlog />} />
          <Route path="/edit/:id" element={<WriteBlog />} />
          <Route path="/blog/:id" element={<ReadBlog />} />
        </Route>

        {/* Admin-only routes */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/users" element={<UserManagement />} />
        </Route>
      </Routes>
    </div>
  );
}

/**
 * Root application component.
 * Owns the BrowserRouter so no other file needs to provide one.
 */
function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
