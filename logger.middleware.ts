import { Injectable, NestMiddleware} from "@nestjs/common";
import {Request, Response, NextFunction} from "express";
 
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  // use 메서드는 약속된 이름입니다. (req, res, next)를 인자로 받습니다.
  use(req: Request, res: Response, next: NextFunction) {
    console.log(`[문지기] 요청 들어옴!: URL: ${req.originalUrl}`);
    // 다음 단계 (Controller)로 넘어가라는 신호입니다.
    // 이거 없으면 요청이 멈춥니다.
    next();
  }
}