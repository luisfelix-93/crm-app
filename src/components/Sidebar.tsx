import React from 'react';
import { LayoutDashboard, ShoppingBag, Users, Settings, PieChart, Store, LogOut, Utensils, Package, DollarSign } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  // Extract the current path segment to match with IDs
  const currentPath = location.pathname === '/' ? 'dashboard' : location.pathname.substring(1);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'orders', label: 'Pedidos', icon: ShoppingBag, path: '/orders' },
    { id: 'menu', label: 'Cardápio', icon: Utensils, path: '/menu' },
    { id: 'inventory', label: 'Estoque', icon: Package, path: '/inventory' },
    { id: 'finances', label: 'Financeiro', icon: DollarSign, path: '/finances' },
    { id: 'analytics', label: 'Análise de Mercado', icon: PieChart, path: '/analytics' },
    { id: 'customers', label: 'Clientes CRM', icon: Users, path: '/customers' },
    { id: 'settings', label: 'Configurações', icon: Settings, path: '/settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-center h-16 border-b border-gray-200">
          <div className="flex items-center space-x-2 text-ifood font-bold text-xl">
            <Store className="w-6 h-6" />
            <span>RestoMarket</span>
          </div>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            // Simple active check: exact match for root, or starts with for others
            const isActive = item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

            return (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-150 ${isActive
                  ? 'bg-red-50 text-ifood'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-ifood' : 'text-gray-400'}`} />
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className="flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-150 mt-4"
          >
            <LogOut className="w-5 h-5 mr-3 text-red-600" />
            Sair
          </button>
        </nav>


        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
              <span className="font-bold">GS</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Gerente Silva</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
