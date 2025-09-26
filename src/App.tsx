import React, { useState } from 'react';
import { ShoppingBag, Settings, Home, Users, Package, ShoppingCart, Heart } from 'lucide-react';
import AdminDashboard from './components/admin/AdminDashboard';
import SalesInterface from './components/sales/SalesInterface';

function App() {
  const [currentView, setCurrentView] = useState<'sales' | 'admin'>('sales');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-500 p-2 rounded-lg">
                <ShoppingBag className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                  Tupperware
                </h1>
                <p className="text-xs text-gray-500">Premium Storage Solutions</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setCurrentView('sales')}
                className={`px-6 py-2 rounded-md flex items-center space-x-2 transition-all ${
                  currentView === 'sales'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
                }`}
              >
                <Home className="h-4 w-4" />
                <span className="font-medium">Sales</span>
              </button>
              <button
                onClick={() => setCurrentView('admin')}
                className={`px-6 py-2 rounded-md flex items-center space-x-2 transition-all ${
                  currentView === 'admin'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
                }`}
              >
                <Settings className="h-4 w-4" />
                <span className="font-medium">Admin</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen">
        {currentView === 'admin' ? <AdminDashboard /> : <SalesInterface />}
      </main>
    </div>
  );
}

export default App;