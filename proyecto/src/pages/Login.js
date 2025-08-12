import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, LogIn, Utensils, XCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      console.log('Intentando iniciar sesión para el usuario:', username);
      console.log('Conectando a Supabase URL:', supabase.supabaseUrl);
      console.log('Usando Supabase Anon Key (parcial):', supabase.supabaseKey ? supabase.supabaseKey.substring(0, 10) + '...' : 'N/A');

      // Primero, obtener el usuario por username
      console.log('Consultando la tabla "users" para el username:', username);
      const { data: users, error: userError } = await supabase
        .from('users')
        .select('id, password, role_id')
        .eq('username', username)
        .single();

      if (userError) {
        console.error('Error al consultar usuario en Supabase:', userError.message);
        throw new Error('Error de conexión o usuario no encontrado.');
      }
      
      if (!users) {
        console.log('Usuario no encontrado en la base de datos.');
        throw new Error('Usuario o contraseña incorrectos.');
      }

      console.log('Usuario encontrado. Verificando contraseña...');
      // Aquí deberías comparar la contraseña hasheada.
      // Por ahora, como no tenemos un sistema de hash en el frontend,
      // vamos a simularlo con una comparación directa.
      // En un entorno real, NUNCA harías esto. La contraseña hasheada
      // se verificaría en el backend o con una función de Supabase.
      if (users.password !== password) { // ESTO ES SOLO PARA PRUEBAS. CAMBIAR EN PRODUCCIÓN.
        console.log('Contraseña incorrecta para el usuario:', username);
        throw new Error('Usuario o contraseña incorrectos.');
      }

      console.log('Contraseña verificada. Inicio de sesión exitoso para el usuario:', username);
      // Simular inicio de sesión exitoso y guardar sesión (esto es un placeholder)
      // En un sistema real, Supabase manejaría la sesión con auth.signInWithPassword
      // o similar, que verificaría el hash de la contraseña.
      // Para este ejemplo, simplemente redirigimos si la "contraseña" coincide.
      localStorage.setItem('user_id', users.id);
      localStorage.setItem('user_role_id', users.role_id);
      
      console.log('Redirigiendo al dashboard...');
      // Redirigir al dashboard
      navigate('/');

    } catch (err) {
      console.error('Error general en el proceso de login:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring", damping: 15, stiffness: 100 }}
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md border border-gray-200"
      >
        <div className="text-center mb-8">
          <Utensils className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">SoftRestaurant</h2>
          <p className="text-gray-500">Inicia sesión para gestionar tu imperio culinario.</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-6"
          >
            <span className="block sm:inline">{error}</span>
            <span className="absolute top-0 bottom-0 right-0 px-4 py-3" onClick={() => setError(null)}>
              <XCircle className="w-5 h-5 cursor-pointer" />
            </span>
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-gray-700 text-sm font-medium mb-2">Usuario</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                placeholder="Tu nombre de usuario"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-2">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                placeholder="Tu contraseña secreta"
                required
              />
            </div>
          </div>
          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? <LoadingSpinner /> : (
              <>
                <LogIn className="w-5 h-5" />
                <span>Iniciar Sesión</span>
              </>
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;