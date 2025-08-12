import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tables from './pages/Tables';
import Menu from './pages/Menu';
import Orders from './pages/Orders';
import Kitchen from './pages/Kitchen';
import Cashier from './pages/Cashier';
import Inventory from './pages/Inventory';
import Users from './pages/Users';
import Login from './pages/Login'; // Importar el componente de Login
import LoadingSpinner from './components/LoadingSpinner'; // Asegúrate de que este componente exista

// Componente de ruta privada
const PrivateRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null); // null: cargando, false: no autenticado, true: autenticado

  useEffect(() => {
    // Aquí deberías verificar la sesión de Supabase.
    // Por ahora, simularemos la autenticación con localStorage.
    const userId = localStorage.getItem('user_id');
    if (userId) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  if (isAuthenticated === null) {
    return <LoadingSpinner />; // Muestra un spinner mientras verifica la autenticación
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/tables" element={<Tables />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/kitchen" element={<Kitchen />} />
                  <Route path="/cashier" element={<Cashier />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/users" element={<Users />} />
                  {/* Aquí irán más rutas a medida que construyas tu imperio */}
                  <Route path="*" element={<h1 className="text-4xl font-bold text-red-500 p-8">404 - Página no encontrada. ¿Te perdiste en la cocina?</h1>} />
                </Routes>
              </Layout>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}