import { movieApi } from "@/core/api/movie-api";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

interface Options {
  page?: number;
  limit?: number;
}

export const topRatedAction = async ({ page = 1, limit = 10 }: Options) => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/top_rated", {
      params: {
        page: page,
      },
    });
    const movies = data.results.map((movie) =>
      MovieMapper.fromTheMovieDBToMovie(movie),
    );
    return movies;
  } catch (error) {
    console.log(error);
    throw "Unable to load top rated movies";
  }
};
