import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Movie } from '@/lib/index';
import { FEATURED_MOVIES, MOVIE_CATEGORIES } from '@/data/index';
import { HeroSection } from '@/components/HeroSection';
import { MovieRow } from '@/components/MovieCard';
import { VideoPlayer } from '@/components/VideoPlayer';

/**
 * Page d'accueil style Netflix avec Hero Section, Carrousels de films
 * et intégration du lecteur vidéo Videas.
 */
export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Gère le changement d'opacité du header (simulé ici ou géré par le Layout)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Lance la lecture d'un film ou d'une série
   * @param movie Le film sélectionné
   */
  const handlePlay = (movie: Movie) => {
    setSelectedMovie(movie);
    // Empêcher le scroll du corps de la page quand le lecteur est ouvert
    document.body.style.overflow = 'hidden';
  };

  /**
   * Ferme le lecteur vidéo
   */
  const handleClosePlayer = () => {
    setSelectedMovie(null);
    document.body.style.overflow = 'auto';
  };

  // On utilise le premier film de la liste comme film vedette
  const mainFeaturedMovie = FEATURED_MOVIES[0];

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section Immersive */}
      {mainFeaturedMovie && (
        <HeroSection 
          featuredMovie={mainFeaturedMovie} 
          onPlay={handlePlay} 
        />
      )}

      {/* Contenu principal avec décalage négatif pour l'effet Netflix */}
      <main className="relative z-10 -mt-24 pb-20 md:-mt-32 lg:-mt-48">
        <div className="space-y-8 md:space-y-12 pl-4 md:pl-12 lg:pl-16">
          {/* Rangées de films par catégories */}
          {MOVIE_CATEGORIES.map((category, index) => (
            <MovieRow
              key={`${category.title}-${index}`}
              title={category.title}
              movies={category.movies}
              onPlay={handlePlay}
            />
          ))}

          {/* Section supplémentaire pour les exclusivités ou tendances spécifiques */}
          {FEATURED_MOVIES.length > 1 && (
            <MovieRow
              title="Contenus Originaux 2026"
              movies={FEATURED_MOVIES.slice(1)}
              onPlay={handlePlay}
            />
          )}
        </div>
      </main>

      {/* Lecteur Vidéo Plein Écran (Modal) */}
      <AnimatePresence>
        {selectedMovie && (
          <VideoPlayer
            videoUrl={selectedMovie.videoUrl}
            title={selectedMovie.title}
            onClose={handleClosePlayer}
          />
        )}
      </AnimatePresence>

      {/* Overlay de dégradé en bas de page pour la finition */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-0" />

      {/* Copyright Notice 2026 */}
      <footer className="relative z-10 py-10 text-center text-muted-foreground text-sm">
        <p>© 2026 Netflix Clone. Tous droits réservés. Propulsé par Videas.</p>
      </footer>
    </div>
  );
}
