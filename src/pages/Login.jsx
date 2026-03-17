import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { loginUser } from '../api/authApi';
import { motion } from 'framer-motion';
import { Diamond, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await loginUser(form);
      login(res.data.token);
      navigate('/');
    } catch (err) {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #fff 0%, var(--atelier-ivory) 100%)',
      padding: '2rem',
      paddingLeft: '8rem'
    }}>
      {/* Volumetric Ray Curtain */}
      <div className="god-ray-curtain" />

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '800px',
          padding: '12rem 8rem',
          textAlign: 'center',
          borderRadius: '0px'
        }}
      >
        <div style={{
          width: '160px',
          height: '160px',
          background: 'var(--atelier-champagne)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 8rem',
          color: 'var(--atelier-gold)',
          boxShadow: '0 40px 80px rgba(194,157,90,0.15)'
        }}>
           <ShieldCheck size={80} strokeWidth={0.5} />
        </div>

        <h1 className="gold-foil" style={{ fontSize: '5rem', marginBottom: '3rem', fontWeight: 900 }}>AUTHENTICATE</h1>
        <p className="serif-heritage" style={{ fontSize: '2.2rem', color: 'var(--text-soft)', marginBottom: '10rem' }}>
          Identify yourself to the Eternal Cinematic Atelier.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          <div style={{ position: 'relative' }}>
            <input 
              type="text" 
              placeholder="IDENTITY" 
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              style={atelierInputStyle}
            />
          </div>
          
          <div style={{ position: 'relative' }}>
            <input 
              type="password" 
              placeholder="SECRET SEAL" 
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={atelierInputStyle}
            />
          </div>

          {error && <div className="mono-atelier" style={{ color: 'var(--atelier-rose)', fontSize: '1rem' }}>ACCESS DENIED.</div>}

          <button 
            type="submit" 
            style={{
              background: 'var(--text-heritage)',
              color: 'white',
              padding: '2.5rem',
              fontWeight: 900,
              fontSize: '1.2rem',
              letterSpacing: '8px',
              marginTop: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2.5rem'
            }}
          >
            {isLoading ? '...' : (
              <>ENTER ATELIER <ArrowRight size={28} /></>
            )}
          </button>
        </form>

        <div className="mono-atelier" style={{ marginTop: '8rem', fontSize: '0.9rem', opacity: 0.25 }}>
           PRESTIGE ARCHIVE ENTRANCE
        </div>
      </motion.div>
    </div>
  );
};

const atelierInputStyle = {
  width: '100%',
  background: 'none',
  border: 'none',
  borderBottom: '1px solid var(--atelier-champagne)',
  padding: '2rem 0',
  color: 'var(--text-heritage)',
  fontFamily: 'Playfair Display',
  fontSize: '2rem',
  letterSpacing: '4px',
  outline: 'none',
  textAlign: 'center',
  transition: 'all 0.6s ease',
  fontStyle: 'italic'
};

export default Login;
