import { Injectable } from '@nestjs/common';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [];

  getAll(): Movie[] {
    return this.movies;
  }

  getOne(id: string): Movie | undefined {
    return this.movies.find((movie) => movie.id === +id);
  }

  deleteOne(id: string): boolean {
    const movieId = +id;
    const before = this.movies.length;
    this.movies = this.movies.filter((movie) => movie.id !== movieId);
    return this.movies.length < before;
  }

  create(movieData: Omit<Movie, 'id'>): Movie {
    const newMovie: Movie = {
      id: this.movies.length + 1,
      ...movieData,
    };
    this.movies.push(newMovie);
    return newMovie;
  }
} // getOne 메서드: 주어진 id와 일치하는 영화를 찾아 반환합니다
