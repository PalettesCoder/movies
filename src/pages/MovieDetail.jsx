import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';
import { useAuth } from '../auth/AuthContext';
import { Star, History, Watch, Feather, Bookmark, Diamond, Sparkles, Shapes } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMovie, addReview } = useMovies();
  const { isAuthenticated } = useAuth();
  const movie = getMovie(id);

  const [reviewText, setReviewText] = useState('');
  const [personalRating, setPersonalRating] = useState(5);

  if (!movie) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h1 className="mono-atelier">ARTIFACT NOT FOUND.</h1></div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reviewText) return;
    addReview(movie.id, { user: 'Harsha', rating: personalRating, text: reviewText });
    setReviewText('');
  };

  return (
    <div style={{ paddingLeft: '2px', backgroundColor: 'var(--atelier-white)', minHeight: '100vh', paddingBottom: '40rem' }}>
      
      {/* 2. Movie Detail Page — The Poetic Unveiling */}
      <section style={{ 
        height: '115vh', 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Softest Luminous Glow Backdrop */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${movie.poster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(150px) brightness(1.15) saturate(0.2)',
          opacity: 0.1,
          zIndex: 0
        }} />
        <div className="god-ray-curtain" />

        <div className="container" style={{ 
          height: '100%', 
          display: 'grid', 
          gridTemplateColumns: 'minmax(600px, 700px) 1fr', 
          alignItems: 'center', 
          gap: '15rem',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Left: Sheer Curtain Reveal Poster on Crystal Stand */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, x: -150, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              boxShadow: '0 120px 240px rgba(194,157,90,0.18)',
              borderRadius: '1px',
              overflow: 'hidden',
              border: '1px solid var(--border-heritage)',
              backgroundColor: 'white',
              position: 'relative'
            }}
          >
             <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%)', zIndex: 1 }} />
             <img src={movie.poster} alt="" style={{ width: '100%', display: 'block', filter: 'brightness(1.08) contrast(1.02)' }} />
          </motion.div>

          {/* Right: Heritage Metadata Panels */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 3 }}
            >
               <div style={{ display: 'flex', gap: '4rem', marginBottom: '5rem' }}>
                 {movie.genre.map(g => (
                   <span key={g} className="mono-atelier" style={{ fontSize: '1rem' }}>{g}</span>
                 ))}
               </div>
               
               <h1 className="gold-foil" style={{ fontSize: '12rem', lineHeight: 0.82, marginBottom: '6rem', fontWeight: 900 }}>
                 {movie.title}
               </h1>

               <div style={{ display: 'flex', gap: '8rem', marginBottom: '10rem' }}>
                  <div style={heritageItemStyle}><History size={32} color="var(--atelier-gold)" strokeWidth={1} /> {movie.year}</div>
                  <div style={heritageItemStyle}><Watch size={32} color="var(--atelier-gold)" strokeWidth={1} /> 124 MIN</div>
                  <div style={heritageItemStyle}><Diamond size={32} color="var(--atelier-gold)" strokeWidth={1} /> {movie.rating} / 5</div>
               </div>

               <p className="serif-heritage" style={{ fontSize: '2.8rem', lineHeight: 1.5, color: 'var(--text-soft)', maxWidth: '1100px' }}>
                 {movie.description}
               </p>

               <div style={{ display: 'flex', gap: '4rem', marginTop: '10rem' }}>
                  <button style={heritageButtonStyle}>ORDER TAILORING</button>
                  <button style={{ ...heritageButtonStyle, backgroundColor: 'transparent', color: 'var(--atelier-gold)', border: '1px solid var(--atelier-gold)' }}>
                    <Bookmark size={24} /> ARCHIVE LEGACY
                  </button>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lookbook Entries as Fine Art Spreads */}
      <section className="container" style={{ marginTop: '25rem' }}>
         <div style={{ textAlign: 'center', marginBottom: '15rem' }}>
            <div className="mono-atelier" style={{ fontSize: '1rem', letterSpacing: '16px', opacity: 0.4, marginBottom: '3rem' }}>JOURNAL ARCHIVE</div>
            <h2 style={{ fontSize: '8rem', fontFamily: 'Playfair Display', fontWeight: 900 }}>LEGACY REFLECTIONS</h2>
         </div>

         {isAuthenticated ? (
           <motion.form 
             onSubmit={handleSubmit}
             className="glass-panel"
             style={{ 
               maxWidth: '1400px', 
               margin: '0 auto 20rem', 
               padding: '10rem',
               borderRadius: '0px'
             }}
           >
              <div style={{ display: 'flex', alignItems: 'center', gap: '3rem', marginBottom: '8rem' }}>
                 <Feather size={48} color="var(--atelier-rose)" strokeWidth={0.5} />
                 <h3 style={{ fontSize: '4rem', color: 'var(--text-heritage)', fontWeight: 900 }}>RECORD NEW INSIGHT</h3>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10rem' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                   {[1,2,3,4,5].map(s => (
                     <Star 
                       key={s} size={56} 
                       cursor="pointer"
                       fill={s <= personalRating ? "var(--atelier-gold)" : "none"} 
                       color="var(--atelier-gold)" 
                       strokeWidth={0.5}
                       onClick={() => setPersonalRating(s)}
                     />
                   ))}
                </div>
                <textarea 
                  placeholder="The sheer textures of this cinematic vision..."
                  style={heritageTextareaStyle}
                  value={reviewText}
                  onChange={e => setReviewText(e.target.value)}
                />
                <button type="submit" style={{ 
                  alignSelf: 'flex-start',
                  color: 'white',
                  backgroundColor: 'var(--text-heritage)',
                  padding: '2rem 8rem',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  letterSpacing: '8px'
                }}>
                  ARCHIVE INSIGHT
                </button>
              </div>
           </motion.form>
         ) : null}

         <div style={{ 
           display: 'grid', 
           gridTemplateColumns: 'repeat(auto-fill, minmax(700px, 1fr))', 
           gap: '12rem' 
         }}>
           {movie.reviews.map((rev, i) => (
             <motion.div 
               key={i} 
               style={{ 
                 padding: '8rem', 
                 backgroundColor: '#fff',
                 border: '1px solid var(--atelier-pearl)',
                 boxShadow: '0 40px 80px rgba(0,0,0,0.015)',
                 position: 'relative'
               }}
             >
                <div style={{ position: 'absolute', top: '3rem', right: '4rem', opacity: 0.1 }}>
                   <Sparkles size={80} color="var(--atelier-gold)" strokeWidth={0.3} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5rem' }}>
                   <div className="mono-atelier" style={{ fontSize: '0.9rem', opacity: 0.35 }}>BY {rev.user}</div>
                   <div style={{ display: 'flex', gap: '8px' }}>
                      {[...Array(5)].map((_, j) => <Star key={j} size={22} fill={j < rev.rating ? "var(--atelier-gold)" : "none"} color="var(--atelier-gold)" strokeWidth={0.5} />)}
                   </div>
                </div>
                <p className="serif-heritage" style={{ fontSize: '2.8rem', lineHeight: 1.4, color: 'var(--text-heritage)' }}>"{rev.text}"</p>
             </motion.div>
           ))}
         </div>
      </section>

    </div>
  );
};

const heritageItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '2rem',
  fontSize: '2rem',
  fontWeight: 700,
  color: 'var(--text-heritage)'
};

const heritageButtonStyle = {
  backgroundColor: 'var(--atelier-gold)',
  color: 'white',
  padding: '2rem 6rem',
  borderRadius: '0px',
  fontWeight: 900,
  fontSize: '1.2rem',
  letterSpacing: '6px',
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const heritageTextareaStyle = {
  width: '100%',
  background: 'none',
  border: 'none',
  borderBottom: '1px solid var(--atelier-champagne)',
  color: 'var(--text-heritage)',
  fontFamily: 'Playfair Display',
  fontSize: '3rem',
  padding: '2rem 0',
  outline: 'none',
  minHeight: '300px',
  resize: 'none',
  fontStyle: 'italic'
};

export default MovieDetail;
