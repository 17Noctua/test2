import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { Movie, getVideoEmbedUrl } from '@/lib/index';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
}

export function MovieCard({ movie, onPlay }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(true);
    }, 400);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    setIsHovered(false);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  return (
    <div
      className="relative flex-none w-[200px] md:w-[240px] lg:w-[280px] h-[112px] md:h-[135px] lg:h-[157px] cursor-pointer group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static Poster */}
      <img
        src={movie.thumbnailUrl}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover rounded-sm transition-opacity duration-300"
        loading="lazy"
      />

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 0 }}
            animate={{ opacity: 1, scale: 1.15, y: -50 }}
            exit={{ opacity: 0, scale: 0.8, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute inset-0 z-50 w-full h-fit bg-card rounded-md shadow-2xl overflow-hidden"
          >
            {/* Trailer/Video Container */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={getVideoEmbedUrl(movie.trailerUrl, true)}
                className="absolute inset-0 w-full h-full pointer-events-none"
                title={movie.title}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
              />
              <div className="absolute bottom-4 right-4 z-10">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-black/40 border-white/20 text-white hover:bg-black/60"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                  }}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Info Section */}
            <div className="p-4 flex flex-col gap-3 bg-card">
              <div className="flex items-center gap-2">
                <Button
                  variant="default"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => onPlay(movie)}
                >
                  <Play className="h-4 w-4 fill-current" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 ml-auto"
                >
                  <ThumbsUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10"
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-[10px] md:text-xs">
                  <span className="text-green-500 font-semibold">
                    Recommandé à {movie.matchScore || 98}%
                  </span>
                  <span className="border border-muted-foreground/50 px-1 rounded-sm text-muted-foreground">
                    {movie.maturityRating || '13+'}
                  </span>
                  <span className="text-foreground">{movie.duration}</span>
                  <span className="border border-muted-foreground/50 px-1 rounded-sm text-[8px] text-muted-foreground">
                    HD
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 mt-1">
                  {movie.genres.slice(0, 3).map((genre, idx) => (
                    <React.Fragment key={genre}>
                      <span className="text-[10px] md:text-xs text-foreground">
                        {genre}
                      </span>
                      {idx < Math.min(movie.genres.length, 3) - 1 && (
                        <span className="text-muted-foreground">•</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onPlay: (movie: Movie) => void;
}

export function MovieRow({ title, movies, onPlay }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-2 md:space-y-4 px-4 md:px-12 group/row">
      <h2 className="text-lg md:text-2xl font-semibold text-foreground cursor-pointer hover:text-white transition-colors">
        {title}
      </h2>
      
      <div className="relative">
        <div
          ref={rowRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-12 -mb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onPlay={onPlay} />
          ))}
        </div>

        {/* Optional: Add custom arrow buttons here for better desktop UX */}
      </div>
    </div>
  );
}
