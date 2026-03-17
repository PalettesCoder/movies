import React, { useState, useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Diamond, Shapes, Compass } from 'lucide-react';

const Home = () => {
  const { movies } = useMovies();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1500], [0, 300]);

  return (
    <div style={{ backgroundColor: 'var(--atelier-white)', minHeight: '100vh', paddingBottom: '40rem' }}>
      
      {/* 1. Homepage — The Luminous Eternal Gallery */}
      <section style={{ 
        height: '115vh', 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(circle at center, #fff 0%, var(--atelier-ivory) 100%)'
      }}>
        {/* Volumetric God-Ray Curtain */}
        <div className="god-ray-curtain" />

        <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
          >
             <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '3rem', marginBottom: '4rem' }}>
                <div style={{ width: '80px', height: '1px', background: 'var(--atelier-gold)', opacity: 0.5 }} />
                <div className="mono-atelier" style={{ letterSpacing: '14px' }}>ATELIER OF HERITAGE</div>
                <div style={{ width: '80px', height: '1px', background: 'var(--atelier-gold)', opacity: 0.5 }} />
             </div>

             <h1 className="gold-foil" style={{ 
               fontSize: '12rem', 
               lineHeight: 0.82, 
               marginBottom: '8rem',
               fontFamily: 'Playfair Display',
               fontWeight: 900
             }}>
               CURATE YOUR<br/>
               <span style={{ fontSize: '15rem', fontStyle: 'italic', display: 'block', marginTop: '2rem' }}>CINEMATIC LEGACY</span>
             </h1>

             {/* Dynamic Haute Couture Showcase */}
             <div style={{ 
               display: 'flex', 
               justifyContent: 'center', 
               gap: '6rem', 
               marginTop: '12rem',
               perspective: '4000px'
             }}>
                {movies.slice(0, 3).map((movie, i) => (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, scale: 0.9, y: 150, rotateY: -15 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
                    transition={{ delay: 1.2 + (i * 0.5), duration: 3 }}
                    style={{ width: '450px' }}
                  >
                    <MovieCard movie={movie} />
                  </motion.div>
                ))}
             </div>
          </motion.div>
        </div>

        {/* Amalfi Coast Atelier Tagline */}
        <div style={{
          position: 'absolute',
          bottom: '10rem',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center'
        }}>
           <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 4 }}
            className="serif-heritage" 
            style={{ fontSize: '2.4rem', color: 'var(--atelier-gold)', letterSpacing: '2px' }}
           >
             "Rare haute couture artifacts presented in a sunlit Amalfi gallery."
           </motion.p>
        </div>
      </section>

      {/* The Sunlit Eternal Archive Gallery */}
      <motion.section className="container" style={{ marginTop: '25rem', y: yParallax }}>
         <div style={{ 
           display: 'flex', 
           justifyContent: 'space-between', 
           alignItems: 'baseline',
           borderBottom: '1px solid var(--border-heritage)',
           paddingBottom: '5rem',
           marginBottom: '15rem'
         }}>
           <h2 style={{ fontSize: '8rem', fontFamily: 'Playfair Display', fontWeight: 900 }}>THE HERITAGE</h2>
           <div className="mono-atelier" style={{ opacity: 0.5 }}>{movies.length} MASTERPIECES ARCHIVED</div>
         </div>

         <div style={{
           display: 'grid',
           gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))',
           gap: '15rem 8rem'
         }}>
            {movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-200px" }}
                transition={{ duration: 2, ease: "easeOut" }}
              >
                <MovieCard movie={movie} />
              </motion.div>
            ))}
         </div>
      </motion.section>

      {/* Decorative Atelier Ornaments */}
      <div style={{
        position: 'fixed',
        bottom: '6rem',
        right: '6rem',
        zIndex: 100,
        opacity: 0.08,
        pointerEvents: 'none'
      }}>
         <Compass size={160} color="var(--atelier-gold)" strokeWidth={0.3} />
      </div>

    </div>
  );
};

export default Home;
