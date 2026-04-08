import { createContext, useState } from 'react';

// Creamos el contexto para el estado global
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Estado global: Intenta leer el token del localStorage al iniciar la app
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Función para iniciar sesión (Simula la respuesta del servidor)
  const login = (userToken) => {
    setToken(userToken);
    localStorage.setItem('token', userToken); // Persistencia: se guarda en el navegador
  };

  // Función para cerrar sesión
  const logout = () => {
    setToken(null);
    localStorage.removeItem('token'); // Limpiamos la sesión del navegador
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};