import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Todo } from "./todo.entity";

@Injectable()
export class TodoService {
  // 생성자 주입: "Todo 테이블 관리하는 창고지기(Repository) 주세요"
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  // 1. 조회 (find)
  async findAll(): Promise<Todo[]> {
    return await this.todoRepository.find();
  }

  // 2. 생성 (save)
  async create(task: string): Promise<void> {
    const newTodo = this.todoRepository.create({ task }); // 객체 생성
    await this.todoRepository.save(newTodo); // DB에 저장
  }

  /*  create(task: string) {
   const newTodo: Todo = {
    id: this.idCounter++,
    task: task,
    isDone: false,
   };
   this.todos.push(newTodo);
  } */

  //삭제
  async delete(id: number): Promise<void> {
    //해당 ID를 가진 친구를 찾습니다.
    const result = await this.todoRepository.delete(id);

    // 삭제된 게 없으면 (affected가 0이면) 에러
    if (result.affected === 0) {
      throw new NotFoundException(`ID가 ${id}인 할 일을 찾을 수 없어요`);
    }
  }
}
