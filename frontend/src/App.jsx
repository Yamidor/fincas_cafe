import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'sonner';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import FarmerDashboard from './pages/FarmerDashboard';
import WorkerDashboard from './pages/WorkerDashboard';
// Importaremos otros según los creemos
import { Layout } from './components/Layout';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-parchment">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-jungleGreen"></div>
    </div>
  );

  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.rol)) return <Navigate to="/" />;

  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Toaster position="top-right" expand={true} richColors />
      <Routes>
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/" />} />

        <Route path="/admin/*" element={
          <PrivateRoute roles={['Admin']}>
            <AdminDashboard />
          </PrivateRoute>
        } />

        <Route path="/farmer/*" element={
          <PrivateRoute roles={['Caficultor']}>
            <FarmerDashboard />
          </PrivateRoute>
        } />

        <Route path="/worker/*" element={
          <PrivateRoute roles={['Obrero']}>
            <WorkerDashboard />
          </PrivateRoute>
        } />

        <Route path="/" element={
          user ? (
            user.rol === 'Admin' ? <Navigate to="/admin" /> :
              user.rol === 'Caficultor' ? <Navigate to="/farmer" /> :
                <Navigate to="/worker" />
          ) : <Navigate to="/login" />
        } />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
