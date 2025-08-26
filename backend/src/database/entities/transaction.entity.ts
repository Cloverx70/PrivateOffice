import { Entity, Column, PrimaryColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryColumn()
  Id: string;

  @Column()
  Amount: number;

  @Column({
    type: 'enum',
    enum: ['USD', 'LBP'],
  })
  Currency: 'USD' | 'LBP';

  @Column({ length: 500 })
  UserNote: string;

  @CreateDateColumn()
  UserDate: Date;
}
