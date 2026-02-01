import { Controller, Get, Post, Body, Delete, Param } from "@nestjs/common";
import { TodosService } from "./todos.service";
import { CreateTodoDto } from "./create-todo.dto"; // ★ DTO 가져오기

@Controller("todos")
export class TodosController {
  // [의존성 주입(DI)]
  // NestJs가 알아서 만든 ToDosService를 가져와 줍니다.
  constructor(private readonly todosService: TodosService) {}

  @Get()
  async getAllTodos() {
    return this.todosService.findAll();
  }
  // 핵심 변경
  // 기존: @Body('task) task: string
  // 변경: @Body() createTodoDto: CreateTodoDto
  @Post()
  async createTodo(@Body() createTodoDto: CreateTodoDto) {
    // 서비스에는 DTO 안에 있는 task를 꺼내서 줍니디ㅏ.
    await this.todosService.create(createTodoDto.task);
    return `할 일 "${createTodoDto.task}" 추가 완료`;
  }

  // 추가된 부분
  // DELETE / todos/1 <- 여기서 '1'을 잡아내야 합니다.
  @Delete(":id")
  async deleteTodo(@Param("id") id: string) {
    // 주소로 넘어온 값은 무조건 문자열로 바꾼다. ParseInt
    const todoId = parseInt(id);
    await this.todosService.delete(todoId);
    return `${todoId}번 할 일이 삭제되었습니다.`;
  }
}
