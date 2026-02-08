import React, { useState, useEffect } from 'react';
import { Movie } from '@/lib/index';
import { MOVIE_CATEGORIES } from '@/data/index';
import { MovieCard } from '@/components/MovieCard';
import { motion } from 'framer-motion';
import { Plus, Info, Play, Trash2 } from 'lucide-react';

/**
 * Page Ma Liste - Affiche les films et séries enregistrés par l'utilisateur.
 * Utilise un affichage en grille responsive typique de l'interface Netflix.
 */
export default function MyList() {
  // État local pour simuler la liste personnelle (dans une vraie app, cela viendrait d'un store ou API)
  const [myList, setMyList] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation d'un chargement de données
    const timer = setTimeout(() => {
      // On peuple la liste avec quelques films de démonstration pour le rendu initial
      const demoItems = [
        ...MOVIE_CATEGORIES[0].movies.slice(0, 2),
        ...MOVIE_CATEGORIES[1].movies.slice(0, 1),
        ...MOVIE_CATEGORIES[2].movies.slice(0, 2)
      ];
      setMyList(demoItems);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleRemoveFromList = (movieId: string) => {
    setMyList((prev) => prev.filter((m) => m.id !== movieId));
  };

  const handlePlay = (movie: Movie) => {
    // Cette fonction serait normalement connectée à un état global de lecteur vidéo
    console.log(`Lecture de : ${movie.title}`);
    // Dans l'implémentation complète, ceci ouvrirait le composant VideoPlayer
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1800px] mx-auto"
      >
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Ma Liste
          </h1>
          <div className="text-muted-foreground text-sm">
            {myList.length} {myList.length > 1 ? 'titres' : 'titre'}
          </div>
        </header>

        {myList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="bg-muted/30 p-8 rounded-full mb-6">
              <Plus className="w-12 h-12 text-muted-foreground opacity-20" />
            </div>
            <h2 className="text-xl font-medium mb-2 text-foreground">Votre liste est vide</h2>
            <p className="text-muted-foreground max-w-md">
              Vous n'avez pas encore ajouté de films ou de séries à votre liste. 
              Parcourez notre catalogue et cliquez sur le bouton '+' pour les retrouver ici.
            </p>
            <button 
              onClick={() => window.location.href = '/parcourir'}
              className="mt-8 px-8 py-3 bg-foreground text-background font-semibold rounded hover:bg-foreground/90 transition-colors"
            >
              Découvrir des titres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-y-12 gap-x-4">
            {myList.map((movie) => (
              <div key={movie.id} className="relative group">
                <MovieCard 
                  movie={movie} 
                  onPlay={handlePlay} 
                />
                {/* Bouton de suppression spécifique à la page Ma Liste */}
                <button
                  onClick={() => handleRemoveFromList(movie.id)}
                  className="absolute top-2 right-2 z-20 p-2 bg-black/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary"
                  title="Retirer de ma liste"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Section de suggestions si la liste est courte */}
        {myList.length > 0 && myList.length < 4 && (
          <div className="mt-24 border-t border-border/40 pt-12">
            <h2 className="text-2xl font-semibold mb-8 text-foreground">Parce que vous aimez ces titres</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {MOVIE_CATEGORIES[0].movies.slice(3, 7).map((movie) => (
                <MovieCard 
                  key={`suggest-${movie.id}`} 
                  movie={movie} 
                  onPlay={handlePlay} 
                />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
