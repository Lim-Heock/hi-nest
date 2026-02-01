import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  // AppModule (매니저)를 통해 입을 생성합니다.
  const app = await NestFactory.create(AppModule);

  // 3000번 포트에서 서버를 켭니다..
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // true 옵션은 주문서(DTO)에 없는 쓸데없는 값은 알아서 버려줍니다.
      forbidNonWhitelisted: true, // 주문서에 없는 거 보내면 에러 냄(엄격 모드)
    }),
  );
  await app.listen(3000);
}
bootstrap();
