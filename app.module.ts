import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { LoggerMiddleware } from "./logger.middleware";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TodosService } from "./todos.service";
import { TodosController } from "./todos.controller";
import { Todo } from "./todo.entity"; // 추가

@Module({
  imports: [
    // 1. DB 전체 설정 (접속 정보)
    TypeOrmModule.forRoot({
      type: "sqlite",
      database: "db.sqlite", //프로젝트 폴더에 이 이름으로 파일이 생성
      entities: [Todo], // 사용할 테이블들
      synchronize: true, // 실제 서비스에서 false (테이블 자동 생성 )
    }),
    // 2. 이 모듈에서 Todo 테이블을 쓰겠다고 등록(Repository 생성)
    TypeOrmModule.forFeature([Todo]),
  ],
  controllers: [TodosController],
  providers: [TodosService],
})
// 1. "저(AppModule)는 문지기 관리 자격증(NestModule)이 있습니다."
export class AppModule implements NestModule {
  // 2. "관리 도구(consumer)를 꺼내서 업무 지시(configure)를 내립니다."
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware) // 3. "김철수 경비원(LoggerMiddleware)을 고용해서,"
      .forRoutes("todos"); // 4. "todos 구역 입구에만 배치하세요."
  }
}
