import { IsString, IsNotEmpty } from "class-validator";

export class CreateTodoDto {
  // 1. @IsString() : "이 칸에는 무조건 글자(string) 만 써"
  // 2. @IsNotEmpty() : "빈 칸으로 내면 안 돼"
  @IsString()
  @IsNotEmpty()
  task: string;
}

// type 대신 사용할 수 있는게 DTO 인 듯 