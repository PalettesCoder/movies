import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MovieCard = ({ movie }) => {
  return (
    <motion.div
      className="garment-stage"
      whileHover={{ y: -25, scale: 1.05 }}
      style={{
        position: 'relative',
        height: '100%',
        perspective: '3000px'
      }}
    >
      <Link to={`/movie/${movie.id}`} style={{ display: 'block', height: '100%' }}>
        <div style={{
          position: 'relative',
          aspectRatio: '2/3',
          overflow: 'hidden',
          backgroundColor: 'var(--atelier-pearl)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.04)',
          border: '1px solid var(--border-heritage)',
          borderRadius: '2px'
        }}>
          {/* Luminous Silk Highlighting Overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(115deg, rgba(255,255,255,0.5) 0%, transparent 40%, rgba(194,157,90,0.06) 100%)',
            zIndex: 2,
            pointerEvents: 'none'
          }} />
          
          <img 
            src={movie.poster} 
            alt={movie.title} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'sepia(0.08) brightness(1.06) contrast(1.02)',
              transition: 'var(--transition-operatic)'
            }}
            className="garment-artifact"
          />

          {/* Couture Metadata Reveal on Hover */}
          <div className="metadata-reveal" style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(255,255,255,0.98) 0%, transparent 70%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '4rem 3rem',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'var(--transition-grace)',
            zIndex: 3
          }}>
            <div className="mono-atelier" style={{ marginBottom: '1.5rem', letterSpacing: '6px' }}>{movie.year}</div>
            <h3 style={{ 
              fontSize: '2.4rem', 
              fontFamily: 'Playfair Display', 
              color: 'var(--text-heritage)',
              lineHeight: 1.1,
              fontWeight: 900
            }}>{movie.title}</h3>
          </div>
        </div>
      </Link>
      
      <style>{`
        .garment-stage:hover .garment-artifact {
          transform: scale(1.15);
          filter: sepia(0) brightness(1.12) contrast(1.08) !important;
        }
        .garment-stage:hover .metadata-reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </motion.div>
  );
};

export default MovieCard;
