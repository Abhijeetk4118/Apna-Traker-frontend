import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AppAboutPage from './pages/AppAboutPage';
import BrandsPage from './pages/BrandsPage';
import ItemsPage from './pages/ItemsPage';
import Login from './pages/Login';
import ProtectedRoute from './routes/ProtectedRoute';
import AppLayout from './components/AppLayout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<AppAboutPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/brand/:id" element={<ItemsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
