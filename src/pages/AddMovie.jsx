import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';
import { searchMovies, getMovieDetails, getImageUrl } from '../api/movieApi';
import { useDebounce } from '../hooks/useDebounce';
import { Search, Loader2, Save, X, Clapperboard, Calendar, Star, AlignLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AddMovie = () => {
  const navigate = useNavigate();
  const { addMovie } = useMovies();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 500);
  const dropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '', year: '', description: '', genre: '', rating: 4.5, poster: '', tmdbId: null
  });

  useEffect(() => {
    const fetchMovies = async () => {
      if (debouncedQuery.length < 2) return;
      setIsSearching(true);
      const results = await searchMovies(debouncedQuery);
      setSearchResults(results.slice(0, 5));
      setIsSearching(false);
      setShowDropdown(true);
    };
    fetchMovies();
  }, [debouncedQuery]);

  const handleSelectMovie = async (movie) => {
    setSearchQuery(movie.title);
    setShowDropdown(false);
    setIsSearching(true);
    const details = await getMovieDetails(movie.id);
    if (details) {
      setFormData({
        title: details.title,
        year: details.release_date ? details.release_date.split('-')[0] : 'N/A',
        description: details.overview,
        genre: details.genres.map(g => g.name).join(', '),
        rating: 4.5,
        poster: getImageUrl(details.poster_path),
        tmdbId: details.id
      });
    }
    setIsSearching(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addReviewToContext();
  };

  const addReviewToContext = () => {
    addMovie({
      ...formData,
      genre: formData.genre.split(',').map(g => g.trim()),
      rating: parseFloat(formData.rating)
    });
    navigate('/');
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-deep)', minHeight: '100vh', padding: '10rem 2rem' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <div style={{ color: 'var(--accent-red)', fontWeight: 900, letterSpacing: '4px', fontSize: '0.8rem', marginBottom: '1.5rem' }}>SYSTEM.LOG</div>
          <h1 style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>CURATE NEW FILM</h1>
          <p className="serif" style={{ fontSize: '1.4rem', color: 'var(--text-muted)' }}>Expanding the cinematic universe, one log at a time.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '6rem' }}>
          
          {/* Main Form */}
          <section>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              
              {/* Search Section */}
              <div style={{ position: 'relative' }} ref={dropdownRef}>
                <label style={labelStyle}><Search size={16} /> SEARCH TMDB DATABASE</label>
                <div style={{ position: 'relative', marginTop: '1rem' }}>
                  <input 
                    type="text" 
                    placeholder="Search by title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={inputStyle}
                  />
                  {isSearching && <Loader2 className="animate-spin" style={{ position: 'absolute', right: '1.5rem', top: '1.25rem' }} size={20} />}
                </div>

                <AnimatePresence>
                  {showDropdown && searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{
                        position: 'absolute', top: '105%', left: 0, right: 0,
                        background: 'var(--bg-charcoal)', border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '20px', overflow: 'hidden', zIndex: 100,
                        boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
                      }}
                    >
                      {searchResults.map(movie => (
                        <div key={movie.id} onClick={() => handleSelectMovie(movie)} style={{
                          padding: '1.5rem', display: 'flex', gap: '1.5rem', cursor: 'pointer',
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                          transition: '0.2s'
                        }} className="search-item">
                           <img src={getImageUrl(movie.poster_path, 'w92')} style={{ width: '50px', borderRadius: '8px' }} alt="" />
                           <div>
                              <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{movie.title}</div>
                              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{movie.release_date?.split('-')[0]}</div>
                           </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Meta Data */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}><Calendar size={16} /> YEAR</label>
                  <input readOnly value={formData.year} style={inputStyle} />
                </div>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}><Star size={16} /> PERSONAL SCORE</label>
                  <input 
                    type="number" step="0.1" min="0" max="5" required
                    value={formData.rating} 
                    onChange={e => setFormData({...formData, rating: e.target.value})}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={inputGroupStyle}>
                <label style={labelStyle}><AlignLeft size={16} /> SYNOPSIS</label>
                <textarea 
                  readOnly 
                  rows={5} 
                  value={formData.description}
                  style={{ ...inputStyle, borderRadius: '24px', resize: 'none' }}
                />
              </div>

              <button type="submit" disabled={!formData.title} style={{
                background: formData.title ? 'white' : 'rgba(255,255,255,0.05)',
                color: formData.title ? 'black' : 'var(--text-muted)',
                padding: '1.5rem',
                borderRadius: '100px',
                fontWeight: 900,
                fontSize: '1.2rem',
                letterSpacing: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                cursor: formData.title ? 'pointer' : 'not-allowed'
              }}>
                <Save size={24} /> PUBLISH TO LOG
              </button>
            </form>
          </section>

          {/* Sidebar / Preview */}
          <aside>
            <div style={{ position: 'sticky', top: '8rem' }}>
               <h3 style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 900, letterSpacing: '3px', marginBottom: '2.5rem' }}>LIVE PREVIEW</h3>
               
               {formData.poster ? (
                 <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <div style={{
                      borderRadius: '24px',
                      overflow: 'hidden',
                      boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      marginBottom: '2rem'
                    }}>
                       <img src={formData.poster} alt="" style={{ width: '100%', display: 'block' }} />
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{formData.title}</h2>
                    <div style={{ color: 'var(--accent-gold)', fontWeight: 800 }}>{formData.rating} / 5.0</div>
                 </motion.div>
               ) : (
                 <div style={{
                   height: '550px',
                   borderRadius: '24px',
                   border: '2px dashed rgba(255,255,255,0.05)',
                   display: 'flex',
                   flexDirection: 'column',
                   alignItems: 'center',
                   justifyContent: 'center',
                   color: 'var(--text-muted)'
                 }}>
                   <Clapperboard size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                   <p style={{ fontWeight: 700 }}>PREVIEW AREA</p>
                 </div>
               )}
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .search-item:hover { background: rgba(255,255,255,0.03); }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const labelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.8rem',
  fontSize: '0.75rem',
  fontWeight: 900,
  letterSpacing: '2px',
  color: 'var(--text-muted)'
};

const inputStyle = {
  width: '100%',
  background: 'var(--bg-charcoal)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  borderRadius: '100px',
  padding: '1.2rem 2rem',
  color: 'white',
  fontFamily: 'inherit',
  fontSize: '1.1rem',
  fontWeight: 600,
  outline: 'none',
  transition: 'all 0.3s ease'
};

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

export default AddMovie;
