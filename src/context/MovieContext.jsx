import React, { createContext, useContext, useState, useEffect } from 'react';

const MovieContext = createContext();

export const useMovies = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('movies');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Cybernetic Echoes',
        year: 2024,
        rating: 4.5,
        poster: '/src/assets/cybernetic_echoes_poster.png',
        description: 'In a world where memories can be traded, a detective hunts a ghost from his own stolen past.',
        genre: ['Sci-Fi', 'Thriller'],
        reviews: [
          { id: 101, user: 'CinemaFan', rating: 5, text: 'Visually stunning and deeply philosophical.', thoughts: 'The ending left me thinking for days.' }
        ]
      },
      {
        id: 2,
        title: 'The Gilded Cage',
        year: 2023,
        rating: 4.2,
        poster: '/src/assets/crimson_tide_poster.png',
        description: 'A tragic tale of love and social constraints in the high society of 1920s London.',
        genre: ['Drama', 'Romance'],
        reviews: []
      },
      {
        id: 3,
        title: 'The Last Outpost',
        year: 2025,
        rating: 4.8,
        poster: '/src/assets/the_last_outpost_poster.png',
        description: 'A pioneer on a distant moon discovers a signal that could change the fate of humanity.',
        genre: ['Adventure', 'Sci-Fi'],
        reviews: []
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  const addMovie = (movie) => {
    setMovies(prev => [...prev, { ...movie, id: Date.now(), reviews: [] }]);
  };

  const addReview = (movieId, review) => {
    setMovies(prev => prev.map(m => 
      m.id === movieId 
        ? { ...m, reviews: [...m.reviews, { ...review, id: Date.now() }] }
        : m
    ));
  };

  const getMovie = (id) => movies.find(m => m.id === parseInt(id));

  return (
    <MovieContext.Provider value={{ movies, addMovie, addReview, getMovie }}>
      {children}
    </MovieContext.Provider>
  );
};
