import { useState, useCallback } from 'react';
import { Movie, VideoPlayer } from '@/lib/index';

/**
 * Hook personnalisé pour gérer l'état global du lecteur vidéo de la plateforme.
 * Permet d'ouvrir, fermer et contrôler la lecture des films et séries.
 */
export const useVideoPlayer = () => {
  const [playerState, setPlayerState] = useState<VideoPlayer>({
    isOpen: false,
    currentMovie: null,
    isMuted: false,
    isPlaying: false,
  });

  /**
   * Ouvre le lecteur pour un film spécifique
   * @param movie Le film ou l'épisode à lire
   */
  const playMovie = useCallback((movie: Movie) => {
    setPlayerState((prev) => ({
      ...prev,
      isOpen: true,
      currentMovie: movie,
      isPlaying: true,
    }));
    // Empêcher le défilement du corps de la page quand le lecteur est ouvert
    document.body.style.overflow = 'hidden';
  }, []);

  /**
   * Ferme le lecteur vidéo et réinitialise l'état
   */
  const closePlayer = useCallback(() => {
    setPlayerState((prev) => ({
      ...prev,
      isOpen: false,
      currentMovie: null,
      isPlaying: false,
    }));
    // Réactiver le défilement du corps de la page
    document.body.style.overflow = 'unset';
  }, []);

  /**
   * Alterne entre le mode muet et sonore
   */
  const toggleMute = useCallback(() => {
    setPlayerState((prev) => ({
      ...prev,
      isMuted: !prev.isMuted,
    }));
  }, []);

  /**
   * Alterne entre lecture et pause
   */
  const togglePlay = useCallback(() => {
    setPlayerState((prev) => ({
      ...prev,
      isPlaying: !prev.isPlaying,
    }));
  }, []);

  /**
   * Met à jour directement le film en cours sans fermer le lecteur
   * Utile pour passer à l'épisode suivant ou un film suggéré
   */
  const setCurrentMovie = useCallback((movie: Movie) => {
    setPlayerState((prev) => ({
      ...prev,
      currentMovie: movie,
      isPlaying: true,
    }));
  }, []);

  return {
    ...playerState,
    playMovie,
    closePlayer,
    toggleMute,
    togglePlay,
    setCurrentMovie,
  };
};
