import { movieApi } from "@/core/api/movie-api";
import { CreditsResponse } from "@/infrastructure/interfaces/movie-credits.response";
import { Cast } from "@/infrastructure/interfaces/movie.interface";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const getMovieActorsAction = async (
  movieId: number,
): Promise<Cast[]> => {
  //
  try {
    const { data } = await movieApi.get<CreditsResponse>(`/${movieId}/credits`);
    const actors = data.cast.map((actor) =>
      MovieMapper.fromMovieDBCastToEntity(actor),
    );
    return actors;
  } catch (error) {
    console.log(error);
    throw "Unable to load the cast for the movie";
  }
};
