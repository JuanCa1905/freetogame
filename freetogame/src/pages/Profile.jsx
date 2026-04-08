import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext'; // Ajusta la ruta si es necesario

const Profile = () => {
  const { token, logout } = useContext(AuthContext);

  // Simulamos datos del usuario basados en el token
  const userData = {
    username: "Admin_Gamer",
    level: 42,
    rank: "Pro Player",
    joinDate: "Abril 2026",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" // Generador de avatar aleatorio
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <img src={userData.avatar} alt="Avatar" style={styles.avatar} />
          <h2 style={styles.username}>{userData.username}</h2>
          <span style={styles.badge}>{userData.rank}</span>
        </div>

        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Nivel</span>
            <span style={styles.statValue}>{userData.level}</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Miembro desde</span>
            <span style={styles.statValue}>{userData.joinDate}</span>
          </div>
        </div>

        <div style={styles.tokenBox}>
          <p style={styles.tokenTitle}>Sesión activa (Token):</p>
          <code>{token.substring(0, 15)}...</code>
        </div>

        <button onClick={logout} style={styles.logoutBtn}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '40px', color: '#fff' },
  card: { backgroundColor: '#1a1a2e', padding: '30px', borderRadius: '20px', width: '350px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', textAlign: 'center' },
  avatar: { width: '100px', height: '100px', borderRadius: '50%', border: '3px solid #00d2ff', marginBottom: '15px' },
  username: { margin: '10px 0 5px 0', fontSize: '24px' },
  badge: { backgroundColor: '#00d2ff', color: '#1a1a2e', padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  statsContainer: { display: 'flex', justifyContent: 'space-around', margin: '25px 0', borderTop: '1px solid #333', paddingTop: '20px' },
  statBox: { display: 'flex', flexDirection: 'column' },
  statLabel: { fontSize: '12px', color: '#aaa' },
  statValue: { fontSize: '18px', fontWeight: 'bold', color: '#00d2ff' },
  tokenBox: { backgroundColor: '#0f0f1e', padding: '10px', borderRadius: '8px', marginBottom: '20px' },
  tokenTitle: { fontSize: '11px', color: '#666', margin: '0' },
  logoutBtn: { backgroundColor: '#ff4b2b', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }
};

export default Profile;