import {
  Controller,
  Get,
  Delete,
  Post,
  Patch,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { MoviesService } from './movies.service';
import { Movie } from './entities/movie.entity';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  getAll(): Movie[] {
    return this.moviesService.getAll();
  }
  @Get('search')
  search(@Query('year') searchingYear: string) {
    return `we are searching for a movie with a title: ${searchingYear}`;
  } // id 보다 밑에 있으면 nestJs는 search를 id로 판단한다

  @Get('/:id')
  getOne(@Param('id') movieId: string): Movie | undefined {
    return this.moviesService.getOne(movieId);
  }

  @Post()
  create(@Body() movieData: any) {
    return this.moviesService.create(movieData);
  }

  @Delete('/:id')
  remove(@Param('id') movieId: string) {
    return this.moviesService.deleteOne(movieId);
  }

  @Patch('/:id')
  patch(@Param('id') movieId: string, @Body() updateData) {
    return {
      updatedMovie: movieId,
      ...updateData, // 업데이트 할 movie의 id랑 우리가 보낼 데이터의 오브젝트를 리턴
    };
  } // 주석 추천
  //
}
