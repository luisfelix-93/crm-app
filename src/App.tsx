import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import Settings from './pages/Settings';
import { Menu } from 'lucide-react';

// Placeholder for missing pages
const ComingSoon: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
      <div className="bg-white p-8 rounded-full shadow-sm mb-4">
        <Menu className="w-12 h-12 text-gray-300" />
      </div>
      <h2 className="text-xl font-semibold text-gray-700">Módulo em Desenvolvimento</h2>
      <p className="mt-2 text-gray-400">Esta funcionalidade estará disponível em breve.</p>
    </div>
  );
};

const App: React.FC = () => {
  // Simple auth state for demonstration. 
  // In a real app, this should be in a Context or come from localStorage/cookie.
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <Login onLogin={() => setIsAuthenticated(true)} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <MainLayout />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="customers" element={<Customers />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};


export default App;
