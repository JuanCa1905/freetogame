import React, { useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const Login = () => {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const { token, login } = useContext(AuthContext);
  const navigate = useNavigate();

  if (token) {
    return <Navigate to="/games" replace />;
  }

  const handleSignIn = (e) => {
    e.preventDefault();
    if (user === 'admin' && password === '1234') {
      const fakeToken = "token_arcade_2026";
      login(fakeToken);
      navigate('/games'); 
    } else {
      alert("Credenciales: admin / 1234");
    }
  };

  return (
    <div style={styles.fullPage}>
      <div style={styles.loginCard}>
        <h2 style={styles.title}>🕹️ GAME LOGIN</h2>
        <form onSubmit={handleSignIn} style={styles.form}>
          <input 
            type="text" 
            placeholder="Usuario" 
            value={user}
            onChange={(e) => setUser(e.target.value)} 
            style={styles.input}
            required
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            INGRESAR AL SISTEMA
          </button>
        </form>
        <p style={{color: '#666', fontSize: '12px', marginTop: '10px'}}>
          Hint: admin / 1234
        </p>
      </div>
    </div>
  );
};

const styles = {
  fullPage: {
    height: '80vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent' // Para que no choque con tu fondo general
  },
  loginCard: {
    backgroundColor: '#1a1a2e', // Azul muy oscuro
    padding: '40px',
    borderRadius: '15px',
    border: '2px solid #00d2ff', // Borde neón
    boxShadow: '0 0 20px rgba(0, 210, 255, 0.2)',
    textAlign: 'center',
    width: '300px'
  },
  title: {
    color: '#00d2ff',
    marginBottom: '20px',
    fontFamily: 'sans-serif',
    letterSpacing: '2px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  input: {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #333',
    backgroundColor: '#0f0f1e',
    color: 'white',
    outline: 'none'
  },
  button: {
    padding: '15px',
    backgroundColor: '#00d2ff', // COLOR CIAN - DEBE VERSE SÍ O SÍ
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'block',    // Forzamos que sea un bloque
    width: '100%',       // Forzamos ancho completo
    visibility: 'visible' // Aseguramos visibilidad
  }
};

export default Login;