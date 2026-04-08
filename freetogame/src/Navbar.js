import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContext'; 

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.linkLogo}>FREETOGAME</Link>
      </div>
      
      <div style={styles.menu}>
        <Link to="/" style={styles.link}>HOME</Link>
        <Link to="/games" style={styles.link}>EXPLORE</Link>
        
        {/* BOTONES PERMANENTES - SIEMPRE VISIBLES */}
        <Link to="/profile" style={styles.link}>MI PERFIL</Link>
        
        <button onClick={handleLogout} style={styles.logoutBtn}>
          CERRAR SESIÓN
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px 50px',
    backgroundColor: '#0b0e13', 
    alignItems: 'center',
    borderBottom: '1px solid #333',
    position: 'relative',
    zIndex: 1000
  },
  logo: { fontWeight: 'bold', fontSize: '20px' },
  linkLogo: { color: '#00d2ff', textDecoration: 'none' },
  menu: { display: 'flex', gap: '25px', alignItems: 'center' },
  link: {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  logoutBtn: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '8px 18px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    boxShadow: '0 0 10px rgba(233, 69, 96, 0.5)'
  }
};

export default Navbar;