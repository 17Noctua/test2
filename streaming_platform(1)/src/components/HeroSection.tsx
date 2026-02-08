import React, { useState, useEffect } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Movie, getVideoEmbedUrl } from '@/lib';
import { IMAGES } from '@/assets/images';

interface HeroSectionProps {
  featuredMovie: Movie;
  onPlay: (movie: Movie) => void;
}

/**
 * Section Hero inspirée de Netflix avec lecture de bande-annonce en arrière-plan.
 * Utilise l'intégration Videas pour le rendu vidéo immersif.
 */
export function HeroSection({ featuredMovie, onPlay }: HeroSectionProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  // Déclenche la bande-annonce après un court délai pour simuler l'expérience Netflix
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTrailer(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, [featuredMovie.id]);

  const trailerUrl = getVideoEmbedUrl(featuredMovie.trailerUrl, true);

  return (
    <section className="relative w-full h-[85vh] lg:h-[95vh] overflow-hidden bg-background">
      {/* Arrière-plan : Image ou Vidéo */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          {!showTrailer ? (
            <motion.div
              key="poster"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-full h-full"
            >
              <img
                src={featuredMovie.thumbnailUrl || IMAGES.HERO_BACKGROUND_1}
                alt={featuredMovie.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : (
            <motion.div
              key="trailer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="w-full h-full relative"
            >
              <iframe
                src={`${trailerUrl}${isMuted ? '' : '&muted=false'}`}
                className="w-full h-full object-cover pointer-events-none scale-110"
                style={{ border: 'none', transform: 'scale(1.25)' }}
                allow="autoplay; fullscreen; picture-in-picture"
                title={featuredMovie.title}
              />
              {/* Overlay pour empêcher l'interaction avec l'iframe mais garder le visuel */}
              <div className="absolute inset-0 bg-transparent" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gradients cinématographiques */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Contenu de la Hero Section */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 lg:px-16 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="space-y-6"
        >
          {/* Badge Nouveauté */}
          {featuredMovie.isNew && (
            <div className="flex items-center gap-2">
              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded shadow-lg animate-pulse">
                NOUVEAUTÉ
              </span>
            </div>
          )}

          {/* Titre */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-2xl tracking-tight">
            {featuredMovie.title}
          </h1>

          {/* Métadonnées */}
          <div className="flex items-center gap-4 text-white/90 font-medium text-sm md:text-base">
            <span className="text-green-500 font-bold">Recommandé à {featuredMovie.matchScore || 98}%</span>
            <span>{featuredMovie.year}</span>
            <span className="border border-white/40 px-1.5 py-0.5 text-xs rounded uppercase">
              {featuredMovie.maturityRating || '13+'}
            </span>
            <span>{featuredMovie.duration}</span>
          </div>

          {/* Description */}
          <p className="text-white/80 text-base md:text-lg max-w-xl line-clamp-3 md:line-clamp-4 leading-relaxed drop-shadow-md">
            {featuredMovie.description}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4">
            <Button
              onClick={() => onPlay(featuredMovie)}
              size="lg"
              className="bg-white text-black hover:bg-white/90 font-bold px-8 h-12 text-lg rounded-md flex items-center gap-2"
            >
              <Play className="fill-current" size={24} />
              Lecture
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="bg-white/30 text-white hover:bg-white/40 backdrop-blur-md font-bold px-8 h-12 text-lg rounded-md flex items-center gap-2"
            >
              <Info size={24} />
              Plus d'infos
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Contrôles du Lecteur Arrière-plan */}
      <div className="absolute bottom-32 right-12 z-20 flex items-center gap-4">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-sm"
          aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <div className="border-l-4 border-white/60 bg-white/20 px-4 py-1.5 backdrop-blur-sm min-w-[80px] text-center">
          <span className="text-white font-bold text-sm">{featuredMovie.maturityRating || '16+'}</span>
        </div>
      </div>
    </section>
  );
}
