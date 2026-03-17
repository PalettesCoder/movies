import React, { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Movies = () => {
  const { movies } = useMovies();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMovies = movies.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.genre.some(g => g.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4rem'
      }}>
        {/* Search Header */}
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'white', textShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>Full Collection</h1>
          <div style={{
            position: 'relative',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            <Search 
              size={24} 
              style={{
                position: 'absolute',
                left: '1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white'
              }} 
            />
            <input 
              type="text" 
              placeholder="Filter by title or genre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '1.5rem 1rem 1.5rem 4.5rem',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '100px',
                color: 'white',
                fontSize: '1.2rem',
                fontWeight: '600',
                outline: 'none',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                backdropFilter: 'blur(20px)'
              }}
            />
          </div>
        </div>

        {/* Results */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '2.5rem'
        }}>
          {filteredMovies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MovieCard movie={movie} />
            </motion.div>
          ))}
          {filteredMovies.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', color: 'white' }}>
              <h2>No movies found matching "{searchTerm}"</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Movies;
