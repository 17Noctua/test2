export const ROUTE_PATHS = {
  HOME: '/',
  BROWSE: '/parcourir',
  MY_LIST: '/ma-liste',
  MOVIES: '/films',
  SERIES: '/series',
  SEARCH: '/recherche',
} as const;

export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  trailerUrl: string;
  genres: string[];
  duration: string;
  year: number;
  rating: string;
  isNew?: boolean;
  matchScore?: number;
  cast?: string[];
  maturityRating?: string;
}

export interface Series extends Movie {
  seasons: number;
  episodes: number;
}

export interface VideoPlayer {
  isOpen: boolean;
  currentMovie: Movie | null;
  isMuted: boolean;
  isPlaying: boolean;
}

export const formatDuration = (duration: string): string => {
  if (!duration) return '';
  // Simple validation or formatting if needed for raw seconds or "1h 45m"
  return duration;
};

/**
 * Génère l'URL d'intégration (embed) pour différents lecteurs, y compris Videas.
 * @param url L'URL source du film ou de la bande-annonce
 * @param isBackground Si vrai, configure le lecteur pour une lecture en arrière-plan (autoplay, muet)
 */
export const getVideoEmbedUrl = (url: string, isBackground = false): string => {
  if (!url) return '';

  // Gestion de Videas (Référence à la capture d'écran de l'utilisateur)
  if (url.includes('videas.fr')) {
    // Extrait l'ID de l'URL https://videas.fr/v/xxxxxx
    const parts = url.split('/');
    const id = parts[parts.length - 1] || parts[parts.length - 2];
    
    // Format d'intégration Videas
    const baseUrl = `https://videas.fr/embed/${id}/`;
    const params = new URLSearchParams();
    
    if (isBackground) {
      params.append('autoplay', 'true');
      params.append('muted', 'true');
      params.append('controls', 'false');
      params.append('loop', 'true');
    }
    
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }

  // Gestion de YouTube
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const id = url.includes('v=') 
      ? url.split('v=')[1]?.split('&')[0] 
      : url.split('/').pop();
      
    const baseUrl = `https://www.youtube.com/embed/${id}`;
    const params = new URLSearchParams();
    
    if (isBackground) {
      params.append('autoplay', '1');
      params.append('mute', '1');
      params.append('controls', '0');
      params.append('modestbranding', '1');
      params.append('rel', '0');
      params.append('loop', '1');
      params.append('playlist', id || '');
    }
    
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }

  // Gestion de Vimeo
  if (url.includes('vimeo.com')) {
    const id = url.split('/').pop();
    const baseUrl = `https://player.vimeo.com/video/${id}`;
    const params = new URLSearchParams();
    
    if (isBackground) {
      params.append('autoplay', '1');
      params.append('muted', '1');
      params.append('background', '1');
      params.append('loop', '1');
    }
    
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }

  return url;
};
