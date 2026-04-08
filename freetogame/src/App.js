import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Loader from './components/Loader/Loader';

// 1. IMPORTAMOS EL CONTEXTO Y EL COMPONENTE DE PROTECCIÓN
import { AuthProvider } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';

// Lazy loading de las páginas (Asegúrate de que los nombres coincidan con tus archivos .jsx)
const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const GameDetails = lazy(() => import('./pages/GameDetails'));
const Profile = lazy(() => import('./pages/Profile')); // Asegúrate de haber creado Profile.jsx en /pages
const Login = lazy(() => import('./Login'));

function App() {
  return (
    // 2. ENVOLVEMOS LA APP CON EL PROVIDER PARA EL ESTADO GLOBAL
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Suspense fallback={<Loader fullScreen />}>
              <Routes>
                {/* RUTA PÚBLICA */}
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Home />} />

                {/* 3. RUTAS PROTEGIDAS */}
                <Route 
                  path="/games" 
                  element={
                    <ProtectedRoute>
                      <Explore />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/game/:id" 
                  element={
                    <ProtectedRoute>
                      <GameDetails />
                    </ProtectedRoute>
                  } 
                />

                <Route 
                  path="/profile" 
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } 
                />

                {/* Redirección por defecto: si no conoce la ruta o no hay sesión, al login */}
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;