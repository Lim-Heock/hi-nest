import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity() // 1. "이 클래스는 DB 테이블입니다" 라고 선언
export class Todo {
  @PrimaryGeneratedColumn() // 2.Id는 1,2,3..으로 자동 생성해줘
  id: number;

  @Column() // 3. 일반 컬럼 (할 일 내용)
  task: string;

  @Column({ default: false }) // 4. 완료 여부 (기본값은 false)
  isDone: boolean;
}
