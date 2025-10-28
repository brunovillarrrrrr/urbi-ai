import { useEffect } from "react";
import { Route, BrowserRouter as Router, Routes, Navigate } from "react-router-dom";
import UrbiCopilot from "./components/chat/UrbiCopilot";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Header } from "./components/layout/Header";
import { Dashboard } from "./pages/Dashboard";
import { Home } from "./pages/Home";
import { Insights } from "./pages/Insights";
import { Login } from "./pages/Login";
import { Proyectos } from "./pages/Proyectos";
import { SelectProfile } from "./pages/SelectProfile";
import { CopilotPage } from "./pages/CopilotPage";
import { useAuthStore } from "./store/authStore";

function App() {
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe();
  }, [initAuth]);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Header />
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* Ruta de selección de perfil (protegida pero sin rol) */}
          <Route
            path="/seleccionar-perfil"
            element={
              <ProtectedRoute>
                <SelectProfile />
              </ProtectedRoute>
            }
          />

          {/* Ruta para usuarios con perfil "Personal" */}
          <Route
            path="/copiloto"
            element={
              <ProtectedRoute allowedRoles={['personal']}>
                <CopilotPage />
              </ProtectedRoute>
            }
          />

          {/* Ruta para usuarios con perfil "Empresa" y "Arquitectura" */}
          <Route
            path="/mapa"
            element={
              <ProtectedRoute allowedRoles={['empresa', 'arquitectura']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Ruta solo para usuarios con perfil "Arquitectura" */}
          <Route
            path="/insights"
            element={
              <ProtectedRoute allowedRoles={['arquitectura']}>
                <Insights />
              </ProtectedRoute>
            }
          />

          {/* Ruta para proyectos (todos los usuarios autenticados) */}
          <Route
            path="/proyectos"
            element={
              <ProtectedRoute>
                <Proyectos />
              </ProtectedRoute>
            }
          />

          {/* Redirigir /dashboard a la ruta correspondiente según el rol */}
          <Route path="/dashboard" element={<Navigate to="/mapa" replace />} />
        </Routes>

        {/* Chat flotante solo para perfiles empresa y arquitectura */}
        <UrbiCopilot />
      </div>
    </Router>
  );
}

export default App;