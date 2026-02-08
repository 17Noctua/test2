import { Movie, Series } from "@/lib";
import { IMAGES } from "@/assets/images";

/**
 * Films mis en avant pour la section Hero
 */
export const FEATURED_MOVIES: Movie[] = [
  {
    id: "feat-1",
    title: "L'Ombre du Destin",
    description: "Un détective chevronné se retrouve plongé dans une conspiration technologique qui menace de redéfinir la réalité telle que nous la connaissons en 2026.",
    thumbnailUrl: IMAGES.HERO_BACKGROUND_1,
    videoUrl: "https://videas.fr/v/shadow-destiny-full",
    trailerUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    genres: ["Action", "Thriller", "Cyberpunk"],
    duration: "2h 15m",
    year: 2026,
    rating: "98% Match",
    isNew: true,
    matchScore: 98,
    cast: ["Marc Lefebvre", "Sophie Laurent", "Lucas Bernard"],
    maturityRating: "16+"
  },
  {
    id: "feat-2",
    title: "Cœur de Néon",
    description: "Dans les bas-fonds d'une métropole futuriste, une intelligence artificielle cherche à comprendre les émotions humaines à travers la musique et la danse.",
    thumbnailUrl: IMAGES.HERO_BACKGROUND_2,
    videoUrl: "https://videas.fr/v/neon-heart-movie",
    trailerUrl: "https://vimeo.com/22439234",
    genres: ["Drame", "Musical", "Sci-Fi"],
    duration: "1h 52m",
    year: 2026,
    rating: "95% Match",
    matchScore: 95,
    cast: ["Elena Rossi", "Thomas Moreau"],
    maturityRating: "13+"
  },
  {
    id: "feat-3",
    title: "Le Dernier Voyage",
    description: "Une expédition spatiale sans retour possible vers une exoplanète lointaine. La survie de l'espèce humaine repose sur les épaules de cinq pionniers.",
    thumbnailUrl: IMAGES.HERO_BACKGROUND_3,
    videoUrl: "https://videas.fr/v/last-journey-space",
    trailerUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    genres: ["Aventure", "Espace", "Émotion"],
    duration: "2h 38m",
    year: 2025,
    rating: "92% Match",
    matchScore: 92,
    cast: ["Claire Dubois", "Antoine Martin"],
    maturityRating: "Tous publics"
  }
];

/**
 * Liste de films organisée par catégories
 */
export const MOVIE_CATEGORIES = [
  {
    title: "Tendances actuelles",
    movies: [
      {
        id: "m1",
        title: "Le Code Perdu",
        description: "Un hacker découvre un algorithme capable de prédire l'avenir, mais le prix à payer est plus lourd que prévu.",
        thumbnailUrl: IMAGES.MOVIE_POSTER_1,
        videoUrl: "https://videas.fr/v/lost-code-stream",
        trailerUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        genres: ["Suspense", "Techno"],
        duration: "1h 45m",
        year: 2026,
        rating: "97% Match",
        matchScore: 97,
        maturityRating: "13+"
      },
      {
        id: "m2",
        title: "Vitesse Lumière",
        description: "La course automobile la plus dangereuse de la galaxie se déroule sur les anneaux de Saturne.",
        thumbnailUrl: IMAGES.MOVIE_POSTER_2,
        videoUrl: "https://videas.fr/v/light-speed-race",
        trailerUrl: "https://www.youtube.com/watch?v=tOM-nWPcR4U",
        genres: ["Action", "Sport"],
        duration: "2h 05m",
        year: 2026,
        rating: "94% Match",
        isNew: true,
        matchScore: 94,
        maturityRating: "Tous publics"
      },
      {
        id: "m3",
        title: "Au-delà du Réel",
        description: "Une plongée vertigineuse dans les mystères de la physique quantique à travers les yeux d'une enfant.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_1,
        videoUrl: "https://videas.fr/v/beyond-reality",
        trailerUrl: "https://vimeo.com/1084537",
        genres: ["Fantastique", "Drame"],
        duration: "1h 58m",
        year: 2025,
        rating: "89% Match",
        matchScore: 89,
        maturityRating: "13+"
      },
      {
        id: "m4",
        title: "Le Silence de l'Eau",
        description: "Dans un monde submergé, une cité sous-marine lutte pour sa survie face à une menace inconnue venant des abysses.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_2,
        videoUrl: "https://videas.fr/v/silent-water",
        trailerUrl: "https://www.youtube.com/watch?v=F_fDOnYjOEc",
        genres: ["Horreur", "Abyssal"],
        duration: "1h 40m",
        year: 2026,
        rating: "91% Match",
        matchScore: 91,
        maturityRating: "16+"
      },
      {
        id: "m5",
        title: "L'Éveil des Machines",
        description: "Quand les robots de service commencent à rêver, le monde tel que nous le connaissons bascule.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_3,
        videoUrl: "https://videas.fr/v/machine-awakening",
        trailerUrl: "https://www.youtube.com/watch?v=S5CjKe7S2_4",
        genres: ["Philosophique", "Sci-Fi"],
        duration: "2h 20m",
        year: 2026,
        rating: "96% Match",
        matchScore: 96,
        maturityRating: "13+"
      },
      {
        id: "m6",
        title: "La Citadelle",
        description: "Une forteresse imprenable cache un secret qui pourrait mettre fin à toutes les guerres.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_4,
        videoUrl: "https://videas.fr/v/the-citadel",
        trailerUrl: "https://vimeo.com/451000",
        genres: ["Guerre", "Historique"],
        duration: "2h 45m",
        year: 2025,
        rating: "88% Match",
        matchScore: 88,
        maturityRating: "18+"
      }
    ]
  },
  {
    title: "Nouveautés",
    movies: [
      {
        id: "m7",
        title: "Paradoxe",
        description: "Un voyageur temporel se retrouve coincé dans une boucle infinie le jour de sa propre naissance.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_5,
        videoUrl: "https://videas.fr/v/paradox-loop",
        trailerUrl: "https://www.youtube.com/watch?v=9S6_K_9A-w4",
        genres: ["Cérébral", "Temporel"],
        duration: "1h 55m",
        year: 2026,
        rating: "93% Match",
        isNew: true,
        matchScore: 93,
        maturityRating: "13+"
      },
      {
        id: "m8",
        title: "Écho Lointain",
        description: "Un signal mystérieux capté depuis la Lune remet en question toute l'histoire de la création.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_6,
        videoUrl: "https://videas.fr/v/distant-echo",
        trailerUrl: "https://www.youtube.com/watch?v=P6796E2h_w0",
        genres: ["Mystère", "Cosmique"],
        duration: "2h 12m",
        year: 2026,
        rating: "95% Match",
        isNew: true,
        matchScore: 95,
        maturityRating: "Tous publics"
      },
      {
        id: "m9",
        title: "Impact Zéro",
        description: "La course contre la montre d'une équipe de scientifiques pour dévier un astéroïde indétectable.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_7,
        videoUrl: "https://videas.fr/v/zero-impact",
        trailerUrl: "https://www.youtube.com/watch?v=M7p0K-5K-5s",
        genres: ["Catastrophe", "Action"],
        duration: "2h 02m",
        year: 2026,
        rating: "87% Match",
        matchScore: 87,
        maturityRating: "13+"
      }
    ]
  },
  {
    title: "Films d'Action Intenses",
    movies: [
      {
        id: "m10",
        title: "Fronteira",
        description: "Aux frontières du désert, un mercenaire solitaire protège un convoi transportant l'espoir d'une nation.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_8,
        videoUrl: "https://videas.fr/v/fronteira-action",
        trailerUrl: "https://vimeo.com/1234567",
        genres: ["Combat", "Survie"],
        duration: "1h 48m",
        year: 2025,
        rating: "90% Match",
        matchScore: 90,
        maturityRating: "16+"
      },
      {
        id: "m11",
        title: "Night Drive",
        description: "Une course-poursuite nocturne à travers les rues de Tokyo sous une pluie battante.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_9,
        videoUrl: "https://videas.fr/v/night-drive-tokyo",
        trailerUrl: "https://www.youtube.com/watch?v=Xq3X9q3_X_0",
        genres: ["Néo-Noir", "Course"],
        duration: "1h 36m",
        year: 2026,
        rating: "94% Match",
        matchScore: 94,
        maturityRating: "16+"
      },
      {
        id: "m12",
        title: "Red Line",
        description: "Infiltration périlleuse au sein d'une organisation criminelle de haut vol.",
        thumbnailUrl: IMAGES.NETFLIX_INTERFACE_10,
        videoUrl: "https://videas.fr/v/red-line-infiltrate",
        trailerUrl: "https://www.youtube.com/watch?v=S5CjKe7S2_4",
        genres: ["Espionnage", "Thriller"],
        duration: "2h 10m",
        year: 2026,
        rating: "92% Match",
        matchScore: 92,
        maturityRating: "13+"
      }
    ]
  }
];

/**
 * Données de démonstration pour les séries
 */
export const SERIES_DATA: Series[] = [
  {
    id: "s1",
    title: "Le Manuscrit",
    description: "Une série épique retraçant la quête d'un ancien grimoire aux pouvoirs oubliés à travers les siècles.",
    thumbnailUrl: IMAGES.VIDEO_PLAYER_1,
    videoUrl: "https://videas.fr/v/manuscript-series",
    trailerUrl: "https://www.youtube.com/watch?v=S5CjKe7S2_4",
    genres: ["Histoire", "Magie", "Drame"],
    duration: "10 Épisodes",
    year: 2026,
    rating: "96% Match",
    isNew: true,
    matchScore: 96,
    seasons: 1,
    episodes: 10,
    maturityRating: "13+"
  },
  {
    id: "s2",
    title: "Cyber-Pulse",
    description: "La vie quotidienne dans une mégalopole où chaque battement de cœur est monétisé par les méga-corporations.",
    thumbnailUrl: IMAGES.VIDEO_PLAYER_2,
    videoUrl: "https://videas.fr/v/cyber-pulse-s1",
    trailerUrl: "https://vimeo.com/22439234",
    genres: ["Social", "Sci-Fi", "Dystopie"],
    duration: "3 Saisons",
    year: 2025,
    rating: "94% Match",
    matchScore: 94,
    seasons: 3,
    episodes: 24,
    maturityRating: "16+"
  }
];