import React from 'react';

const Toast = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? '#27ae60' : '#e74c3c';

  return (
    <div style={{ ...styles.toast, backgroundColor: bgColor }}>
      <p>{message}</p>
      <button onClick={onClose} style={styles.closeBtn}>✕</button>
    </div>
  );
};

const styles = {
  toast: {
    position: 'fixed',
    top: '80px',
    right: '20px',
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '1rem 1.5rem',
    borderRadius: '4px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    maxWidth: '400px',
    zIndex: 1000,
  },
  closeBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '1.2rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
};

export default Toast;
