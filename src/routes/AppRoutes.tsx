import { lazy, Suspense, useLayoutEffect, type ReactNode } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Loader from '@/components/common/Loader';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';

const LandPartnership = lazy(() => import('@/pages/land-partnership/LandPartnership'));
const About = lazy(() => import('@/pages/about/About'));
const SolarPower = lazy(() => import('@/pages/solar-power/SolarPower'));
const IntegratedFarming = lazy(() => import('@/pages/integrated-farming/IntegratedFarming'));
const Projects = lazy(() => import('@/pages/projects/Projects'));
const Solutions = lazy(() => import('@/pages/solutions/Solutions'));
const Contact = lazy(() => import('@/pages/contact/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/privacy-policy/PrivacyPolicy'));
const Terms = lazy(() => import('@/pages/terms/Terms'));
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function RouteFallback() {
  return (
    <div className="route-fallback">
      <Loader />
    </div>
  );
}

/** New pages open at the top, as the design's page links do. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Public website: shared header and footer around each page. */
function SiteLayout() {
  return (
    <div className="site">
      <Header />
      <main>
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to={ROUTES.dashboard} replace />;
  return <>{children}</>;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<LandPartnership />} />
          <Route path={ROUTES.about} element={<About />} />
          <Route path={ROUTES.solarPower} element={<SolarPower />} />
          <Route path={ROUTES.integratedFarming} element={<IntegratedFarming />} />
          <Route path={ROUTES.projects} element={<Projects />} />
          <Route path={ROUTES.solutions} element={<Solutions />} />
          <Route path={ROUTES.contact} element={<Contact />} />
          <Route path={ROUTES.privacy} element={<PrivacyPolicy />} />
          <Route path={ROUTES.terms} element={<Terms />} />
          <Route
            path={ROUTES.login}
            element={
              <GuestOnly>
                <Login />
              </GuestOnly>
            }
          />
          <Route
            path={ROUTES.register}
            element={
              <GuestOnly>
                <Register />
              </GuestOnly>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route
          path={ROUTES.dashboard}
          element={
            <RequireAuth>
              <Suspense fallback={<RouteFallback />}>
                <Dashboard />
              </Suspense>
            </RequireAuth>
          }
        />
      </Routes>
    </>
  );
}
