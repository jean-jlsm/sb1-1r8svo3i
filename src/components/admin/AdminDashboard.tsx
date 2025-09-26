import React, { useState } from 'react';
import { Users, Package, ShoppingCart, CreditCard, Truck, BarChart3, Plus, Search, Filter } from 'lucide-react';
import CustomersManagement from './CustomersManagement';
import ProductsManagement from './ProductsManagement';
import OrdersManagement from './OrdersManagement';
import PaymentsManagement from './PaymentsManagement';

type AdminSection = 'overview' | 'customers' | 'products' | 'orders' | 'payments' | 'shipping';

const AdminDashboard: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AdminSection>('overview');

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'shipping', label: 'Shipping', icon: Truck },
  ] as const;

  const stats = [
    { label: 'Total Customers', value: '2,847', change: '+12%', color: 'blue' },
    { label: 'Active Orders', value: '156', change: '+8%', color: 'green' },
    { label: 'Products', value: '342', change: '+3%', color: 'purple' },
    { label: 'Revenue', value: '$24,890', change: '+15%', color: 'orange' },
  ];

  const renderContent = () => {
    switch (currentSection) {
      case 'customers':
        return <CustomersManagement />;
      case 'products':
        return <ProductsManagement />;
      case 'orders':
        return <OrdersManagement />;
      case 'payments':
        return <PaymentsManagement />;
      case 'shipping':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Management</h2>
            <div className="text-center py-12">
              <Truck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Shipping management interface coming soon...</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                      <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change} vs last month
                      </p>
                    </div>
                    <div className={`h-12 w-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                      <div className={`h-6 w-6 bg-${stat.color}-500 rounded`}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">Order #TW{1000 + i}</p>
                        <p className="text-sm text-gray-600">Customer {i}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-800">${(Math.random() * 200 + 50).toFixed(2)}</p>
                        <span className="inline-block px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                          Confirmed
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Low Stock Products</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Seal-It Bowl 2.5L', stock: 5, color: 'red' },
                    { name: 'FreshKeeper Container', stock: 12, color: 'orange' },
                    { name: 'Modular Mates Set', stock: 8, color: 'red' },
                    { name: 'TupperCare Bottle', stock: 15, color: 'orange' },
                  ].map((product, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">{product.name}</p>
                        <p className="text-sm text-gray-600">Stock: {product.stock} units</p>
                      </div>
                      <span className={`inline-block px-2 py-1 text-xs bg-${product.color}-100 text-${product.color}-800 rounded-full`}>
                        Low Stock
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Admin Dashboard</h2>
          <p className="text-sm text-gray-600">Manage your Tupperware store</p>
        </div>
        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id as AdminSection)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-all ${
                  currentSection === item.id
                    ? 'bg-blue-50 border-r-2 border-blue-500 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;