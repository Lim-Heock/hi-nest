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

@Controller('movies')
export class MoviesController {
  @Get()
  getAll() {
    return 'this will return all movies';
  }
  @Get('search')
  search(@Query('year') searchingYear: string) {
    return `we are searching for a movie with a title: ${searchingYear}`;
  } // id 보다 밑에 있으면 nestJs는 search를 id로 판단한다

  @Get('/:id')
  getOne(@Param('id') movieId: string) {
    return `This will return one movie with the id :${movieId}`;
  }

  @Post()
  create(@Body() movieData: any) {
    console.log(movieData);
    return movieData;
  }

  @Delete('/:id')
  remove(@Param('id') movieId: string) {
    return `this will delete a movie with the id: ${movieId}`;
  }

  @Patch('/:id')
  patch(@Param('id') movieId: string, @Body() updateData) {
    return {
      updatedMovie: movieId,
      ...updateData, // 업데이트 할 movie의 id랑 우리가 보낼 데이터의 오브젝트를 리턴
    };
  }
}
