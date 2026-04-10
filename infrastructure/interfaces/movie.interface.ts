export interface Movie {
  id: number;
  title: string;
  description: string;
  releaseDate: Date;
  rating: number;
  poster: string;
  backdrop: string;
}

export interface CompleteMovie extends Movie {
  // movie: Movie if we do this we could remove extends as we would have access to the other values
  genres: string[];
  duration: number;
  budget: number;
  orginalTitle: string;
  productionCompanies: string[];
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  avatar: string;
}
