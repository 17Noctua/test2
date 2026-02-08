import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Filter, Play } from 'lucide-react';
import { Movie, ROUTE_PATHS } from '@/lib/index';
import { FEATURED_MOVIES, MOVIE_CATEGORIES, SERIES_DATA } from '@/data/index';
import { MovieCard } from '@/components/MovieCard';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function Browse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Tous');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Aplatir tout le contenu pour la recherche et le filtrage
  const allMovies = useMemo<Movie[]>(() => {
    const categoryMovies = MOVIE_CATEGORIES.flatMap((cat) => cat.movies as Movie[]);
    const series = SERIES_DATA as Movie[];
    const combined: Movie[] = [...FEATURED_MOVIES, ...categoryMovies, ...series];
    
    // Supprimer les doublons basés sur l'ID
    return Array.from(new Map(combined.map((m) => [m.id, m])).values());
  }, []);

  // Extraire tous les genres uniques
  const genres = useMemo(() => {
    const allGenres = allMovies.flatMap((m) => m.genres);
    return ['Tous', ...Array.from(new Set(allGenres))].sort();
  }, [allMovies]);

  // Filtrer les films en fonction de la recherche et du genre
  const filteredMovies = useMemo<Movie[]>(() => {
    return allMovies.filter((movie) => {
      const matchesSearch = 
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGenre = 
        selectedGenre === 'Tous' || movie.genres.includes(selectedGenre);

      return matchesSearch && matchesGenre;
    });
  }, [allMovies, searchQuery, selectedGenre]);

  const handlePlay = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4 sm:px-8 lg:px-12">
      <header className="max-w-7xl mx-auto mb-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Parcourir
          </h1>

          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              type="text"
              placeholder="Titres, genres, acteurs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 py-6 bg-muted/30 border-muted-foreground/20 focus:ring-primary focus:border-primary rounded-full transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 mr-4 text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filtrer par genre :</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  selectedGenre === genre
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {filteredMovies.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-4 gap-y-12"
          >
            <AnimatePresence mode='popLayout'>
              {filteredMovies.map((movie) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <MovieCard movie={movie} onPlay={handlePlay} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
            <div className="p-6 rounded-full bg-muted/20">
              <Search className="w-12 h-12 text-muted-foreground opacity-50" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Aucun résultat trouvé
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Nous n'avons trouvé aucun film ou série correspondant à "{searchQuery}" pour le genre "{selectedGenre}".
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGenre('Tous');
              }}
              className="mt-4 text-primary font-medium hover:underline"
            >
              Réinitialiser tous les filtres
            </button>
          </div>
        )}
      </main>

      {/* Lecteur Vidéo Modal */}
      {selectedMovie && (
        <VideoPlayer
          videoUrl={selectedMovie.videoUrl}
          title={selectedMovie.title}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {/* Footer Info pour le style Netflix */}
      <footer className="mt-24 pt-12 border-t border-muted/20 max-w-7xl mx-auto text-muted-foreground text-sm">
        <p className="mb-8">© 2026 Plateforme Streaming S.A.S. Tous droits réservés.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-12">
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Audio et sous-titres</li>
            <li className="hover:underline cursor-pointer">Presse</li>
            <li className="hover:underline cursor-pointer">Confidentialité</li>
            <li className="hover:underline cursor-pointer">Nous contacter</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Description audio</li>
            <li className="hover:underline cursor-pointer">Relations investisseurs</li>
            <li className="hover:underline cursor-pointer">Informations légales</li>
            <li className="hover:underline cursor-pointer">Codes cadeaux</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Centre d'aide</li>
            <li className="hover:underline cursor-pointer">Recrutement</li>
            <li className="hover:underline cursor-pointer">Préférences de cookies</li>
            <li className="hover:underline cursor-pointer">Boutique Netflix</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Cartes cadeaux</li>
            <li className="hover:underline cursor-pointer">Conditions d'utilisation</li>
            <li className="hover:underline cursor-pointer">Mentions légales</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
