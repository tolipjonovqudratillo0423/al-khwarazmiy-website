import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const MissionPage = lazy(() => import('./pages/MissionPage'));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'));
const PresidencyPage = lazy(() => import('./pages/PresidencyPage'));
const DirectionsPage = lazy(() => import('./pages/DirectionsPage'));
const WebDirectionPage = lazy(() => import('./pages/WebDirectionPage'));
const MobileDirectionPage = lazy(() => import('./pages/MobileDirectionPage'));
const GraphicsDirectionPage = lazy(() => import('./pages/GraphicsDirectionPage'));
const NetworkDirectionPage = lazy(() => import('./pages/NetworkDirectionPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const DormitoryPage = lazy(() => import('./pages/DormitoryPage'));
const StudentOrganizationsPage = lazy(() => import('./pages/StudentOrganizationsPage'));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage'));
const NewsListPage = lazy(() => import('./pages/NewsListPage'));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isAdminDashboard = location.pathname.startsWith('/al-xorazmiy-fer') && location.pathname !== '/admin-login';
  const isAdminLogin = location.pathname === '/admin-al-xorazmiy-fer-login';

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-poppins selection:bg-brand-blue selection:text-white">
      <ScrollToTop />
      
      {/* Hide header and footer in admin panel for a clean professional dashboard experience */}
      {!isAdminDashboard && !isAdminLogin && <Header />}

      <main className="flex-grow">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<Navigate to="/maqsad-vazifalar" replace />} />
            <Route path="/history" element={<Navigate to="/maqsad-vazifalar" replace />} />
            <Route path="/maqsad-vazifalar" element={<MissionPage />} />
            <Route path="/rahbariyat" element={<LeadershipPage />} />
            <Route path="/documents" element={<Navigate to="/maqsad-vazifalar" replace />} />
            <Route path="/fotogalereya" element={<Navigate to="/maqsad-vazifalar" replace />} />
            <Route path="/prezidentlik" element={<PresidencyPage />} />
            <Route path="/fan-yonalishlari" element={<DirectionsPage />} />
            <Route path="/web" element={<WebDirectionPage />} />
            <Route path="/mobil" element={<MobileDirectionPage />} />
            <Route path="/grafika" element={<GraphicsDirectionPage />} />
            <Route path="/tarmoq" element={<NetworkDirectionPage />} />
            <Route path="/oquv-dasturlari" element={<CurriculumPage />} />
            <Route path="/olympics" element={<Navigate to="/fan-yonalishlari" replace />} />
            <Route path="/yotoqxona" element={<DormitoryPage />} />
            <Route path="/oquvchilar-tashkilotlari" element={<StudentOrganizationsPage />} />
            <Route path="/maktab-tadbirlari" element={<Navigate to="/" replace />} />
            <Route path="/qabul-tartibi" element={<AdmissionsPage />} />
            <Route path="/yangiliklar" element={<NewsListPage />} />
            <Route path="/yangiliklar/:id" element={<NewsDetailPage />} />
            <Route path="/kontaktlar" element={<ContactPage />} />
            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminDashboard && !isAdminLogin && <Footer />}
    </div>
  );
}
