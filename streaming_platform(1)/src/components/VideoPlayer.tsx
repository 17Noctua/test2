import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, Info, Maximize, Volume2, VolumeX } from 'lucide-react';
import { getVideoEmbedUrl } from '@/lib/index';

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  onClose: () => void;
}

/**
 * Lecteur vidéo immersif inspiré de Netflix.
 * Intègre un iframe (compatible Videas, YouTube, Vimeo) avec une interface utilisateur cinématographique.
 */
export function VideoPlayer({ videoUrl, title, onClose }: VideoPlayerProps) {
  const [showControls, setShowControls] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  let timeout: NodeJS.Timeout;

  // Gestion de l'affichage des contrôles lors du mouvement de la souris
  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(timeout);
    timeout = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    // Bloquer le scroll lors de l'ouverture du lecteur
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeout);
      document.body.style.overflow = 'unset';
    };
  }, []);

  const embedUrl = getVideoEmbedUrl(videoUrl, false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center cursor-none select-none"
      style={{ cursor: showControls ? 'default' : 'none' }}
      onMouseMove={handleMouseMove}
    >
      {/* Lecteur Iframe */}
      <div className="relative w-full h-full">
        <iframe
          src={embedUrl}
          className="w-full h-full border-none"
          allow="autoplay; fullscreen; picture-in-picture"
          title={title}
          allowFullScreen
        />

        {/* Overlay des contrôles Netflix-style */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 flex flex-col justify-between p-6 md:p-12 pointer-events-none"
            >
              {/* Header : Retour et Titre */}
              <div className="flex items-center gap-6 pointer-events-auto">
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer group"
                  aria-label="Retour"
                >
                  <ArrowLeft className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                </button>
                <h2 className="text-xl md:text-3xl font-bold text-white tracking-tight">
                  {title}
                </h2>
              </div>

              {/* Footer : Boutons de contrôle secondaires */}
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:text-primary transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-7 h-7" /> : <Volume2 className="w-7 h-7" />}
                  </button>
                  <div className="hidden md:flex flex-col">
                    <span className="text-sm font-medium text-white/70">Lecture en cours</span>
                    <span className="text-lg font-semibold text-white">{title}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <button className="text-white hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                    <Info className="w-7 h-7" />
                    <span className="hidden sm:inline font-medium">Plus d'infos</span>
                  </button>
                  <button 
                    className="text-white hover:text-primary transition-colors cursor-pointer"
                    onClick={() => {
                      if (document.fullscreenElement) {
                        document.exitFullscreen();
                      } else {
                        document.documentElement.requestFullscreen();
                      }
                    }}
                  >
                    <Maximize className="w-7 h-7" />
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2 bg-white/10 hover:bg-primary/80 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-7 h-7 text-white" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Indicateur de chargement subtil */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-black">
           <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    </motion.div>
  );
}
