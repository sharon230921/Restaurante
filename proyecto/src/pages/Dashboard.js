import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Table, DollarSign, Package, Users, ChefHat } from 'lucide-react'; // Asegurarse de que todos los iconos estén importados

const Dashboard = () => {
  const stats = [
    { name: 'Órdenes Pendientes', value: '5', icon: ChefHat, color: 'bg-red-500', textColor: 'text-red-700' },
    { name: 'Mesas Ocupadas', value: '3', icon: Table, color: 'bg-blue-500', textColor: 'text-blue-700' },
    { name: 'Ventas Hoy', value: '$1,250', icon: DollarSign, color: 'bg-green-500', textColor: 'text-green-700' },
    { name: 'Productos Bajos', value: '2', icon: Package, color: 'bg-yellow-500', textColor: 'text-yellow-700' },
  ];

  return (
    <div className="space-y-8">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-extrabold text-gray-900 mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-700"
      >
        Bienvenido a SoftRestaurant
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-xl p-6 flex items-center space-x-4 border border-gray-200 transform hover:scale-105 transition-transform duration-300"
          >
            <div className={`p-4 rounded-full ${stat.color} bg-opacity-20`}>
              <stat.icon className={`w-8 h-8 ${stat.textColor}`} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.name}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Actividad Reciente</h3>
        <ul className="space-y-3">
          <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Orden #101 - Mesa 2 (Preparando)</span>
            <span className="text-sm text-gray-500">Hace 5 minutos</span>
          </li>
          <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Inventario: Salmón bajo</span>
            <span className="text-sm text-gray-500">Hace 30 minutos</span>
          </li>
          <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Nueva reserva - Mesa 3</span>
            <span className="text-sm text-gray-500">Hace 1 hora</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Dashboard;