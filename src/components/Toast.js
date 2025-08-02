import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const toastColors = {
  success: '#27ae60',
  error: '#e74c3c',
  info: '#667eea',
};

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="toast-notification"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            background: toastColors[type] || toastColors.info,
            color: '#fff',
            position: 'fixed',
            bottom: '2.5rem',
            right: '2.5rem',
            zIndex: 9999,
            borderRadius: '10px',
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            fontWeight: 600,
            boxShadow: '0 4px 24px rgba(44,62,80,0.12)',
            minWidth: '220px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.7rem',
          }}
          role="alert"
        >
          {message}
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontWeight: 700,
              fontSize: '1.2rem',
              marginLeft: '1rem',
              cursor: 'pointer',
            }}
            aria-label="Close notification"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;