import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, Plus, Search, Sparkles, Feather } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.header 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="thread-nav"
      initial={{ width: '2px' }}
      animate={{ 
        width: isHovered ? '9rem' : '2px',
        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        borderRight: isHovered ? '1px solid var(--border-heritage)' : 'none'
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6rem 0',
        backdropFilter: isHovered ? 'blur(60px)' : 'none',
        transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: 'all',
        overflow: 'hidden'
      }}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 2
            }}
          >
            <Link to="/" style={{ 
              fontFamily: 'Playfair Display', 
              fontSize: '2.4rem', 
              fontWeight: 900, 
              color: 'var(--atelier-gold)',
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              letterSpacing: '12px'
            }}>
              ATELIER.
            </Link>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6rem',
              alignItems: 'center'
            }}>
              {['HOME', 'ARCHIVE', 'SEARCH'].map((item) => {
                const isActive = location.pathname === (item === 'HOME' ? '/' : `/${item.toLowerCase()}`);
                return (
                  <Link 
                    key={item}
                    to={item === 'HOME' ? '/' : `/${item.toLowerCase()}`}
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      letterSpacing: '8px',
                      color: isActive ? 'var(--text-heritage)' : 'var(--text-muted)',
                      textShadow: isActive ? '0 0 20px rgba(194,157,90,0.2)' : 'none',
                      transition: 'all 0.4s ease'
                    }}
                  >
                    {item}
                  </Link>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', alignItems: 'center' }}>
              {isAuthenticated ? (
                <>
                  <Link to="/add">
                    <Plus size={26} color="var(--atelier-gold)" strokeWidth={1.5} />
                  </Link>
                  <button onClick={handleLogout}>
                    <LogOut size={22} color="var(--atelier-rose)" strokeWidth={1.5} />
                  </button>
                </>
              ) : (
                <Link to="/login">
                  <User size={26} color="var(--atelier-gold)" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Thread Clues when minimal */}
      {!isHovered && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          opacity: 0.2
        }}>
           {[...Array(8)].map((_, i) => (
             <div key={i} style={{ width: '4px', height: '12px', backgroundColor: 'var(--atelier-gold)', borderRadius: '100px' }} />
           ))}
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
